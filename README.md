# Vehicle Quote App

Next.js 13+ (App Router) app with TypeScript and Tailwind CSS. Get a mock insurance quote for Auto or RV and choose a payment plan.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

- **POST /api/quote/calculate** — Body: `{ vehicleType: 'auto' | 'rv', year: number, value: number }`. Returns premium and breakdown.
- **GET /api/quote/plans** — Returns payment plans (Monthly, Quarterly, Annually) with multipliers.

## Tech

- Next.js 14 (App Router), TypeScript, Tailwind CSS
- No external state libraries; React hooks only.
