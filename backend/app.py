import os
import re
from functools import wraps
from flask import Flask, jsonify, request, session, send_from_directory
from dotenv import load_dotenv
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from .models import db, User, Profile, Plan, Order
from .planner import CATALOG, GOAL_LABELS, validate_profile, recommend
from .market import get_market_snapshot, find_instrument, summarize_portfolio
from .ai_agent import build_ai_recommendations, answer_chat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
load_dotenv(os.path.join(ROOT, '.env'))
app = Flask(__name__, static_folder=os.path.join(ROOT, 'frontend', 'dist'), static_url_path='')
secret_key = os.environ.get('SECRET_KEY')
if not secret_key or secret_key == 'replace-with-a-long-random-secret':
    raise RuntimeError('SECRET_KEY is not set. Copy .env.example to .env and set a long random SECRET_KEY.')
app.config['SECRET_KEY'] = secret_key
db_url = os.environ.get('DATABASE_URL', 'sqlite:///investment_planner.db')
if db_url.startswith('postgres://'): db_url = db_url.replace('postgres://', 'postgresql://', 1)
app.config['SQLALCHEMY_DATABASE_URI'] = db_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'
CORS(app, supports_credentials=True, origins=os.environ.get('FRONTEND_ORIGIN', 'http://localhost:5173'))
db.init_app(app)
with app.app_context():
    db.create_all()
    from sqlalchemy import inspect, text
    inspector = inspect(db.engine)
    for table, column, ddl in (('user', 'name', 'VARCHAR(80)'), ('profile', 'horizon_months', 'INTEGER NOT NULL DEFAULT 0')):
        if table in inspector.get_table_names() and column not in {c['name'] for c in inspector.get_columns(table)}:
            db.session.execute(text(f'ALTER TABLE "{table}" ADD COLUMN "{column}" {ddl}'))
            db.session.commit()


def signed_in(fn):
    @wraps(fn)
    def wrapped(*args, **kwargs):
        user = db.session.get(User, session.get('user_id')) if session.get('user_id') else None
        if not user: return jsonify(error='Please sign in to continue.'), 401
        return fn(user, *args, **kwargs)
    return wrapped


def profile_dict(p):
    return {'age': p.age, 'income': p.income, 'monthly_investment': p.monthly_investment,
            'goal': p.goal, 'horizon': p.horizon, 'horizon_months': getattr(p, 'horizon_months', 0) or 0,
            'risk_preference': p.risk_preference, 'preferences': p.preferences or []}


@app.get('/api/catalog')
def catalog(): return jsonify(categories=CATALOG, goals=GOAL_LABELS)


def _clean_name(value):
    name = ' '.join(str(value or '').split())
    return name if 2 <= len(name) <= 80 and all(c.isalpha() or c in " .'-" for c in name) else None


@app.post('/api/register')
def register():
    data = request.get_json(silent=True) or {}
    name = ' '.join(str(data.get('name', '')).split())
    email = str(data.get('email', '')).strip().lower()
    password = data.get('password', '')
    errors = {}
    if len(email) > 254 or not re.fullmatch(r'[a-z0-9._%+-]+@gmail\.com', email):
        errors['email'] = 'Please use a valid Gmail address ending in @gmail.com.'
    if _clean_name(name) is None:
        errors['name'] = 'Enter your name using letters only (2-80 characters).'
    if len(password) < 10: errors['password'] = 'Password must be at least 10 characters.'
    if errors: return jsonify(error='Please review the highlighted fields.', fields=errors), 400
    if User.query.filter_by(email=email).first(): return jsonify(error='An account with this email already exists.'), 409
    user = User(name=name, email=email, password_hash=generate_password_hash(password))
    db.session.add(user); db.session.commit(); session.clear(); session['user_id'] = user.id
    return jsonify(user={'email': user.email, 'name': user.name}), 201


@app.post('/api/login')
def login():
    data = request.get_json(silent=True) or {}
    user = User.query.filter_by(email=str(data.get('email', '')).strip().lower()).first()
    if not user or not check_password_hash(user.password_hash, str(data.get('password', ''))):
        return jsonify(error='Email or password was not recognized.'), 401
    session.clear(); session['user_id'] = user.id
    return jsonify(user={'email': user.email, 'name': user.name})


@app.post('/api/logout')
def logout(): session.clear(); return jsonify(ok=True)


@app.get('/api/me')
def me():
    user = db.session.get(User, session.get('user_id')) if session.get('user_id') else None
    if not user: return jsonify(user=None)
    return jsonify(user={'email': user.email, 'name': user.name}, profile=profile_dict(user.profile) if user.profile else None,
                   plans=[{'id': p.id, 'created_at': p.created_at.isoformat(), 'goal': p.snapshot.get('goal_label')} for p in user.plans])


@app.put('/api/profile')
@signed_in
def save_profile(user):
    data = request.get_json(silent=True) or {}
    errors = validate_profile(data)
    clean_name = _clean_name(data.get('name'))
    if clean_name is None: errors['name'] = 'Enter your full name using letters only.'
    if errors: return jsonify(error='Please review the highlighted fields.', fields=errors), 400
    data.setdefault('horizon_months', 0)
    p = user.profile or Profile(user_id=user.id)
    for field in ('age', 'income', 'monthly_investment', 'goal', 'horizon', 'horizon_months', 'risk_preference', 'preferences'):
        value = data[field]
        if field in ('age', 'horizon', 'horizon_months'): value = int(value)
        if field in ('income', 'monthly_investment'): value = float(value)
        setattr(p, field, value)
    user.name = clean_name
    db.session.add(p); db.session.commit()
    return jsonify(profile=profile_dict(p), user={'email': user.email, 'name': user.name})


@app.post('/api/plans')
@signed_in
def create_plan(user):
    p = user.profile
    if not p: return jsonify(error='Save your financial profile before generating a plan.'), 400
    if not _clean_name(user.name): return jsonify(error='Please add your name in My profile before generating a plan.', fields={'name': 'Your name is required.'}), 400
    result = recommend(profile_dict(p))
    snap = get_market_snapshot()
    funds = snap.get('mutual_funds') or []
    result['market'] = {
        'nifty_change_pct': snap['nifty']['change_pct'],
        'avg_mf_ret_3y': round(sum(m['ret_3y'] for m in funds) / len(funds), 1) if funds else None,
        'source': 'Simulated live feed — open the Market & Invest tab for live prices.',
    }
    result['profile'] = profile_dict(p)
    result['user_name'] = user.name
    plan = Plan(user_id=user.id, snapshot=result)
    db.session.add(plan); db.session.commit()
    return jsonify(id=plan.id, plan=result, created_at=plan.created_at.isoformat()), 201


@app.get('/api/plans/<int:plan_id>')
@signed_in
def get_plan(user, plan_id):
    plan = Plan.query.filter_by(id=plan_id, user_id=user.id).first_or_404()
    return jsonify(id=plan.id, plan=plan.snapshot, feedback=plan.feedback, created_at=plan.created_at.isoformat())


@app.post('/api/plans/<int:plan_id>/feedback')
@signed_in
def feedback(user, plan_id):
    plan = Plan.query.filter_by(id=plan_id, user_id=user.id).first_or_404()
    value = (request.get_json(silent=True) or {}).get('feedback')
    if value not in ('helpful', 'not_yet'): return jsonify(error='Choose a valid feedback option.'), 400
    plan.feedback = value; db.session.commit()
    return jsonify(ok=True)


def _user_ai_context(user):
    profile = profile_dict(user.profile) if user.profile else None
    latest_plan = user.plans[0].snapshot if user.plans else None
    snap = get_market_snapshot()
    portfolio = summarize_portfolio(user.orders)
    return profile, latest_plan, snap, portfolio


@app.get('/api/markets/snapshot')
@signed_in
def markets_snapshot(user):
    return jsonify(get_market_snapshot())


@app.get('/api/markets/portfolio')
@signed_in
def markets_portfolio(user):
    return jsonify(summarize_portfolio(user.orders))


@app.post('/api/markets/orders')
@signed_in
def create_market_order(user):
    data = request.get_json(silent=True) or {}
    asset_type = str(data.get('asset_type', '')).strip()
    symbol = str(data.get('symbol', '')).strip()
    side = str(data.get('side', 'BUY')).upper().strip()
    order_mode = str(data.get('order_mode', 'LUMP_SUM')).upper().strip()
    if side not in ('BUY', 'SELL'):
        return jsonify(error='Invalid order side.'), 400
    if order_mode not in ('LUMP_SUM', 'SIP'):
        order_mode = 'LUMP_SUM'
    instrument = find_instrument(asset_type, symbol)
    if not instrument:
        return jsonify(error='Selected instrument was not found.'), 404

    price = float(instrument['price'])
    amount_raw = data.get('amount')
    qty_raw = data.get('quantity')
    try:
        if amount_raw is not None and float(amount_raw) > 0:
            amount = float(amount_raw)
            quantity = amount / price
        elif qty_raw is not None and float(qty_raw) > 0:
            quantity = float(qty_raw)
            amount = quantity * price
        else:
            return jsonify(error='Enter a positive quantity or investment amount.'), 400
    except (TypeError, ValueError):
        return jsonify(error='Enter a valid numeric quantity or amount.'), 400

    if quantity <= 0 or amount <= 0 or amount > 100_000_000:
        return jsonify(error='Order value must be between ₹1 and ₹10,00,00,000.'), 400
    if asset_type == 'stock' and data.get('amount') is None and abs(quantity - round(quantity)) > 1e-6:
        return jsonify(error='Stock share quantity must be a whole number.'), 400

    if side == 'SELL':
        current = summarize_portfolio(user.orders)['holdings']
        held = next((h for h in current if h['asset_type'] == asset_type and h['symbol'] == symbol), None)
        if not held or held['quantity'] + 1e-6 < quantity:
            return jsonify(error='Insufficient holdings to sell that quantity.'), 400

    order = Order(
        user_id=user.id,
        asset_type=asset_type,
        symbol=instrument['symbol'],
        name=instrument['name'],
        side=side,
        order_mode=order_mode,
        quantity=round(quantity, 4),
        price=round(price, 2),
        total_amount=round(quantity * price, 2),
    )
    db.session.add(order)
    db.session.commit()
    portfolio = summarize_portfolio(user.orders)
    return jsonify(
        order={
            'id': order.id,
            'asset_type': order.asset_type,
            'symbol': order.symbol,
            'name': order.name,
            'side': order.side,
            'order_mode': order.order_mode,
            'quantity': order.quantity,
            'price': order.price,
            'total_amount': order.total_amount,
            'created_at': order.created_at.isoformat(),
        },
        portfolio=portfolio,
    ), 201


@app.get('/api/markets/recommendations')
@signed_in
def markets_recommendations(user):
    profile, latest_plan, snap, portfolio = _user_ai_context(user)
    return jsonify(build_ai_recommendations(profile, latest_plan, snap, portfolio))


@app.post('/api/markets/chat')
@signed_in
def markets_chat(user):
    data = request.get_json(silent=True) or {}
    message = str(data.get('message', '')).strip()
    if not message:
        return jsonify(error='Ask a question to chat with the AI agent.'), 400
    profile, latest_plan, snap, portfolio = _user_ai_context(user)
    return jsonify(answer_chat(message, profile, latest_plan, snap, portfolio))


@app.get('/')
def index(): return send_from_directory(app.static_folder, 'index.html')


@app.get('/<path:path>')
def static_files(path):
    return send_from_directory(app.static_folder, path)


if __name__ == '__main__': app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)), debug=os.environ.get('FLASK_DEBUG') == '1')
