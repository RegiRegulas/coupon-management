## Coupon Management (Assignment Name: Coupon Management)

### Project Overview
- Simple HTTP service that lets you create coupons with rich eligibility rules.
- Provides an API to evaluate a user + cart payload and deterministically return the best applicable coupon (or none).
- Includes a redeem endpoint to enforce per-user usage limits plus seed data, including the required demo user.

### Tech Stack
- Node.js 18+, TypeScript, Express 5, Zod for validation.
- Jest + Supertest for API tests.

### How to Run
1. **Prerequisites**: Node.js 18+ and npm.
2. **Install**: `npm install`
3. **Development server**: `npm run dev` (restarts on file changes).
4. **Production build**: `npm run build`
5. **Start built server**: `npm start` (after `npm run build`)

The service listens on `PORT` (default `4000`). Key routes:
- `GET /health`
- `GET /api/coupons`
- `POST /api/coupons` – creates/overwrites coupons (unique code enforced)
- `POST /api/best-coupon` – payload `{ user, cart }`
- `POST /api/coupons/:code/redeem` – increments usage for `{ user, cart }`

### How to Run Tests
- `npm test`

### API Notes
- Coupon payload follows spec (FLAT/PERCENT, eligibility object, optional maxDiscountAmount).
- Best-coupon logic filters by validity window, usage limit, user & cart eligibility, then picks highest discount → earliest end date → lexicographically smallest code.
- Usage limit enforcement requires redeeming coupons via the provided endpoint after order completion.
- `POST /api/coupons` overwrites existing coupons with the same code; this is documented trade-off for simplicity.
- Seed data injects three coupons plus the demo shopper:
  - Email `hire-me@anshumat.org`, password `HireMe@2025!`, userId `demo-hire-me`. (Auth not implemented but user context is ready for integrations.)

### AI Usage Note
- This project was created with the help of OpenAI’s GPT-5.1 Codex inside Cursor.
- Key prompt: *“Coupon Management … Build a Simple Coupon System for an e-commerce use case…”*


