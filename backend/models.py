from datetime import datetime, timezone
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(254), unique=True, nullable=False, index=True)
    name = db.Column(db.String(80))
    password_hash = db.Column(db.String(256), nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
    profile = db.relationship('Profile', backref='user', uselist=False, cascade='all, delete-orphan')
    plans = db.relationship('Plan', backref='user', cascade='all, delete-orphan', order_by='Plan.created_at.desc()')
    orders = db.relationship('Order', backref='user', cascade='all, delete-orphan', order_by='Order.created_at.desc()')


class Profile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), unique=True, nullable=False)
    age = db.Column(db.Integer, nullable=False)
    income = db.Column(db.Float, nullable=False)
    monthly_investment = db.Column(db.Float, nullable=False)
    goal = db.Column(db.String(40), nullable=False)
    horizon = db.Column(db.Integer, nullable=False)
    horizon_months = db.Column(db.Integer, nullable=False, default=0, server_default='0')
    risk_preference = db.Column(db.String(20), nullable=False)
    preferences = db.Column(db.JSON, nullable=False, default=list)
    updated_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))


class Plan(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False, index=True)
    snapshot = db.Column(db.JSON, nullable=False)
    feedback = db.Column(db.String(20))
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)


class Order(db.Model):
    __tablename__ = 'market_order'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False, index=True)
    asset_type = db.Column(db.String(20), nullable=False)  # 'stock', 'gold', 'mutual_fund'
    symbol = db.Column(db.String(40), nullable=False)
    name = db.Column(db.String(120), nullable=False)
    side = db.Column(db.String(10), nullable=False, default='BUY')
    order_mode = db.Column(db.String(20), nullable=False, default='LUMP_SUM')
    quantity = db.Column(db.Float, nullable=False)
    price = db.Column(db.Float, nullable=False)
    total_amount = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=lambda: datetime.now(timezone.utc), nullable=False)
