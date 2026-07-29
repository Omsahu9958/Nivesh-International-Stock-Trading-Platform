# Nivesh — International Stock Trading Platform

**Created by Om Sahu**

Nivesh is a Zerodha-inspired trading web app for **international markets**, built as a
learning project. It uses the [Marketstack](https://marketstack.com/) API for live stock
data (falling back to generated dummy data automatically if no API key is configured).

## Stack

| Layer     | Technology |
|-----------|------------|
| Frontend  | React, React Router, React-Bootstrap, Bootstrap 5, Font Awesome, Chart.js |
| Backend   | Node.js, Express.js (MVC pattern), REST API |
| Database  | MongoDB + Mongoose |
| Auth      | JWT (JSON Web Tokens) + bcrypt password hashing |
| Market data | Marketstack API, with a dummy-data fallback service |

## Project structure

```
nivesh/
├── backend/
│   ├── config/db.js              # MongoDB connection
│   ├── models/                   # Mongoose schemas (User, Fund, Watchlist, Holding, Position, Order)
│   ├── controllers/              # Business logic (Model + Controller of MVC)
│   ├── routes/                   # Express routers -> REST endpoints
│   ├── middleware/                # JWT auth guard + centralized error handling
│   ├── services/marketstackService.js  # All Marketstack API calls + fallback logic
│   ├── utils/                    # generateToken, dummyStocks, seed script
│   └── server.js                 # App entry point
└── frontend/
    └── src/
        ├── api/axios.js          # Shared axios instance (auto-attaches JWT)
        ├── context/               # AuthContext (login state), GeneralContext (order modal)
        └── components/
            ├── landing/           # Public marketing pages
            ├── auth/               # Login / Signup
            └── dashboard/          # Protected trading dashboard (View of MVC)
```

## Color palette

The whole UI is themed off five CSS variables defined in `frontend/src/index.css`:

| Variable | Hex | Usage |
|---|---|---|
| `--nv-cream` | `#edede9` | App background |
| `--nv-tan` | `#d6ccc2` | Borders / secondary surfaces |
| `--nv-ivory` | `#f5ebe0` | Cards, navbar |
| `--nv-beige` | `#e3d5ca` | Hover states |
| `--nv-brown` | `#d5bdaf` | Primary buttons / accents |

## Getting started

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URL and (optionally) MARKETSTACK_API_KEY
npm run dev          # starts on http://localhost:3002

# optional: seed a demo account (demo@nivesh.app / demo1234)
npm run seed
```

If you don't set `MARKETSTACK_API_KEY`, or set `USE_DUMMY_DATA_FALLBACK=true`, the app
automatically serves realistic generated quotes for a fixed list of well-known tickers
(AAPL, MSFT, GOOGL, AMZN, TSLA, META, NVDA, NFLX, JPM, V, DIS, BA) — so everything works
out of the box with **zero external API key**.

### 2. Frontend

```bash
cd frontend
npm install
npm start             # starts on http://localhost:3000
```

By default the frontend calls the API at `http://localhost:3002/api`. Override with an
`.env` file containing `REACT_APP_API_URL=...` if needed.

## REST API reference

All protected routes require `Authorization: Bearer <token>`.

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create account, returns JWT |
| POST | `/api/auth/login` | Public | Log in, returns JWT |
| GET  | `/api/auth/profile` | Private | Current user's profile |
| GET  | `/api/market/quotes?symbols=AAPL,MSFT` | Public | Batch quotes |
| GET  | `/api/market/quote/:symbol` | Public | Single quote |
| GET  | `/api/market/search?query=apple` | Public | Ticker search |
| GET  | `/api/market/history/:symbol?days=30` | Public | Historical daily closes |
| GET  | `/api/watchlist` | Private | User's watchlist + live quotes |
| POST | `/api/watchlist` | Private | Add a symbol `{ symbol, exchange }` |
| DELETE | `/api/watchlist/:id` | Private | Remove a watchlist entry |
| GET  | `/api/portfolio/holdings` | Private | Holdings with live P&L |
| GET  | `/api/portfolio/positions` | Private | Intraday positions with live P&L |
| GET  | `/api/orders` | Private | Order history |
| POST | `/api/orders` | Private | Place a BUY/SELL order |
| DELETE | `/api/orders/:id` | Private | Cancel a pending order |
| GET  | `/api/funds` | Private | Virtual balance |
| POST | `/api/funds/add` | Private | Add virtual funds `{ amount }` |

## How trading works (simulated)

There's no real matching engine — orders execute immediately at the price you submit
(prefilled from the live/dummy quote, editable like a limit order). Placing a **BUY**
order deducts from `Fund.availableBalance` and creates/updates a `Holding` (product =
DELIVERY) or `Position` (product = INTRADAY). A **SELL** reduces or removes that
holding/position and credits the funds back. Every order is also logged permanently in
the `Order` collection for the Orders history tab.

## Security notes

- Passwords are hashed with bcrypt before being saved (`User` model `pre("save")` hook) —
  the plaintext password is never stored.
- `password` has `select: false` in the schema, so it's excluded from queries unless
  explicitly requested (used only in the login controller).
- All private routes are protected by `middleware/authMiddleware.js`, which verifies the
  JWT and attaches `req.user`.
- Every data-modifying query is scoped to `req.user._id`, so one user can never read or
  modify another user's watchlist, holdings, positions, or orders.

## Deploying to Vercel

Deploy the frontend and backend as **two separate Vercel projects** (pointing to the
same repo, different Root Directory).

### Backend project
1. New Project → import the repo → set **Root Directory** to `backend`.
2. Framework Preset: "Other". Vercel will pick up `vercel.json` automatically, which
   routes all requests to `server.js` (exported as a serverless function).
3. Add environment variables in Project Settings → Environment Variables:
   - `MONGO_URL` — your Atlas connection string
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN` (e.g. `7d`)
   - `MARKETSTACK_API_KEY` (optional — omit to use dummy data)
   - `FRONTEND_URL` — your frontend's Vercel URL, once you have it (e.g.
     `https://nivesh-frontend.vercel.app`), to lock down CORS
4. Deploy. Your API will be live at `https://<your-backend-project>.vercel.app/api/...`

### Frontend project
1. New Project → import the same repo → set **Root Directory** to `frontend`.
2. Framework Preset: "Create React App" (auto-detected).
3. Add environment variable: `REACT_APP_API_URL = https://<your-backend-project>.vercel.app/api`
4. Deploy.

**Note on MongoDB Atlas + Vercel**: in Atlas → Network Access, allow `0.0.0.0/0`
(Vercel's serverless functions don't have fixed IPs), and make sure your Atlas cluster
isn't set to pause on inactivity, or cold starts will fail to connect.
