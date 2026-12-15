# AI Investment Planner

An educational planning app for organizing goals, reviewing a transparent risk profile, and exploring a sample diversified allocation. It does not guarantee returns or replace a qualified financial adviser.

## Technology choices

- React, JavaScript, CSS, Vite, and Chart.js
- Python with Flask and Flask-SQLAlchemy
- PostgreSQL for deployed use; SQLite is the zero-configuration local default
- Pandas for table-based allocation processing (NumPy is available for future data preparation)
- A documented rule-based risk baseline; the return outlook is an illustration from long-term category assumptions with context from the simulated live market feed — no trained ML model or real external market data is claimed

## Run locally

Requirements: Python 3.10+ and Node.js 18+.

1. Create and activate a Python virtual environment in the project root.
2. Install backend dependencies: `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and set a unique `SECRET_KEY` before using non-demo accounts. The backend loads `.env` at startup (via python-dotenv); variables already set in your shell or hosting dashboard take precedence. `.env` is gitignored — never commit real secrets.
4. Install frontend dependencies: `cd frontend` then `npm install`.
5. In one terminal, from the project root, run `python -m backend.app`.
6. In another terminal, run `cd frontend` then `npm run dev`, and open `http://localhost:5173`.

To serve the built frontend through Flask, run `npm run build` in `frontend`, then start Flask and open `http://localhost:5000`. The frontend proxy is only used by Vite. `DATABASE_URL` accepts a SQLAlchemy PostgreSQL URL such as `postgresql+psycopg://user:password@localhost:5432/investment_planner`; do not commit real credentials. SQLite creates `investment_planner.db` automatically.

## What the planner does

1. Accounts are created with Werkzeug's password hashing; registration requires a name (letters only) and a valid Gmail address (`@gmail.com`). Profile and plan endpoints require the signed session, and plan reads/feedback are scoped to the owning user.
2. The profile accepts age (18–100), annual income, monthly contribution, goal, horizon entered as separate years (0–70) and months (0–11) boxes, at least 1 year in total, stated risk preference, and optional category interests. Values are validated server-side.
3. A simple, explainable 0–100 score starts from stated tolerance (low 10, balanced 30, high 50), adds up to 25 points for longer horizons, adjusts age by a bounded amount, and adjusts based on the contribution-to-income ratio. Scores below 34 are conservative; 34–66 moderate; 67+ aggressive. Score factors are shown in the app. This is a heuristic, not a psychometric instrument or trained classifier.
4. Each risk class maps to a fixed sample allocation across stocks, mutual funds, bonds, gold, fixed deposits, and cash/savings. Chosen categories receive a small weight increase. For short (five years or less) education/home goals, the example moves weight toward deposits and cash and away from stocks and mutual funds. The result is normalized to exactly 100% and displayed alongside illustrative monthly amounts.
5. A return outlook is shown as an illustrative annual range: each category carries a long-term assumed return range (for example equities 10–13% p.a.), weighted by the suggested allocation, then projected over the horizon (years + months) for the monthly contribution. The plan also carries live context from the simulated market feed (NIFTY 50 change today and average mutual-fund 3-year return, see the Market & Invest tab). These figures are not forecasts or guarantees and there is no external API integration.

The planning calculation uses a Python list for the catalogue, dictionaries for the temporary profile/risk/allocation, and a Pandas DataFrame to calculate the normalized category weights. There is no normalization-based ML feature pipeline because this baseline does not train a model. A future trained model would need labeled, representative data, preprocessing/versioning, and held-out evaluation before use.

## Persistence and privacy

The schema is created at startup for local convenience. It contains users (unique email and password hash), one financial profile per user, and saved plan snapshots with feedback. Do not deploy with the example secret, debug mode, or SQLite on ephemeral storage. For production, use HTTPS, a strong secret, secure cookie settings, CSRF protection, database migrations, backups, rate limits, and a reviewed privacy policy. Amounts are entered and displayed in Indian Rupees (₹, en-IN formatting); the monthly investment accepts decimal values.

## Verification and limitations

No automated tests or model evaluation are included or claimed as run. There is no trained classification model and no return regression, so accuracy, precision, recall, F1, MAE, and RMSE are not applicable. The app is a working prototype and still needs automated unit, integration, workflow, security, accessibility/usability, and user acceptance testing before production use. Feedback is stored with the plan and users can update their profile and regenerate a plan.
