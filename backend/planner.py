"""Transparent educational baseline. The return outlook is illustrative, based on
long-term per-category return assumptions; live market context comes from market.py."""
import numpy as np
import pandas as pd

CATALOG = [
    {'id': 'stocks', 'name': 'Stocks', 'description': 'Shares in individual companies; higher ups and downs.', 'risk': 5, 'volatility': 'High'},
    {'id': 'mutual_funds', 'name': 'Mutual funds', 'description': 'Pooled investments managed according to a fund strategy.', 'risk': 3, 'volatility': 'Medium'},
    {'id': 'bonds', 'name': 'Bonds', 'description': 'Loans to governments or companies that carry issuer and rate risk.', 'risk': 2, 'volatility': 'Low to medium'},
    {'id': 'gold', 'name': 'Gold', 'description': 'A commodity that can diversify a portfolio but has price risk.', 'risk': 3, 'volatility': 'Medium to high'},
    {'id': 'fixed_deposits', 'name': 'Fixed deposits', 'description': 'Bank deposits with stated terms; rates and protections vary by provider and country.', 'risk': 1, 'volatility': 'Low'},
    {'id': 'cash', 'name': 'Cash / savings', 'description': 'Liquid reserves; inflation can reduce purchasing power over time.', 'risk': 1, 'volatility': 'Low'},
]
BASE = {
    'conservative': {'stocks': 5, 'mutual_funds': 15, 'bonds': 35, 'gold': 10, 'fixed_deposits': 25, 'cash': 10},
    'moderate': {'stocks': 20, 'mutual_funds': 30, 'bonds': 25, 'gold': 10, 'fixed_deposits': 10, 'cash': 5},
    'aggressive': {'stocks': 40, 'mutual_funds': 30, 'bonds': 10, 'gold': 10, 'fixed_deposits': 5, 'cash': 5},
}
GOAL_LABELS = {'retirement': 'Retirement', 'education': 'Education', 'home': 'Home purchase', 'other': 'Other goal'}
# Illustrative long-term nominal annual return ranges (%) per category. These are
# planning assumptions for the outlook estimate, NOT live market data or a promise.
ASSUMED_RETURNS = {
    'stocks': (10.0, 13.0), 'mutual_funds': (9.0, 12.0), 'bonds': (6.0, 7.5),
    'gold': (7.0, 10.0), 'fixed_deposits': (5.5, 7.0), 'cash': (2.5, 4.0),
}


def horizon_total_months(profile):
    return int(profile.get('horizon', 0)) * 12 + int(profile.get('horizon_months', 0) or 0)


def format_horizon(profile):
    years, months = divmod(horizon_total_months(profile), 12)
    parts = []
    if years: parts.append(f"{years} year{'s' if years != 1 else ''}")
    if months or not parts: parts.append(f"{months} month{'s' if months != 1 else ''}")
    return ' '.join(parts)


def validate_profile(data):
    errors = {}
    try:
        age = int(data.get('age'))
        if not 18 <= age <= 100: errors['age'] = 'Enter an age between 18 and 100.'
    except (TypeError, ValueError): errors['age'] = 'Enter your age as a whole number.'
    for field, label in [('income', 'Annual income'), ('monthly_investment', 'Monthly investment')]:
        try:
            val = float(data.get(field))
            if val < 0 or val > 1_000_000_000: errors[field] = f'{label} must be between 0 and 1,000,000,000.'
        except (TypeError, ValueError): errors[field] = f'Enter a valid number for {label.lower()}.'
    horizon_years = horizon_months = None
    try:
        horizon_years = int(data.get('horizon'))
        if not 0 <= horizon_years <= 70: errors['horizon'] = 'Choose years between 0 and 70.'
    except (TypeError, ValueError): errors['horizon'] = 'Enter the horizon in whole years.'
    try:
        horizon_months = int(data.get('horizon_months', 0))
        if not 0 <= horizon_months <= 11: errors['horizon_months'] = 'Choose months between 0 and 11.'
    except (TypeError, ValueError): errors['horizon_months'] = 'Enter the extra months as a whole number.'
    if horizon_years is not None and horizon_months is not None and 'horizon' not in errors and 'horizon_months' not in errors:
        if horizon_years * 12 + horizon_months < 12: errors['horizon'] = 'Choose a total time horizon of at least 1 year.'
    if data.get('goal') not in GOAL_LABELS: errors['goal'] = 'Choose one of the listed goals.'
    if data.get('risk_preference') not in ('low', 'balanced', 'high'): errors['risk_preference'] = 'Choose a listed risk preference.'
    prefs = data.get('preferences', [])
    if not isinstance(prefs, list) or any(p not in {x['id'] for x in CATALOG} for p in prefs): errors['preferences'] = 'Choose valid investment categories.'
    return errors


def assess_risk(profile):
    """Points-based baseline (0-100), not trained ML; weights documented in README."""
    score = {'low': 10, 'balanced': 30, 'high': 50}[profile['risk_preference']]
    years = horizon_total_months(profile) / 12
    age = int(profile['age'])
    score += min(25, max(0, (years - 3) * 1.2))
    score += max(-15, min(10, (40 - age) * .35))
    income = float(profile['income'])
    monthly = float(profile['monthly_investment'])
    ratio = monthly * 12 / income if income else (1 if monthly else 0)
    score += max(-15, min(10, (ratio - .1) * 25))
    score = round(max(0, min(100, score)))
    category = 'conservative' if score < 34 else 'moderate' if score < 67 else 'aggressive'
    factors = [f"Stated risk preference: {profile['risk_preference']} (starting score).",
               f"Time horizon: {format_horizon(profile)} {'adds' if years > 3 else 'adds little to'} capacity for market fluctuation.",
               f"Age: {age} years; income and monthly contribution are considered as context."]
    if ratio > .4: factors.append('Your planned contribution is a large share of stated annual income; review affordability.')
    return {'score': score, 'category': category, 'factors': factors}


def recommend(profile):
    risk = assess_risk(profile)
    allocation = BASE[risk['category']].copy()
    prefs = profile.get('preferences') or []
    # Keep hard safety bounds while modestly honoring selected categories, then normalize.
    for key in prefs:
        allocation[key] += 4
    if profile['goal'] in ('education', 'home') and horizon_total_months(profile) <= 60:
        allocation['fixed_deposits'] += 6
        allocation['cash'] += 4
        allocation['stocks'] = max(0, allocation['stocks'] - 10)
        allocation['mutual_funds'] = max(0, allocation['mutual_funds'] - 4)
    # Pandas keeps the recommendation as structured tabular data for transparent processing.
    frame = pd.DataFrame(CATALOG)
    frame['weight'] = frame['id'].map(allocation).fillna(0)
    frame = frame[frame.weight > 0].copy()
    frame['percent'] = np.round(frame.weight / frame.weight.sum() * 100, 2)
    # Assign rounding remainder to largest category so displayed allocation totals exactly 100.
    diff = round(100 - frame.percent.sum(), 2)
    frame.loc[frame.weight.idxmax(), 'percent'] += diff
    items = []
    amount = float(profile['monthly_investment'])
    for _, row in frame.iterrows():
        items.append({'id': row.id, 'name': row['name'], 'description': row.description, 'risk': row.volatility,
                      'percent': float(row.percent), 'monthly_amount': round(amount * float(row.percent) / 100, 2)})
    reasons = [f"The baseline mix reflects a {risk['category']} risk category and a {format_horizon(profile)} horizon.",
               'Selected preferences receive a small additional allocation, subject to normalization.',
               'This is an educational allocation example, not individualized regulated investment advice.']
    total_months = horizon_total_months(profile)
    low_pct = round(sum(i['percent'] * ASSUMED_RETURNS[i['id']][0] for i in items) / 100, 1)
    high_pct = round(sum(i['percent'] * ASSUMED_RETURNS[i['id']][1] for i in items) / 100, 1)

    def _project(annual_pct):
        monthly_rate = (1 + annual_pct / 100) ** (1 / 12) - 1
        if monthly_rate <= 0: return round(amount * total_months, 2)
        return round(amount * (((1 + monthly_rate) ** total_months - 1) / monthly_rate), 2)

    outlook = {
        'low_pct': low_pct, 'high_pct': high_pct,
        'projected_low': _project(low_pct), 'projected_high': _project(high_pct),
        'total_invested': round(amount * total_months, 2),
        'basis': 'Illustrative long-term return assumptions per category, weighted by this allocation.',
    }
    return {'risk': risk, 'allocation': items, 'goal_label': GOAL_LABELS[profile['goal']], 'reasons': reasons,
            'monthly_investment': amount, 'horizon': int(profile['horizon']), 'horizon_months': int(profile.get('horizon_months', 0) or 0),
            'horizon_label': format_horizon(profile), 'total_months': total_months,
            'expected_return': outlook,
            'return_note': 'Illustrative outlook only — based on long-term category assumptions, not a guarantee. See live market context from the simulated feed.'}
