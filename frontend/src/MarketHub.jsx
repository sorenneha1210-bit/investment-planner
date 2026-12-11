import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const inr = (n, decimals = 2) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(n) || 0)

function Sparkline({ values = [], positive = true }) {
  if (!values.length) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const w = 78
  const h = 24
  const pts = values
    .map((v, idx) => {
      const x = (idx / Math.max(1, values.length - 1)) * w
      const y = h - 3 - ((v - min) / span) * (h - 6)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    })
    .join(' ')
  return (
    <svg className="sparkline" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <polyline
        fill="none"
        stroke={positive ? '#295b4a' : '#b45b43'}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={pts}
      />
    </svg>
  )
}

function DeltaPill({ change, pct, prefix = '' }) {
  const up = Number(change) >= 0
  return (
    <span className={`delta-pill ${up ? 'up' : 'down'}`}>
      {up ? '▲' : '▼'} {prefix}
      {up ? '+' : ''}
      {Number(change).toFixed(2)} ({up ? '+' : ''}
      {Number(pct).toFixed(2)}%)
    </span>
  )
}

function FormattedReply({ text }) {
  const lines = String(text || '').split('\n')
  return (
    <div className="chat-rich">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="chat-gap" />
        const parts = line.split(/(\*\*[^*]+\*\*)/g)
        return (
          <p key={i}>
            {parts.map((part, j) =>
              part.startsWith('**') && part.endsWith('**') ? (
                <strong key={j}>{part.slice(2, -2)}</strong>
              ) : (
                <React.Fragment key={j}>{part}</React.Fragment>
              )
            )}
          </p>
        )
      })}
    </div>
  )
}

export default function MarketHub({ api, plan }) {
  const [snapshot, setSnapshot] = useState(null)
  const [portfolio, setPortfolio] = useState({ summary: { total_invested: 0, current_value: 0, total_pnl: 0, total_pnl_pct: 0, holdings_count: 0 }, holdings: [], orders: [] })
  const [recs, setRecs] = useState(null)
  const [liveFeed, setLiveFeed] = useState(true)
  const [section, setSection] = useState('all')
  const [stockSearch, setStockSearch] = useState('')
  const [riskFilter, setRiskFilter] = useState('all')
  const [agentTab, setAgentTab] = useState('picks')
  const [orderNotice, setOrderNotice] = useState('')
  const [error, setError] = useState('')

  // Purchase / Sell modal state
  const [ticket, setTicket] = useState(null)
  const [buyBy, setBuyBy] = useState('quantity') // 'quantity' | 'amount'
  const [qtyInput, setQtyInput] = useState('1')
  const [amountInput, setAmountInput] = useState('5000')
  const [orderMode, setOrderMode] = useState('LUMP_SUM')
  const [submitting, setSubmitting] = useState(false)
  const [ticketError, setTicketError] = useState('')

  // Chatbot state
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I am your profile-aware AI Investment Agent. Ask me for **stock**, **gold fund**, **mutual fund**, or **bonds/FD** recommendations tailored to your plan.',
      picks: [],
      prompts: [
        'Recommend stocks for my profile',
        'Best gold & gold funds right now',
        'Mutual funds for my goal',
        'Split my monthly budget',
      ],
    },
  ])
  const [chatInput, setChatInput] = useState('')
  const [chatBusy, setChatBusy] = useState(false)
  const chatEndRef = useRef(null)

  async function loadInitial() {
    try {
      const [snapData, portData, recData] = await Promise.all([
        api('/markets/snapshot'),
        api('/markets/portfolio'),
        api('/markets/recommendations'),
      ])
      setSnapshot(snapData)
      setPortfolio(portData)
      setRecs(recData)
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    loadInitial()
  }, [plan?.id, plan?.risk?.score])

  useEffect(() => {
    if (!liveFeed) return undefined
    const timer = setInterval(async () => {
      try {
        const [snapData, portData] = await Promise.all([
          api('/markets/snapshot'),
          api('/markets/portfolio'),
        ])
        setSnapshot(snapData)
        setPortfolio(portData)
      } catch {
        // Ignore transient poll errors while keeping UI responsive
      }
    }, 2500)
    return () => clearInterval(timer)
  }, [liveFeed])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages])

  const recommendedSymbols = useMemo(() => {
    const set = new Set()
    if (!recs) return set
    for (const s of recs.stocks || []) set.add(s.symbol)
    for (const g of recs.gold || []) set.add(g.symbol)
    for (const m of recs.mutual_funds || []) set.add(m.symbol)
    return set
  }, [recs])

  const liveLookup = useMemo(() => {
    const map = {}
    if (!snapshot) return map
    for (const s of snapshot.stocks) map[`stock:${s.symbol}`] = s
    for (const g of snapshot.gold) map[`gold:${g.symbol}`] = g
    for (const m of snapshot.mutual_funds) map[`mutual_fund:${m.symbol}`] = m
    return map
  }, [snapshot])

  const filteredStocks = useMemo(() => {
    if (!snapshot) return []
    const q = stockSearch.trim().toLowerCase()
    return snapshot.stocks.filter((s) => {
      if (riskFilter !== 'all' && s.risk !== riskFilter) return false
      if (!q) return true
      return (
        s.symbol.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.sector.toLowerCase().includes(q)
      )
    })
  }, [snapshot, stockSearch, riskFilter])

  const niftyChart = useMemo(() => {
    if (!snapshot?.nifty) return null
    const n = snapshot.nifty
    const up = n.change >= 0
    const stroke = up ? '#295b4a' : '#b45b43'
    const fill = up ? 'rgba(41, 91, 74, 0.12)' : 'rgba(180, 91, 67, 0.12)'
    return {
      labels: n.history.map((pt) => pt.time),
      datasets: [
        {
          label: 'NIFTY 50',
          data: n.history.map((pt) => pt.value),
          borderColor: stroke,
          backgroundColor: fill,
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          tension: 0.25,
          fill: true,
        },
      ],
    }
  }, [snapshot])

  function openBuyModal(item, side = 'BUY', presetAmount = null, maxSellQty = null) {
    const live = liveLookup[`${item.asset_type}:${item.symbol}`] || item
    setTicket({ ...live, side, maxSellQty })
    setTicketError('')
    setOrderMode(live.asset_type === 'mutual_fund' ? 'SIP' : 'LUMP_SUM')
    if (side === 'SELL') {
      setBuyBy('quantity')
      setQtyInput(String(maxSellQty || 1))
    } else if (live.asset_type === 'stock') {
      setBuyBy('quantity')
      const suggestedQty = presetAmount && live.price ? Math.max(1, Math.round(presetAmount / live.price)) : 1
      setQtyInput(String(suggestedQty))
    } else {
      setBuyBy('amount')
      const defaultAmt = presetAmount ? Math.max(500, Math.round(presetAmount)) : live.asset_type === 'mutual_fund' ? live.min_sip || 1000 : 2500
      setAmountInput(String(defaultAmt))
      setQtyInput('1')
    }
  }

  async function submitOrder(e) {
    e.preventDefault()
    if (!ticket) return
    setSubmitting(true)
    setTicketError('')
    try {
      const payload = {
        asset_type: ticket.asset_type,
        symbol: ticket.symbol,
        side: ticket.side || 'BUY',
        order_mode: orderMode,
      }
      if (buyBy === 'amount') payload.amount = Number(amountInput)
      else payload.quantity = Number(qtyInput)

      const res = await api('/markets/orders', { method: 'POST', body: JSON.stringify(payload) })
      setPortfolio(res.portfolio)
      const o = res.order
      setOrderNotice(
        `${o.side === 'SELL' ? 'Sold' : 'Purchased'} ${o.quantity} ${o.asset_type === 'stock' ? 'shares of' : 'units of'} ${o.name} at ${inr(o.price)} (Total ${inr(o.total_amount)}).`
      )
      setTimeout(() => setOrderNotice(''), 6000)
      setTicket(null)
    } catch (err) {
      setTicketError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function sendChat(textOverride = null) {
    const prompt = (textOverride ?? chatInput).trim()
    if (!prompt || chatBusy) return
    setChatInput('')
    setMessages((prev) => [...prev, { role: 'user', text: prompt }])
    setChatBusy(true)
    try {
      const data = await api('/markets/chat', {
        method: 'POST',
        body: JSON.stringify({ message: prompt }),
      })
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply,
          picks: data.suggested_picks || [],
          prompts: data.quick_prompts || [],
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: `Sorry, I couldn't process that right now: ${err.message}`, picks: [], prompts: [] },
      ])
    } finally {
      setChatBusy(false)
    }
  }

  if (!snapshot) {
    return (
      <div className="loading-panel">
        <div className="spinner" />
        <h2>Connecting live market workspace…</h2>
        <p>{error || 'Loading NIFTY 50, stocks, gold rates, mutual funds, and AI recommendations.'}</p>
        {error && (
          <button className="button primary" onClick={loadInitial}>
            Retry
          </button>
        )}
      </div>
    )
  }

  const nifty = snapshot.nifty
  const gold24 = snapshot.gold.find((g) => g.symbol === 'GOLD_24K') || snapshot.gold[0]
  const gold22 = snapshot.gold.find((g) => g.symbol === 'GOLD_22K')
  const goldEtf = snapshot.gold.find((g) => g.symbol === 'GOLDBEES')
  const activeTicketLive = ticket ? liveLookup[`${ticket.asset_type}:${ticket.symbol}`] || ticket : null
  const estimatedOrderTotal = activeTicketLive
    ? buyBy === 'amount'
      ? Number(amountInput) || 0
      : (Number(qtyInput) || 0) * activeTicketLive.price
    : 0
  const estimatedQty = activeTicketLive
    ? buyBy === 'amount'
      ? (Number(amountInput) || 0) / activeTicketLive.price
      : Number(qtyInput) || 0
    : 0
  const profileRisk = plan?.risk?.category || recs?.profile_summary?.risk_category || 'moderate'

  return (
    <div className="market-hub">
      {orderNotice && <div className="notice success">✓ {orderNotice}</div>}
      {error && <div className="notice error">{error}</div>}

      {/* Top Hero Row: NIFTY 50 Live Graph + Gold Live Spotlight & Portfolio */}
      <div className="market-hero-grid">
        <section className="panel nifty-panel">
          <div className="panel-heading">
            <div>
              <span className="section-kicker">BENCHMARK INDEX · LIVE FEED ({snapshot.updated_at})</span>
              <div className="nifty-title-row">
                <h2>NIFTY 50</h2>
                <strong className="nifty-price">{nifty.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
                <DeltaPill change={nifty.change} pct={nifty.change_pct} />
              </div>
            </div>
            <div className="live-controls">
              <span className={`live-badge ${liveFeed ? 'on' : ''}`}>
                <i /> {liveFeed ? 'LIVE' : 'PAUSED'}
              </span>
              <button type="button" className="button outline compact-btn" onClick={() => setLiveFeed((v) => !v)}>
                {liveFeed ? 'Pause ticks' : 'Resume ticks'}
              </button>
            </div>
          </div>

          <div className="nifty-meta-strip">
            <span>Open <b>{nifty.open.toLocaleString('en-IN')}</b></span>
            <span>Prev Close <b>{nifty.prev_close.toLocaleString('en-IN')}</b></span>
            <span>Day High <b>{nifty.day_high.toLocaleString('en-IN')}</b></span>
            <span>Day Low <b>{nifty.day_low.toLocaleString('en-IN')}</b></span>
          </div>

          <div className="nifty-chart-box">
            {niftyChart && (
              <Line
                data={niftyChart}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  animation: { duration: 250 },
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (ctx) => ` NIFTY 50: ${Number(ctx.raw).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
                      },
                    },
                  },
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: { maxTicksLimit: 6, color: '#8a9188', font: { size: 10, family: 'DM Mono' } },
                    },
                    y: {
                      grid: { color: '#eff1ec' },
                      ticks: {
                        color: '#788078',
                        font: { size: 10, family: 'DM Mono' },
                        callback: (val) => Number(val).toLocaleString('en-IN'),
                      },
                    },
                  },
                }}
              />
            )}
          </div>

          <div className="ticker-strip" aria-label="Live stock ticker">
            {snapshot.stocks.map((s) => (
              <button
                type="button"
                key={s.symbol}
                className="ticker-chip"
                onClick={() => openBuyModal(s, 'BUY')}
                title={`Click to buy ${s.name}`}
              >
                <span className="ticker-sym">{s.symbol}</span>
                <span className="ticker-px">{inr(s.price)}</span>
                <span className={`ticker-chg ${s.change >= 0 ? 'up' : 'down'}`}>
                  {s.change >= 0 ? '▲' : '▼'} {s.change_pct >= 0 ? '+' : ''}
                  {s.change_pct.toFixed(2)}%
                </span>
              </button>
            ))}
          </div>
        </section>

        <aside className="market-side-cards">
          <section className="panel gold-spot-panel">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">BULLION & GOLD FUNDS · LIVE</span>
                <h3>Gold Today</h3>
              </div>
              <Sparkline values={gold24.sparkline} positive={gold24.change >= 0} />
            </div>
            <div className="gold-spot-main">
              <div>
                <small>24K GOLD (10g)</small>
                <b>{inr(gold24.price_10g, 0)}</b>
                <span className="gold-gram-sub">{inr(gold24.price)} / gram</span>
              </div>
              <DeltaPill change={gold24.change} pct={gold24.change_pct} prefix="₹" />
            </div>
            <div className="gold-mini-grid">
              {gold22 && (
                <div>
                  <small>22K (10g)</small>
                  <b>{inr(gold22.price_10g, 0)}</b>
                </div>
              )}
              {goldEtf && (
                <div>
                  <small>Gold BeES ETF</small>
                  <b>{inr(goldEtf.price)}</b>
                </div>
              )}
            </div>
            <div className="gold-spot-actions">
              <button type="button" className="button primary compact-btn" onClick={() => openBuyModal(gold24, 'BUY')}>
                Buy 24K Gold
              </button>
              {goldEtf && (
                <button type="button" className="button outline compact-btn" onClick={() => openBuyModal(goldEtf, 'BUY')}>
                  Buy Gold ETF
                </button>
              )}
            </div>
          </section>

          <section className="panel portfolio-mini-panel">
            <div className="panel-heading">
              <div>
                <span className="section-kicker">YOUR MARKET HOLDINGS</span>
                <h3>{inr(portfolio.summary.current_value)}</h3>
              </div>
              <span className="sample-pill">
                <i /> {portfolio.summary.holdings_count} POSITIONS
              </span>
            </div>
            <div className="portfolio-mini-meta">
              <div>
                <small>Invested</small>
                <b>{inr(portfolio.summary.total_invested)}</b>
              </div>
              <div>
                <small>Unrealized P&amp;L</small>
                <b className={portfolio.summary.total_pnl >= 0 ? 'up-text' : 'down-text'}>
                  {portfolio.summary.total_pnl >= 0 ? '+' : ''}
                  {inr(portfolio.summary.total_pnl)} ({portfolio.summary.total_pnl_pct >= 0 ? '+' : ''}
                  {portfolio.summary.total_pnl_pct.toFixed(2)}%)
                </b>
              </div>
            </div>
            <button type="button" className="text-button" onClick={() => setSection('holdings')}>
              View holdings &amp; order history →
            </button>
          </section>
        </aside>
      </div>

      {/* Category Filter Pills */}
      <div className="market-filter-bar">
        {[
          ['all', 'All markets'],
          ['stocks', `Stocks (${snapshot.stocks.length})`],
          ['gold', `Gold & funds (${snapshot.gold.length})`],
          ['mutual_funds', `Mutual funds (${snapshot.mutual_funds.length})`],
          ['holdings', `My holdings (${portfolio.summary.holdings_count})`],
        ].map(([key, label]) => (
          <button
            type="button"
            key={key}
            className={`choice-chip ${section === key ? 'selected' : ''}`}
            onClick={() => setSection(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Main 2-column Workspace: Left = Stocks / Gold / Mutual Funds / Holdings, Right = AI Agent & Chatbot */}
      <div className="market-workspace">
        <div className="market-catalog-col">
          {(section === 'all' || section === 'stocks') && (
            <section className="panel market-section">
              <div className="panel-heading market-section-head">
                <div>
                  <span className="section-kicker">LISTED EQUITIES · REAL-TIME UPS &amp; DOWNS</span>
                  <h2>Available Stocks</h2>
                </div>
                <div className="market-tools">
                  <input
                    type="search"
                    className="market-search"
                    placeholder="Search symbol, company, sector…"
                    value={stockSearch}
                    onChange={(e) => setStockSearch(e.target.value)}
                    aria-label="Search listed stocks"
                  />
                  <select
                    className="market-select"
                    value={riskFilter}
                    onChange={(e) => setRiskFilter(e.target.value)}
                    aria-label="Filter stocks by risk"
                  >
                    <option value="all">All risk levels</option>
                    <option value="low">Low risk</option>
                    <option value="moderate">Moderate risk</option>
                    <option value="high">High risk</option>
                  </select>
                </div>
              </div>

              <div className="allocation-table-wrap">
                <table className="market-table">
                  <thead>
                    <tr>
                      <th>Company</th>
                      <th>Intraday trend</th>
                      <th>Live price</th>
                      <th>Change</th>
                      <th>Day range</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStocks.map((s) => (
                      <tr key={s.symbol}>
                        <td>
                          <div className="asset-cell">
                            <div className="asset-title-line">
                              <b>{s.symbol}</b>
                              <span className={`risk-tag ${s.risk}`}>{s.risk}</span>
                              {recommendedSymbols.has(s.symbol) && <span className="ai-tag">AI Fit</span>}
                            </div>
                            <small>{s.name} · {s.sector} · P/E {s.pe}</small>
                          </div>
                        </td>
                        <td>
                          <Sparkline values={s.sparkline} positive={s.change >= 0} />
                        </td>
                        <td className="mono-num">
                          <b>{inr(s.price)}</b>
                        </td>
                        <td>
                          <DeltaPill change={s.change} pct={s.change_pct} />
                        </td>
                        <td className="mono-muted">
                          {inr(s.day_low, 0)} – {inr(s.day_high, 0)}
                        </td>
                        <td>
                          <button type="button" className="button primary table-buy-btn" onClick={() => openBuyModal(s, 'BUY')}>
                            Buy
                          </button>
                        </td>
                      </tr>
                    ))}
                    {!filteredStocks.length && (
                      <tr>
                        <td colSpan="6" className="empty-row">
                          No listed stocks match your filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {(section === 'all' || section === 'gold') && (
            <section className="panel market-section">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">PRECIOUS METALS &amp; GOLD INSTRUMENTS</span>
                  <h2>Real-Time Gold &amp; Gold Funds</h2>
                </div>
                <span className="sample-pill">
                  <i /> LIVE BULLION
                </span>
              </div>
              <p className="panel-intro">
                Track live 24K/22K bullion benchmarks alongside exchange-traded Gold BeES, Gold Mutual Funds, and Sovereign Gold Bonds.
              </p>
              <div className="asset-card-grid">
                {snapshot.gold.map((g) => (
                  <article key={g.symbol} className="asset-card">
                    <div className="asset-card-top">
                      <div>
                        <span className="asset-kind">{g.kind}</span>
                        <h3>{g.name}</h3>
                      </div>
                      <Sparkline values={g.sparkline} positive={g.change >= 0} />
                    </div>
                    <div className="asset-card-price">
                      <strong>
                        {inr(g.price)} <small>/ {g.unit}</small>
                      </strong>
                      {g.price_10g && <span className="sub-quote">10g: {inr(g.price_10g, 0)}</span>}
                    </div>
                    <div className="asset-card-badges">
                      <DeltaPill change={g.change} pct={g.change_pct} />
                      {recommendedSymbols.has(g.symbol) && <span className="ai-tag">AI Fit</span>}
                    </div>
                    <p className="asset-card-note">{g.note}</p>
                    <button type="button" className="button primary full compact-btn" onClick={() => openBuyModal(g, 'BUY')}>
                      Buy {g.symbol === 'GOLD_24K' ? '24K Gold' : g.symbol === 'GOLD_22K' ? '22K Gold' : 'Now'}
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(section === 'all' || section === 'mutual_funds') && (
            <section className="panel market-section">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">CURATED SCHEMES · DIRECT GROWTH NAV</span>
                  <h2>Mutual Funds</h2>
                </div>
                <span className="sample-pill">
                  <i /> SIP &amp; LUMP SUM
                </span>
              </div>
              <p className="panel-intro">
                Explore index, flexi-cap, mid-cap, hybrid, and debt mutual funds aligned with different risk levels and horizons.
              </p>
              <div className="asset-card-grid">
                {snapshot.mutual_funds.map((m) => (
                  <article key={m.symbol} className="asset-card">
                    <div className="asset-card-top">
                      <div>
                        <span className="asset-kind">{m.category}</span>
                        <h3>{m.name}</h3>
                      </div>
                      <span className={`risk-tag ${m.risk}`}>{m.risk}</span>
                    </div>
                    <div className="asset-card-price">
                      <strong>
                        {inr(m.price)} <small>NAV</small>
                      </strong>
                      <DeltaPill change={m.change} pct={m.change_pct} />
                    </div>
                    <div className="mf-stats">
                      <span>1Y Ref: <b>{m.ret_1y}%</b></span>
                      <span>3Y Ref: <b>{m.ret_3y}%</b></span>
                      <span>TER: <b>{m.expense_ratio}%</b></span>
                      <span>Min SIP: <b>{inr(m.min_sip, 0)}</b></span>
                    </div>
                    <div className="asset-card-badges">
                      {recommendedSymbols.has(m.symbol) && <span className="ai-tag">AI Recommended</span>}
                    </div>
                    <p className="asset-card-note">{m.description}</p>
                    <button type="button" className="button primary full compact-btn" onClick={() => openBuyModal(m, 'BUY')}>
                      Invest / Start SIP
                    </button>
                  </article>
                ))}
              </div>
            </section>
          )}

          {(section === 'all' || section === 'holdings') && (
            <section className="panel market-section">
              <div className="panel-heading">
                <div>
                  <span className="section-kicker">EXECUTED PURCHASES · LIVE VALUATION</span>
                  <h2>Your Holdings &amp; Orders</h2>
                </div>
                <span className="sample-pill">
                  <i /> {portfolio.holdings.length} ACTIVE
                </span>
              </div>

              {portfolio.holdings.length ? (
                <div className="allocation-table-wrap">
                  <table className="market-table">
                    <thead>
                      <tr>
                        <th>Asset</th>
                        <th>Qty</th>
                        <th>Avg cost</th>
                        <th>Live price</th>
                        <th>Current value</th>
                        <th>P&amp;L</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolio.holdings.map((h) => (
                        <tr key={`${h.asset_type}:${h.symbol}`}>
                          <td>
                            <div className="asset-cell">
                              <b>{h.symbol}</b>
                              <small>{h.name}</small>
                            </div>
                          </td>
                          <td className="mono-num">
                            {h.quantity} <small>{h.unit}</small>
                          </td>
                          <td className="mono-num">{inr(h.avg_price)}</td>
                          <td className="mono-num">{inr(h.live_price)}</td>
                          <td className="mono-num">
                            <b>{inr(h.current_value)}</b>
                          </td>
                          <td className={`mono-num ${h.pnl >= 0 ? 'up-text' : 'down-text'}`}>
                            {h.pnl >= 0 ? '+' : ''}
                            {inr(h.pnl)} ({h.pnl_pct >= 0 ? '+' : ''}
                            {h.pnl_pct.toFixed(2)}%)
                          </td>
                          <td>
                            <div className="row-actions">
                              <button
                                type="button"
                                className="button outline table-buy-btn"
                                onClick={() => openBuyModal({ asset_type: h.asset_type, symbol: h.symbol, name: h.name, price: h.live_price }, 'BUY')}
                              >
                                +Buy
                              </button>
                              <button
                                type="button"
                                className="button outline table-sell-btn"
                                onClick={() => openBuyModal({ asset_type: h.asset_type, symbol: h.symbol, name: h.name, price: h.live_price }, 'SELL', null, h.quantity)}
                              >
                                Sell
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-holdings">
                  <b>No holdings purchased yet.</b>
                  <p>Use the Buy buttons on Stocks, Gold, Mutual Funds, or click any AI recommendation to place your first order.</p>
                </div>
              )}

              {portfolio.orders.length > 0 && (
                <div className="recent-orders">
                  <span className="section-kicker">RECENT ORDER LEDGER</span>
                  <ul className="order-ledger">
                    {portfolio.orders.slice(0, 6).map((o) => (
                      <li key={o.id}>
                        <span>
                          <b className={o.side === 'BUY' ? 'up-text' : 'down-text'}>{o.side}</b> {o.symbol} ({o.quantity} @ {inr(o.price)})
                          {o.order_mode === 'SIP' && <em className="sip-pill">SIP</em>}
                        </span>
                        <span className="mono-num">{inr(o.total_amount)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right Sticky Column: AI Agent & Chatbot */}
        <aside className="ai-agent-col">
          <section className="panel ai-agent-panel">
            <div className="ai-agent-header">
              <div>
                <span className="section-kicker">AI INVESTMENT AGENT</span>
                <h3>Tailored to your profile</h3>
              </div>
              {recs?.profile_summary && (
                <span className="ai-profile-badge capitalize">
                  {recs.profile_summary.risk_category} · {recs.profile_summary.risk_score}/100
                </span>
              )}
            </div>

            <div className="agent-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={agentTab === 'picks'}
                className={agentTab === 'picks' ? 'active' : ''}
                onClick={() => setAgentTab('picks')}
              >
                AI Picks
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={agentTab === 'chat'}
                className={agentTab === 'chat' ? 'active' : ''}
                onClick={() => setAgentTab('chat')}
              >
                AI Chatbot
              </button>
            </div>

            {agentTab === 'picks' && recs && (
              <div className="ai-picks-body">
                <p className="ai-headline">{recs.headline}</p>

                <div className="ai-group">
                  <span className="section-kicker">RECOMMENDED STOCKS</span>
                  {recs.stocks.map((item) => {
                    const live = liveLookup[`stock:${item.symbol}`] || item
                    return (
                      <div key={item.symbol} className="ai-pick-row">
                        <div>
                          <b>
                            {item.symbol} <small>{inr(live.price)}</small>
                          </b>
                          <p>{item.reason}</p>
                        </div>
                        <button type="button" className="button primary compact-btn" onClick={() => openBuyModal(live, 'BUY', item.suggested_amount)}>
                          Buy
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="ai-group">
                  <span className="section-kicker">RECOMMENDED GOLD &amp; GOLD FUNDS</span>
                  {recs.gold.map((item) => {
                    const live = liveLookup[`gold:${item.symbol}`] || item
                    return (
                      <div key={item.symbol} className="ai-pick-row">
                        <div>
                          <b>
                            {item.name} <small>{inr(live.price)}</small>
                          </b>
                          <p>{item.reason}</p>
                        </div>
                        <button type="button" className="button primary compact-btn" onClick={() => openBuyModal(live, 'BUY', item.suggested_amount)}>
                          Buy
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="ai-group">
                  <span className="section-kicker">RECOMMENDED MUTUAL FUNDS</span>
                  {recs.mutual_funds.map((item) => {
                    const live = liveLookup[`mutual_fund:${item.symbol}`] || item
                    return (
                      <div key={item.symbol} className="ai-pick-row">
                        <div>
                          <b>
                            {item.name} <small>NAV {inr(live.price)}</small>
                          </b>
                          <p>{item.reason}</p>
                        </div>
                        <button type="button" className="button primary compact-btn" onClick={() => openBuyModal(live, 'BUY', item.suggested_amount)}>
                          Invest
                        </button>
                      </div>
                    )
                  })}
                </div>

                <div className="ai-group">
                  <span className="section-kicker">OTHER RECOMMENDED ASSETS</span>
                  {recs.others.map((other) => (
                    <div key={other.id} className="ai-other-row">
                      <div>
                        <b>
                          {other.name} · {other.percent}%
                        </b>
                        <p>{other.guidance}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button type="button" className="button outline full compact-btn" onClick={() => setAgentTab('chat')}>
                  Ask AI Chatbot about these picks →
                </button>
              </div>
            )}

            {agentTab === 'chat' && (
              <div className="ai-chat-body">
                <div className="chat-messages" aria-live="polite">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`chat-bubble ${msg.role}`}>
                      <FormattedReply text={msg.text} />
                      {msg.picks?.length > 0 && (
                        <div className="chat-picks">
                          {msg.picks.map((pick) => {
                            const live = liveLookup[`${pick.asset_type}:${pick.symbol}`] || pick
                            return (
                              <button
                                type="button"
                                key={`${pick.asset_type}:${pick.symbol}`}
                                className="chat-pick-btn"
                                onClick={() => openBuyModal(live, 'BUY', pick.suggested_amount)}
                              >
                                <span>
                                  Buy {pick.symbol} · {inr(live.price)}
                                </span>
                                <b>↗</b>
                              </button>
                            )
                          })}
                        </div>
                      )}
                      {msg.prompts?.length > 0 && idx === messages.length - 1 && (
                        <div className="chat-quick-prompts">
                          {msg.prompts.map((p) => (
                            <button type="button" key={p} className="prompt-chip" onClick={() => sendChat(p)}>
                              {p}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {chatBusy && <div className="chat-bubble assistant">Thinking with your profile &amp; live market data…</div>}
                  <div ref={chatEndRef} />
                </div>

                <form
                  className="chat-input-row"
                  onSubmit={(e) => {
                    e.preventDefault()
                    sendChat()
                  }}
                >
                  <input
                    type="text"
                    placeholder="Ask about stocks, gold, mutual funds, NIFTY…"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    disabled={chatBusy}
                    aria-label="Message AI investment chatbot"
                  />
                  <button type="submit" className="button primary compact-btn" disabled={chatBusy || !chatInput.trim()}>
                    Send
                  </button>
                </form>
              </div>
            )}
          </section>
        </aside>
      </div>

      {/* Purchase / Sell Order Modal */}
      {activeTicketLive && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setTicket(null)
          }}
        >
          <div className="modal-card">
            <div className="modal-head">
              <div>
                <span className="section-kicker">
                  {activeTicketLive.side === 'SELL' ? 'REDEEM / SELL ORDER' : 'PLACE PURCHASE ORDER'} · {activeTicketLive.asset_type.replace('_', ' ').toUpperCase()}
                </span>
                <h3 id="order-modal-title">
                  {activeTicketLive.name} ({activeTicketLive.symbol})
                </h3>
              </div>
              <button type="button" className="text-button" onClick={() => setTicket(null)} aria-label="Close order dialog">
                ✕
              </button>
            </div>

            <div className="modal-price-banner">
              <div>
                <small>{activeTicketLive.asset_type === 'mutual_fund' ? 'LIVE NAV' : 'LIVE PRICE'}</small>
                <b>{inr(activeTicketLive.price)}</b>
              </div>
              {activeTicketLive.change != null && <DeltaPill change={activeTicketLive.change} pct={activeTicketLive.change_pct} />}
            </div>

            {activeTicketLive.risk === 'high' && profileRisk === 'conservative' && activeTicketLive.side === 'BUY' && (
              <div className="notice error">
                Heads up: this is a <strong>high-risk</strong> instrument, while your plan profile is <strong>conservative</strong>. Keep position size small.
              </div>
            )}

            <form onSubmit={submitOrder} className="modal-form">
              {activeTicketLive.side === 'BUY' && activeTicketLive.asset_type !== 'stock' && (
                <div className="buy-mode-toggle">
                  <button type="button" className={buyBy === 'amount' ? 'active' : ''} onClick={() => setBuyBy('amount')}>
                    Buy by Amount (₹)
                  </button>
                  <button type="button" className={buyBy === 'quantity' ? 'active' : ''} onClick={() => setBuyBy('quantity')}>
                    Buy by Units / Grams
                  </button>
                </div>
              )}

              {buyBy === 'amount' ? (
                <label>
                  Investment amount (INR)
                  <div className="input-unit">
                    <span>₹</span>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      required
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                    />
                  </div>
                  <div className="preset-row">
                    {[1000, 2500, 5000, 10000].map((amt) => (
                      <button type="button" key={amt} className="prompt-chip" onClick={() => setAmountInput(String(amt))}>
                        {inr(amt, 0)}
                      </button>
                    ))}
                  </div>
                </label>
              ) : (
                <label>
                  {activeTicketLive.asset_type === 'stock'
                    ? 'Number of shares'
                    : activeTicketLive.unit === 'gram'
                    ? 'Quantity (grams)'
                    : 'Number of units'}
                  <input
                    type="number"
                    min={activeTicketLive.asset_type === 'stock' ? '1' : '0.01'}
                    step={activeTicketLive.asset_type === 'stock' ? '1' : '0.01'}
                    max={activeTicketLive.side === 'SELL' && activeTicketLive.maxSellQty ? activeTicketLive.maxSellQty : undefined}
                    required
                    value={qtyInput}
                    onChange={(e) => setQtyInput(e.target.value)}
                  />
                  {activeTicketLive.side === 'BUY' && activeTicketLive.asset_type === 'stock' && (
                    <div className="preset-row">
                      {[1, 2, 5, 10].map((q) => (
                        <button type="button" key={q} className="prompt-chip" onClick={() => setQtyInput(String(q))}>
                          {q} {q === 1 ? 'share' : 'shares'}
                        </button>
                      ))}
                    </div>
                  )}
                </label>
              )}

              {activeTicketLive.side === 'BUY' && activeTicketLive.asset_type !== 'stock' && (
                <div className="buy-mode-toggle">
                  <button type="button" className={orderMode === 'LUMP_SUM' ? 'active' : ''} onClick={() => setOrderMode('LUMP_SUM')}>
                    One-time Purchase
                  </button>
                  <button type="button" className={orderMode === 'SIP' ? 'active' : ''} onClick={() => setOrderMode('SIP')}>
                    Monthly SIP Plan
                  </button>
                </div>
              )}

              <div className="modal-summary">
                <div>
                  <span>Estimated units</span>
                  <b>{estimatedQty.toFixed(activeTicketLive.asset_type === 'stock' ? 0 : 4)}</b>
                </div>
                <div>
                  <span>Estimated order value</span>
                  <b>{inr(estimatedOrderTotal)}</b>
                </div>
              </div>

              {ticketError && <div className="notice error">{ticketError}</div>}

              <div className="modal-actions">
                <button type="button" className="button outline" onClick={() => setTicket(null)}>
                  Cancel
                </button>
                <button type="submit" className="button primary" disabled={submitting}>
                  {submitting
                    ? 'Executing…'
                    : activeTicketLive.side === 'SELL'
                    ? `Confirm Sell (${inr(estimatedOrderTotal)})`
                    : `Confirm Purchase (${inr(estimatedOrderTotal)})`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
