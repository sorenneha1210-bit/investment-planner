"""Simulated real-time Indian market feed (NIFTY 50, stocks, gold, and mutual funds).

Provides thread-safe live ticks with bounded mean-reverting intraday movement
for local interactive exploration without external API dependencies.
"""
from datetime import datetime, timedelta
import random
import threading
import time

_LOCK = threading.Lock()
_RNG = random.Random(20261211)
_LAST_TICK_AT = 0.0
_TICK_INTERVAL_SECONDS = 2.0

_STOCK_SEEDS = [
    {'symbol': 'RELIANCE', 'name': 'Reliance Industries Ltd', 'sector': 'Energy & Telecom', 'risk': 'moderate', 'pe': 28.4, 'cap': 'Large Cap', 'base': 1318.50, 'vol': 0.0042},
    {'symbol': 'TCS', 'name': 'Tata Consultancy Services', 'sector': 'IT Services', 'risk': 'low', 'pe': 31.2, 'cap': 'Large Cap', 'base': 4185.00, 'vol': 0.0032},
    {'symbol': 'HDFCBANK', 'name': 'HDFC Bank Ltd', 'sector': 'Banking', 'risk': 'low', 'pe': 19.6, 'cap': 'Large Cap', 'base': 1742.80, 'vol': 0.0035},
    {'symbol': 'INFY', 'name': 'Infosys Ltd', 'sector': 'IT Services', 'risk': 'moderate', 'pe': 27.1, 'cap': 'Large Cap', 'base': 1894.40, 'vol': 0.0038},
    {'symbol': 'ICICIBANK', 'name': 'ICICI Bank Ltd', 'sector': 'Banking', 'risk': 'moderate', 'pe': 20.4, 'cap': 'Large Cap', 'base': 1296.20, 'vol': 0.0039},
    {'symbol': 'ITC', 'name': 'ITC Ltd', 'sector': 'FMCG', 'risk': 'low', 'pe': 26.8, 'cap': 'Large Cap', 'base': 478.60, 'vol': 0.0026},
    {'symbol': 'LT', 'name': 'Larsen & Toubro Ltd', 'sector': 'Infrastructure', 'risk': 'moderate', 'pe': 35.7, 'cap': 'Large Cap', 'base': 3648.00, 'vol': 0.0045},
    {'symbol': 'SUNPHARMA', 'name': 'Sun Pharmaceutical Inds', 'sector': 'Healthcare', 'risk': 'moderate', 'pe': 38.9, 'cap': 'Large Cap', 'base': 1812.30, 'vol': 0.0036},
    {'symbol': 'TATAMOTORS', 'name': 'Tata Motors Ltd', 'sector': 'Auto & EV', 'risk': 'high', 'pe': 12.8, 'cap': 'Large Cap', 'base': 814.50, 'vol': 0.0068},
    {'symbol': 'ZOMATO', 'name': 'Eternal (Zomato) Ltd', 'sector': 'Consumer Tech', 'risk': 'high', 'pe': 142.0, 'cap': 'Large Cap', 'base': 276.40, 'vol': 0.0078},
]

_GOLD_SEEDS = [
    {'symbol': 'GOLD_24K', 'name': '24K Digital Gold (99.9%)', 'kind': 'Physical / Digital', 'unit': 'gram', 'risk': 'moderate', 'base': 7845.00, 'vol': 0.0018, 'note': 'Live 24K benchmark per gram (10g quote shown alongside).'},
    {'symbol': 'GOLD_22K', 'name': '22K Gold Standard (91.6%)', 'kind': 'Jewellery Benchmark', 'unit': 'gram', 'risk': 'moderate', 'base': 7192.00, 'vol': 0.0018, 'note': 'Live 22K reference rate per gram.'},
    {'symbol': 'GOLDBEES', 'name': 'Nippon India ETF Gold BeES', 'kind': 'Gold ETF', 'unit': 'unit', 'risk': 'moderate', 'base': 66.45, 'vol': 0.0024, 'note': 'Exchange-traded gold unit tracking domestic physical gold.'},
    {'symbol': 'HDFCGOLD', 'name': 'HDFC Gold Direct Fund', 'kind': 'Gold Mutual Fund', 'unit': 'unit', 'risk': 'moderate', 'base': 23.84, 'vol': 0.0019, 'note': 'Mutual fund route into gold ETFs without needing a demat account.'},
    {'symbol': 'SGB_TRANCHE', 'name': 'Sovereign Gold Bond Series', 'kind': 'Govt Gold Bond', 'unit': 'gram', 'risk': 'low', 'base': 7790.00, 'vol': 0.0014, 'note': 'Tracks 24K gold value with 2.5% annual fixed coupon note.'},
]

_MF_SEEDS = [
    {'symbol': 'MF_NIFTY50', 'name': 'UTI Nifty 50 Index Fund', 'category': 'Index · Large Cap', 'risk': 'moderate', 'expense_ratio': 0.18, 'min_sip': 500, 'nav': 174.62, 'prev_nav': 173.48, 'ret_1y': 16.4, 'ret_3y': 14.8, 'description': 'Low-cost passive fund mirroring the NIFTY 50 index.'},
    {'symbol': 'MF_PPFAS', 'name': 'Parag Parikh Flexi Cap Fund', 'category': 'Equity · Flexi Cap', 'risk': 'high', 'expense_ratio': 0.62, 'min_sip': 1000, 'nav': 86.35, 'prev_nav': 85.72, 'ret_1y': 22.1, 'ret_3y': 18.6, 'description': 'Diversified equity fund across Indian and global large caps.'},
    {'symbol': 'MF_MIDCAP', 'name': 'HDFC Mid-Cap Opportunities', 'category': 'Equity · Mid Cap', 'risk': 'high', 'expense_ratio': 0.76, 'min_sip': 500, 'nav': 194.18, 'prev_nav': 192.95, 'ret_1y': 26.8, 'ret_3y': 24.3, 'description': 'Higher-growth mid-cap equity portfolio with higher volatility.'},
    {'symbol': 'MF_BALANCED', 'name': 'ICICI Pru Balanced Advantage', 'category': 'Hybrid · Dynamic', 'risk': 'moderate', 'expense_ratio': 0.88, 'min_sip': 500, 'nav': 74.12, 'prev_nav': 73.84, 'ret_1y': 13.7, 'ret_3y': 12.9, 'description': 'Dynamically shifts between equity and debt to cushion swings.'},
    {'symbol': 'MF_CORPBOND', 'name': 'ABSL Corporate Bond Fund', 'category': 'Debt · AAA Corporate', 'risk': 'low', 'expense_ratio': 0.34, 'min_sip': 1000, 'nav': 108.94, 'prev_nav': 108.86, 'ret_1y': 7.8, 'ret_3y': 7.1, 'description': 'High-grade corporate debt focused on steady accrual.'},
    {'symbol': 'MF_LIQUID', 'name': 'SBI Liquid Direct Growth', 'category': 'Debt · Liquid', 'risk': 'low', 'expense_ratio': 0.19, 'min_sip': 500, 'nav': 3982.40, 'prev_nav': 3981.65, 'ret_1y': 7.1, 'ret_3y': 6.4, 'description': 'Ultra-short maturity treasury & money-market reserve fund.'},
]


def _build_initial_state():
    now = datetime.now()
    nifty_prev = 24540.25
    nifty_open = 24585.00
    nifty_history = []
    cur = nifty_open
    for idx in range(36):
        ts = (now - timedelta(seconds=(35 - idx) * 5)).strftime('%H:%M:%S')
        drift = _RNG.gauss(0.00012, 0.00095)
        cur = round(cur * (1 + drift), 2)
        nifty_history.append({'time': ts, 'value': cur})

    values = [pt['value'] for pt in nifty_history]
    nifty = {
        'symbol': 'NIFTY50',
        'name': 'NIFTY 50',
        'prev_close': nifty_prev,
        'open': nifty_open,
        'price': values[-1],
        'day_high': max(values),
        'day_low': min(values),
        'history': nifty_history,
    }

    stocks = {}
    for seed in _STOCK_SEEDS:
        prev = seed['base']
        price = round(prev * (1 + _RNG.gauss(0.002, seed['vol'])), 2)
        spark = []
        s_cur = prev
        for _ in range(18):
            s_cur = round(s_cur * (1 + _RNG.gauss(0.0001, seed['vol'] * 0.45)), 2)
            spark.append(s_cur)
        spark[-1] = price
        stocks[seed['symbol']] = {
            'symbol': seed['symbol'],
            'name': seed['name'],
            'sector': seed['sector'],
            'risk': seed['risk'],
            'pe': seed['pe'],
            'cap': seed['cap'],
            'vol': seed['vol'],
            'prev_close': prev,
            'price': price,
            'day_high': round(max(spark + [price]), 2),
            'day_low': round(min(spark + [price]), 2),
            'sparkline': spark,
        }

    gold = {}
    for seed in _GOLD_SEEDS:
        prev = seed['base']
        spark = []
        g_cur = prev
        for _ in range(18):
            g_cur = round(g_cur * (1 + _RNG.gauss(0.00015, seed['vol'] * 0.5)), 2)
            spark.append(g_cur)
        gold[seed['symbol']] = {
            'symbol': seed['symbol'],
            'name': seed['name'],
            'kind': seed['kind'],
            'unit': seed['unit'],
            'risk': seed['risk'],
            'note': seed['note'],
            'vol': seed['vol'],
            'prev_close': prev,
            'price': spark[-1],
            'sparkline': spark,
        }

    mutual_funds = {}
    for seed in _MF_SEEDS:
        mutual_funds[seed['symbol']] = {
            'symbol': seed['symbol'],
            'name': seed['name'],
            'category': seed['category'],
            'risk': seed['risk'],
            'expense_ratio': seed['expense_ratio'],
            'min_sip': seed['min_sip'],
            'prev_nav': seed['prev_nav'],
            'nav': seed['nav'],
            'ret_1y': seed['ret_1y'],
            'ret_3y': seed['ret_3y'],
            'description': seed['description'],
        }

    return {'nifty': nifty, 'stocks': stocks, 'gold': gold, 'mutual_funds': mutual_funds}


_STATE = _build_initial_state()


def _advance_ticks_locked():
    global _LAST_TICK_AT
    now_ts = time.monotonic()
    if now_ts - _LAST_TICK_AT < _TICK_INTERVAL_SECONDS:
        return
    _LAST_TICK_AT = now_ts

    nifty = _STATE['nifty']
    # Mean-reverting intraday drift anchored softly around open so values stay realistic.
    anchor_pull = (nifty['open'] * 1.003 - nifty['price']) / nifty['open'] * 0.04
    market_shock = _RNG.gauss(anchor_pull, 0.00085)
    new_nifty = round(max(nifty['open'] * 0.94, nifty['price'] * (1 + market_shock)), 2)
    nifty['price'] = new_nifty
    nifty['day_high'] = round(max(nifty['day_high'], new_nifty), 2)
    nifty['day_low'] = round(min(nifty['day_low'], new_nifty), 2)
    nifty['history'].append({'time': datetime.now().strftime('%H:%M:%S'), 'value': new_nifty})
    if len(nifty['history']) > 48:
        nifty['history'] = nifty['history'][-48:]

    for item in _STATE['stocks'].values():
        mean_pull = (item['prev_close'] - item['price']) / item['prev_close'] * 0.03
        step = market_shock * 0.75 + _RNG.gauss(mean_pull, item['vol'] * 0.42)
        new_price = round(max(1.0, item['price'] * (1 + step)), 2)
        item['price'] = new_price
        item['day_high'] = round(max(item['day_high'], new_price), 2)
        item['day_low'] = round(min(item['day_low'], new_price), 2)
        item['sparkline'].append(new_price)
        if len(item['sparkline']) > 20:
            item['sparkline'] = item['sparkline'][-20:]

    gold_macro = _RNG.gauss(0.0, 0.0009)
    for item in _STATE['gold'].values():
        mean_pull = (item['prev_close'] - item['price']) / item['prev_close'] * 0.025
        step = gold_macro + _RNG.gauss(mean_pull, item['vol'] * 0.35)
        new_price = round(max(1.0, item['price'] * (1 + step)), 2)
        item['price'] = new_price
        item['sparkline'].append(new_price)
        if len(item['sparkline']) > 20:
            item['sparkline'] = item['sparkline'][-20:]


def _with_deltas(price, prev):
    change = round(price - prev, 2)
    change_pct = round((change / prev) * 100, 2) if prev else 0.0
    return change, change_pct


def get_market_snapshot():
    """Return current live NIFTY 50, stocks, gold, and mutual funds snapshot."""
    with _LOCK:
        _advance_ticks_locked()
        n = _STATE['nifty']
        n_chg, n_pct = _with_deltas(n['price'], n['prev_close'])
        nifty_out = {
            'symbol': n['symbol'],
            'name': n['name'],
            'price': n['price'],
            'prev_close': n['prev_close'],
            'open': n['open'],
            'day_high': n['day_high'],
            'day_low': n['day_low'],
            'change': n_chg,
            'change_pct': n_pct,
            'history': list(n['history']),
        }

        stocks_out = []
        for s in _STATE['stocks'].values():
            chg, pct = _with_deltas(s['price'], s['prev_close'])
            stocks_out.append({
                'asset_type': 'stock',
                'symbol': s['symbol'],
                'name': s['name'],
                'sector': s['sector'],
                'risk': s['risk'],
                'pe': s['pe'],
                'cap': s['cap'],
                'price': s['price'],
                'prev_close': s['prev_close'],
                'day_high': s['day_high'],
                'day_low': s['day_low'],
                'change': chg,
                'change_pct': pct,
                'sparkline': list(s['sparkline']),
            })

        gold_out = []
        for g in _STATE['gold'].values():
            chg, pct = _with_deltas(g['price'], g['prev_close'])
            gold_out.append({
                'asset_type': 'gold',
                'symbol': g['symbol'],
                'name': g['name'],
                'kind': g['kind'],
                'unit': g['unit'],
                'risk': g['risk'],
                'note': g['note'],
                'price': g['price'],
                'price_10g': round(g['price'] * 10, 2) if g['unit'] == 'gram' else None,
                'prev_close': g['prev_close'],
                'change': chg,
                'change_pct': pct,
                'sparkline': list(g['sparkline']),
            })

        mfs_out = []
        for m in _STATE['mutual_funds'].values():
            chg, pct = _with_deltas(m['nav'], m['prev_nav'])
            mfs_out.append({
                'asset_type': 'mutual_fund',
                'symbol': m['symbol'],
                'name': m['name'],
                'category': m['category'],
                'risk': m['risk'],
                'expense_ratio': m['expense_ratio'],
                'min_sip': m['min_sip'],
                'price': m['nav'],
                'prev_nav': m['prev_nav'],
                'change': chg,
                'change_pct': pct,
                'ret_1y': m['ret_1y'],
                'ret_3y': m['ret_3y'],
                'description': m['description'],
            })

        return {
            'updated_at': datetime.now().strftime('%H:%M:%S'),
            'currency': 'INR',
            'nifty': nifty_out,
            'stocks': stocks_out,
            'gold': gold_out,
            'mutual_funds': mfs_out,
        }


def find_instrument(asset_type, symbol):
    """Look up an instrument and its current live price from the market snapshot."""
    snap = get_market_snapshot()
    bucket_map = {'stock': 'stocks', 'gold': 'gold', 'mutual_fund': 'mutual_funds'}
    bucket = bucket_map.get(asset_type)
    if not bucket:
        return None
    for item in snap[bucket]:
        if item['symbol'] == symbol:
            return item
    return None


def summarize_portfolio(orders):
    """Aggregate user Order records into live holdings and summary metrics."""
    snap = get_market_snapshot()
    live_prices = {}
    for bucket in ('stocks', 'gold', 'mutual_funds'):
        for item in snap[bucket]:
            live_prices[(item['asset_type'], item['symbol'])] = item

    positions = {}
    for order in reversed(orders):  # chronological order for accurate average cost
        key = (order.asset_type, order.symbol)
        pos = positions.setdefault(key, {
            'asset_type': order.asset_type,
            'symbol': order.symbol,
            'name': order.name,
            'quantity': 0.0,
            'cost_basis': 0.0,
        })
        if order.side == 'BUY':
            pos['quantity'] += order.quantity
            pos['cost_basis'] += order.total_amount
        elif order.side == 'SELL' and pos['quantity'] > 0:
            sell_qty = min(order.quantity, pos['quantity'])
            avg = pos['cost_basis'] / pos['quantity']
            pos['quantity'] -= sell_qty
            pos['cost_basis'] = max(0.0, pos['cost_basis'] - sell_qty * avg)

    holdings = []
    total_invested = 0.0
    total_current = 0.0
    for key, pos in positions.items():
        if pos['quantity'] <= 1e-6:
            continue
        live = live_prices.get(key)
        live_price = live['price'] if live else (pos['cost_basis'] / pos['quantity'])
        qty = round(pos['quantity'], 4)
        invested = round(pos['cost_basis'], 2)
        current_value = round(qty * live_price, 2)
        pnl = round(current_value - invested, 2)
        pnl_pct = round((pnl / invested) * 100, 2) if invested else 0.0
        total_invested += invested
        total_current += current_value
        holdings.append({
            'asset_type': pos['asset_type'],
            'symbol': pos['symbol'],
            'name': pos['name'],
            'quantity': qty,
            'avg_price': round(invested / qty, 2),
            'live_price': live_price,
            'invested': invested,
            'current_value': current_value,
            'pnl': pnl,
            'pnl_pct': pnl_pct,
            'unit': live.get('unit', 'shares') if pos['asset_type'] == 'gold' else ('units' if pos['asset_type'] == 'mutual_fund' else 'shares'),
        })

    holdings.sort(key=lambda h: h['current_value'], reverse=True)
    total_pnl = round(total_current - total_invested, 2)
    total_pnl_pct = round((total_pnl / total_invested) * 100, 2) if total_invested else 0.0
    recent_orders = [{
        'id': o.id,
        'asset_type': o.asset_type,
        'symbol': o.symbol,
        'name': o.name,
        'side': o.side,
        'order_mode': o.order_mode,
        'quantity': round(o.quantity, 4),
        'price': round(o.price, 2),
        'total_amount': round(o.total_amount, 2),
        'created_at': o.created_at.isoformat(),
    } for o in orders[:20]]

    return {
        'summary': {
            'total_invested': round(total_invested, 2),
            'current_value': round(total_current, 2),
            'total_pnl': total_pnl,
            'total_pnl_pct': total_pnl_pct,
            'holdings_count': len(holdings),
        },
        'holdings': holdings,
        'orders': recent_orders,
    }
