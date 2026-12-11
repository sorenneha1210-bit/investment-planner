"""Profile-aware AI Investment Agent and conversational assistant."""
from .planner import assess_risk, GOAL_LABELS


def _default_profile():
    return {
        'age': 32,
        'income': 900000,
        'monthly_investment': 15000,
        'goal': 'retirement',
        'horizon': 10,
        'risk_preference': 'balanced',
        'preferences': ['stocks', 'mutual_funds', 'gold'],
    }


def _risk_context(profile, plan_snapshot):
    prof = profile or _default_profile()
    if plan_snapshot and plan_snapshot.get('risk'):
        risk = plan_snapshot['risk']
    else:
        risk = assess_risk(prof)
    alloc_map = {}
    if plan_snapshot and plan_snapshot.get('allocation'):
        alloc_map = {item['id']: item for item in plan_snapshot['allocation']}
    return prof, risk, alloc_map


def _index_market(market_snapshot):
    stocks = {s['symbol']: s for s in market_snapshot['stocks']}
    gold = {g['symbol']: g for g in market_snapshot['gold']}
    mfs = {m['symbol']: m for m in market_snapshot['mutual_funds']}
    return stocks, gold, mfs


def build_ai_recommendations(profile, plan_snapshot, market_snapshot, portfolio=None):
    """Return structured AI picks across stocks, gold, mutual funds, and other assets."""
    prof, risk, alloc_map = _risk_context(profile, plan_snapshot)
    category = risk['category']  # 'conservative' | 'moderate' | 'aggressive'
    horizon = int(prof.get('horizon') or 10)
    goal = prof.get('goal') or 'other'
    goal_label = GOAL_LABELS.get(goal, 'Personal goal')
    monthly = float(prof.get('monthly_investment') or 10000)
    prefs = set(prof.get('preferences') or [])
    stocks, gold, mfs = _index_market(market_snapshot)

    # 1. Stock picks aligned with risk score & horizon
    if category == 'conservative' or horizon <= 3:
        stock_syms = [('ITC', 'Defensive FMCG leader with steadier cash flows.'),
                      ('TCS', 'Large-cap IT bellwether with lower intraday volatility.'),
                      ('HDFCBANK', 'Core private banking franchise suited for steady compounding.')]
    elif category == 'moderate':
        stock_syms = [('RELIANCE', 'Diversified large-cap anchor across energy, retail, and telecom.'),
                      ('ICICIBANK', 'Strong retail & corporate banking momentum at reasonable valuation.'),
                      ('INFY', 'Quality IT services exposure balancing domestic cyclicals.'),
                      ('LT', 'Infrastructure & capex proxy aligned with multi-year growth.')]
    else:
        stock_syms = [('TATAMOTORS', 'Higher-beta auto & EV growth play suited to your longer horizon.'),
                      ('ZOMATO', 'High-growth consumer tech exposure for aggressive return seeking.'),
                      ('RELIANCE', 'Large-cap core stabilizer alongside higher-volatility bets.'),
                      ('LT', 'Cyclical infrastructure upside for multi-year compounding.')]

    stock_share = alloc_map.get('stocks', {}).get('percent', 20 if category == 'moderate' else (5 if category == 'conservative' else 40))
    stock_budget = round(monthly * stock_share / 100, 2)
    stock_picks = []
    for sym, reason in stock_syms:
        item = stocks.get(sym)
        if item:
            stock_picks.append({
                'asset_type': 'stock',
                'symbol': item['symbol'],
                'name': item['name'],
                'price': item['price'],
                'change_pct': item['change_pct'],
                'risk': item['risk'],
                'reason': reason,
                'suggested_amount': round(stock_budget / max(1, len(stock_syms)), 2),
            })

    # 2. Gold & Gold Fund picks
    gold_share = alloc_map.get('gold', {}).get('percent', 10)
    gold_budget = round(monthly * gold_share / 100, 2)
    if horizon >= 5:
        gold_syms = [('SGB_TRANCHE', 'Tracks 24K gold for long horizons with added fixed coupon structure.'),
                     ('HDFCGOLD', 'Convenient mutual fund route for monthly gold SIP accumulation.'),
                     ('GOLDBEES', 'Liquid exchange-traded gold unit for tactical hedging.')]
    else:
        gold_syms = [('GOLDBEES', 'High-liquidity Gold ETF suitable when horizon is shorter.'),
                     ('GOLD_24K', 'Direct 24K digital gold in flexible small gram increments.'),
                     ('HDFCGOLD', 'Paperless gold mutual fund matching your diversification sleeve.')]

    gold_picks = []
    for sym, reason in gold_syms:
        item = gold.get(sym)
        if item:
            gold_picks.append({
                'asset_type': 'gold',
                'symbol': item['symbol'],
                'name': item['name'],
                'price': item['price'],
                'change_pct': item['change_pct'],
                'risk': item['risk'],
                'reason': reason,
                'suggested_amount': round(gold_budget / max(1, len(gold_syms)), 2),
            })

    # 3. Mutual Fund picks
    mf_share = alloc_map.get('mutual_funds', {}).get('percent', 30)
    mf_budget = round(monthly * mf_share / 100, 2)
    if category == 'conservative' or (goal in ('education', 'home') and horizon <= 5):
        mf_syms = [('MF_LIQUID', 'Keeps near-term goal money liquid with low interest-rate sensitivity.'),
                   ('MF_CORPBOND', 'High-grade AAA corporate debt for predictable accrual.'),
                   ('MF_BALANCED', 'Dynamic hybrid mix capping equity drawdowns.')]
    elif category == 'moderate':
        mf_syms = [('MF_NIFTY50', 'Low-cost (0.18% TER) core index tracking NIFTY 50 leaders.'),
                   ('MF_BALANCED', 'Balances equity upside with automatic debt rebalancing.'),
                   ('MF_CORPBOND', 'Debt stabilizer cushioning market volatility.')]
    else:
        mf_syms = [('MF_PPFAS', 'High-conviction flexi-cap core for long-term wealth building.'),
                   ('MF_MIDCAP', 'Growth-oriented mid-cap alpha for 7+ year horizons.'),
                   ('MF_NIFTY50', 'Low-fee large-cap anchor keeping core costs minimal.')]

    mf_picks = []
    for sym, reason in mf_syms:
        item = mfs.get(sym)
        if item:
            mf_picks.append({
                'asset_type': 'mutual_fund',
                'symbol': item['symbol'],
                'name': item['name'],
                'price': item['price'],
                'change_pct': item['change_pct'],
                'risk': item['risk'],
                'reason': reason,
                'suggested_amount': max(item['min_sip'], round(mf_budget / max(1, len(mf_syms)), 2)),
            })

    # 4. Other categories (Bonds, Fixed Deposits, Liquid Cash)
    other_items = []
    for oid, title, fallback_pct, guidance in [
        ('bonds', 'Corporate & Govt Bonds', 20, 'Consider laddered AAA corporate debt or G-Sec funds to steady equity swings.'),
        ('fixed_deposits', 'Fixed Deposits / Term Deposits', 10, 'Useful for locking near-term milestones without market volatility.'),
        ('cash', 'Liquid Savings & Emergency Buffer', 5, 'Maintain 3–6 months of expenses in instant-access savings or liquid funds.'),
    ]:
        alloc_entry = alloc_map.get(oid)
        pct = alloc_entry['percent'] if alloc_entry else fallback_pct
        amt = alloc_entry['monthly_amount'] if alloc_entry else round(monthly * pct / 100, 2)
        other_items.append({'id': oid, 'name': title, 'percent': pct, 'monthly_amount': amt, 'guidance': guidance})

    headline = (
        f"For your {goal_label.lower()} goal ({horizon} yrs) and {category} risk score "
        f"({risk['score']}/100), prioritize diversified core funds (~{mf_share}%), "
        f"selective equities (~{stock_share}%), and a ~{gold_share}% gold hedge."
    )
    if prefs:
        headline += f" Your stated interest in {', '.join(sorted(prefs)).replace('_', ' ')} is factored in."

    holdings_count = portfolio['summary']['holdings_count'] if portfolio else 0

    return {
        'profile_summary': {
            'goal_label': goal_label,
            'horizon': horizon,
            'risk_category': category,
            'risk_score': risk['score'],
            'monthly_investment': monthly,
            'holdings_count': holdings_count,
        },
        'headline': headline,
        'stocks': stock_picks,
        'gold': gold_picks,
        'mutual_funds': mf_picks,
        'others': other_items,
    }


def answer_chat(message, profile, plan_snapshot, market_snapshot, portfolio=None):
    """Generate a contextual AI agent response grounded in user profile & live market data."""
    text = (message or '').strip()
    lower = text.lower()
    recs = build_ai_recommendations(profile, plan_snapshot, market_snapshot, portfolio)
    ps = recs['profile_summary']
    nifty = market_snapshot['nifty']
    stocks, gold, mfs = _index_market(market_snapshot)

    # Check if user asked about a specific instrument by symbol or keyword
    all_assets = list(stocks.values()) + list(gold.values()) + list(mfs.values())
    for asset in all_assets:
        sym = asset['symbol'].lower()
        short_name = asset['name'].lower().split()[0]
        if sym in lower or (len(short_name) > 3 and short_name in lower and short_name not in ('gold', 'fund', 'tata', 'hdfc', 'icici', 'india')):
            fit_note = (
                f"fits your {ps['risk_category']} risk profile well"
                if (asset['risk'] == ps['risk_category'] or (ps['risk_category'] == 'aggressive') or (ps['risk_category'] == 'moderate' and asset['risk'] == 'low'))
                else f"carries {asset['risk']} volatility, which is higher than your {ps['risk_category']} baseline—keep position size modest"
            )
            direction = 'up' if asset['change'] >= 0 else 'down'
            reply = (
                f"**{asset['name']} ({asset['symbol']})** is trading at **₹{asset['price']:,.2f}** "
                f"({direction} {asset['change_pct']:+.2f}% today). Based on your {ps['horizon']}-year {ps['goal_label'].lower()} plan, "
                f"this option {fit_note}."
            )
            return {
                'reply': reply,
                'suggested_picks': [{
                    'asset_type': asset['asset_type'],
                    'symbol': asset['symbol'],
                    'name': asset['name'],
                    'price': asset['price'],
                    'change_pct': asset['change_pct'],
                    'reason': f"Matched to your query ({asset['risk']} risk).",
                }],
                'quick_prompts': [
                    'Recommend stocks for my profile',
                    'Should I add gold or mutual funds?',
                    'Split my monthly investment',
                ],
            }

    # Intent: portfolio review
    if any(k in lower for k in ('portfolio', 'holding', 'bought', 'my investment', 'p&l', 'pnl')):
        summary = (portfolio or {}).get('summary', {})
        holdings = (portfolio or {}).get('holdings', [])
        if not holdings:
            return {
                'reply': (
                    f"You don't have any executed purchases yet. Based on your **{ps['risk_category']}** profile "
                    f"and **{ps['horizon']}-year** {ps['goal_label'].lower()} horizon, a great first step is starting with a core Mutual Fund "
                    f"like **{recs['mutual_funds'][0]['name']}** and a small allocation to **{recs['gold'][0]['name']}**."
                ),
                'suggested_picks': [recs['mutual_funds'][0], recs['gold'][0], recs['stocks'][0]],
                'quick_prompts': ['Build my monthly starter basket', 'Top stock picks for me', 'Why gold?'],
            }
        top_h = holdings[0]
        return {
            'reply': (
                f"You currently hold **{summary['holdings_count']} position(s)** worth **₹{summary['current_value']:,.2f}** "
                f"(invested ₹{summary['total_invested']:,.2f}, P&L **{summary['total_pnl']:+,.2f} / {summary['total_pnl_pct']:+.2f}%**). "
                f"Your largest position is **{top_h['name']}**. To keep aligned with your {ps['risk_category']} plan, "
                f"consider balancing across mutual funds, gold, and debt."
            ),
            'suggested_picks': [recs['mutual_funds'][0], recs['gold'][0]],
            'quick_prompts': ['What should I buy next?', 'Check NIFTY 50 trend', 'Other safe options'],
        }

    # Intent: NIFTY 50 / market pulse
    if any(k in lower for k in ('nifty', 'market', 'index', 'gainer', 'loser', 'today')):
        sorted_stocks = sorted(stocks.values(), key=lambda x: x['change_pct'], reverse=True)
        top_gainer = sorted_stocks[0]
        top_loser = sorted_stocks[-1]
        n_dir = 'up' if nifty['change'] >= 0 else 'down'
        return {
            'reply': (
                f"**NIFTY 50** is currently at **{nifty['price']:,.2f}** ({n_dir} **{nifty['change']:+.2f} / {nifty['change_pct']:+.2f}%**; "
                f"day range {nifty['day_low']:,.2f} – {nifty['day_high']:,.2f}).\n\n"
                f"• Top mover: **{top_gainer['symbol']}** ({top_gainer['change_pct']:+.2f}%)\n"
                f"• Weakest mover: **{top_loser['symbol']}** ({top_loser['change_pct']:+.2f}%)\n\n"
                f"For your {ps['risk_category']} profile, focus on systematic accumulation rather than chasing single-day moves."
            ),
            'suggested_picks': recs['stocks'][:2] + [recs['mutual_funds'][0]],
            'quick_prompts': ['Recommend stocks for me', 'Show live gold advice', 'Split my monthly budget'],
        }

    # Intent: Gold / Gold funds
    if any(k in lower for k in ('gold', 'sgb', 'goldbees', 'metal', 'hedge')):
        g24 = gold.get('GOLD_24K')
        return {
            'reply': (
                f"**24K Gold** is currently **₹{g24['price']:,.2f}/g** (**₹{g24['price']*10:,.2f}/10g**, {g24['change_pct']:+.2f}% today).\n\n"
                f"For your **{ps['horizon']}-year {ps['goal_label'].lower()}** plan ({ps['risk_category']} risk), gold acts as a volatility cushion:\n"
                f"• **{recs['gold'][0]['name']}**: {recs['gold'][0]['reason']}\n"
                f"• **{recs['gold'][1]['name']}**: {recs['gold'][1]['reason']}"
            ),
            'suggested_picks': recs['gold'][:3],
            'quick_prompts': ['Recommend mutual funds', 'Recommend stocks for me', 'How much in Bonds & FDs?'],
        }

    # Intent: Mutual Funds / SIP
    if any(k in lower for k in ('mutual', 'sip', 'nav', 'index fund', 'flexi', 'midcap')):
        lines = '\n'.join([f"• **{m['name']}** (₹{m['price']:,.2f}) — {m['reason']}" for m in recs['mutual_funds']])
        return {
            'reply': (
                f"Given your **{ps['risk_category']}** risk score (**{ps['risk_score']}/100**) and **{ps['horizon']}-year** horizon, "
                f"here are my top mutual fund matches:\n\n{lines}"
            ),
            'suggested_picks': recs['mutual_funds'],
            'quick_prompts': ['Recommend stocks too', 'Should I add Gold ETFs?', 'Split my monthly budget'],
        }

    # Intent: Stocks
    if any(k in lower for k in ('stock', 'share', 'equity', 'equities', 'buy')):
        lines = '\n'.join([f"• **{s['symbol']}** (₹{s['price']:,.2f}, {s['change_pct']:+.2f}%) — {s['reason']}" for s in recs['stocks']])
        return {
            'reply': (
                f"For a **{ps['risk_category']}** investor targeting **{ps['goal_label'].lower()}** over **{ps['horizon']} years**, "
                f"these listed stocks fit your risk guardrails:\n\n{lines}"
            ),
            'suggested_picks': recs['stocks'],
            'quick_prompts': ['Best mutual funds for me', 'Live gold recommendation', 'Review my portfolio'],
        }

    # Intent: Other assets (bonds, FD, cash) or budget split
    if any(k in lower for k in ('other', 'bond', 'fd', 'fixed', 'cash', 'safe', 'split', 'budget', 'monthly', 'all')):
        other_lines = '\n'.join([f"• **{o['name']}** ({o['percent']}%, ~₹{o['monthly_amount']:,.0f}/mo): {o['guidance']}" for o in recs['others']])
        return {
            'reply': (
                f"Here is a complete profile-matched breakdown for your **₹{ps['monthly_investment']:,.0f}/month** plan ({ps['risk_category']} · {ps['horizon']} yrs):\n\n"
                f"• **Stocks**: {recs['stocks'][0]['symbol']} & {recs['stocks'][1]['symbol']}\n"
                f"• **Gold**: {recs['gold'][0]['name']}\n"
                f"• **Mutual Funds**: {recs['mutual_funds'][0]['name']} & {recs['mutual_funds'][1]['name']}\n\n"
                f"**Other stabilizing assets:**\n{other_lines}"
            ),
            'suggested_picks': [recs['stocks'][0], recs['gold'][0], recs['mutual_funds'][0]],
            'quick_prompts': ['Tell me about NIFTY 50 today', 'Review my holdings', 'Best mutual funds for me'],
        }

    # Default comprehensive greeting / holistic recommendation
    return {
        'reply': (
            f"{recs['headline']}\n\n"
            f"Top matches right now:\n"
            f"• **Stock:** {recs['stocks'][0]['name']} ({recs['stocks'][0]['symbol']} at ₹{recs['stocks'][0]['price']:,.2f})\n"
            f"• **Gold:** {recs['gold'][0]['name']} (₹{recs['gold'][0]['price']:,.2f})\n"
            f"• **Mutual Fund:** {recs['mutual_funds'][0]['name']} (NAV ₹{recs['mutual_funds'][0]['price']:,.2f})\n"
            f"• **Others:** {recs['others'][0]['name']} ({recs['others'][0]['percent']}%)\n\n"
            f"Ask me about any stock, gold rate, mutual fund SIP, NIFTY 50, or your portfolio!"
        ),
        'suggested_picks': [recs['stocks'][0], recs['gold'][0], recs['mutual_funds'][0]],
        'quick_prompts': [
            'Recommend stocks for my profile',
            'Should I buy Gold ETF or 24K Gold?',
            'Best mutual funds for my goal',
            'Split my monthly budget',
        ],
    }
