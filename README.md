![AURA Footwear](apps/web/public/brand/aura_footware_banner.png)

<div align="center">

[![Node.js](https://img.shields.io/badge/Node.js-26%2B-43853D?logo=node.js&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Express](https://img.shields.io/badge/Express-5-222222?logo=express&logoColor=white)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-9A6748.svg)](LICENSE)

**Heritage craft. Kinetic performance.**

AURA Footwear is a full-stack demo storefront for contemporary hybrid footwear. The project pairs an editorial, responsive shopping experience with a typed REST API for catalog browsing, cart management, and simulated checkout.

</div>

---

## About the project

AURA Footwear explores the space between classic footwear silhouettes and modern performance construction. The visual system uses warm off-white, charcoal, cognac, and stone tones, supported by a serif editorial display face and a clean sans-serif interface.

This repository is a development-ready **e-commerce prototype**. The API and checkout are functional for local demonstrations, but payment processing, customer authentication, persistent database storage, inventory reservation, and production order fulfilment are intentionally not connected.

## Features

### Storefront
- Responsive editorial landing page and product catalog.
- Product search, category filtering, and product quick view.
- Product detail data served by the backend.
- Shopping cart with quantity controls, line totals, shipping calculation, and remove/clear actions.
- Checkout form with validation and simulated order confirmation.
- Accessible navigation, dialogs, labels, and reduced-motion support.
- AURA logo, monogram, banner, and SVG favicon.

### Backend API
- REST endpoints for health, products, categories, cart, checkout, and order lookup.
- Seeded product catalog with price, material, colour, stock, and image metadata.
- Zod request validation, Helmet security headers, configurable CORS, and JSON error responses.
- Per-cart in-memory state keyed by an `x-cart-id` header.
- Demo checkout creates an order and clears the cart; no real payment is requested or processed.

## Technology stack

| Area | Technology |
|---|---|
| Frontend | React 19, TypeScript 7, Vite 8 |
| Styling | CSS custom properties, responsive CSS, SVG icons |
| Backend | Node.js, Express 5 |
| Validation | Zod |
| Security middleware | Helmet, CORS |
| Development | npm workspaces, tsx, concurrently |
| Quality | TypeScript type-check, Node test runner, GitHub Actions |

## Repository structure

```text
AURA_Footwear/
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── data/                 # Seed product catalog
│   │   │   ├── routes/               # Catalog, cart, and checkout routes
│   │   │   ├── app.ts                # Express application and middleware
│   │   │   ├── app.test.ts           # API integration smoke tests
│   │   │   ├── server.ts             # HTTP server entry point
│   │   │   ├── store.ts              # In-memory cart and order store
│   │   │   └── types.ts              # API domain types
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── web/
│       ├── public/
│       │   ├── brand/                # AURA logo, mark, and banner
│       │   └── favicon.svg
│       ├── src/
│       │   ├── api/                  # Typed API client
│       │   ├── components/           # Header, cards, cart, and dialogs
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   ├── styles.css
│       │   └── types.ts
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── legacy/
│   └── aura_footwear.html            # Previous standalone HTML version
├── .github/workflows/ci.yml
├── .env.example
├── .nvmrc
├── package.json                     # npm workspace root
├── README.md
├── LICENSE
└── SS_Aura_Footwear                  # Original repository preview asset (preserved)
```

## Requirements

- Node.js **26 LTS** (Node.js 24 or newer is supported by the project engine range).
- npm 10 or newer.
- Git.

Check the installed versions:

```bash
node --version
npm --version
```

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/Ripanrz/AURA_Footwear.git
cd AURA_Footwear
```

> The full-stack implementation is developed on the `refactor/aura-editorial-landing` branch while the pull request is under review. To run that version before it is merged, check out the branch:
>
> ```bash
> git checkout refactor/aura-editorial-landing
> ```

### 2. Install dependencies

Run this once from the repository root. npm installs dependencies for both workspaces.

```bash
npm install
```

### 3. Configure the API

Copy the example environment file and adjust it only when needed:

```bash
# macOS / Linux
cp .env.example apps/api/.env

# Windows PowerShell
Copy-Item .env.example apps/api/.env
```

The defaults are:
- API port: `4000`
- Frontend origin: `http://localhost:5173`
- API base path: `/api`

The Vite development server proxies `/api` requests to the backend. No separate frontend API URL is required for local development.

### 4. Start frontend and backend together

From the repository root:

```bash
npm run dev
```

Open:
- Storefront: http://localhost:5173
- API health: http://localhost:4000/api/health

### 5. Or run them separately

Open two terminals at the repository root.

**Terminal 1 — backend API**

```bash
npm run dev:api
```

**Terminal 2 — frontend**

```bash
npm run dev:web
```

### 6. Build and quality checks

```bash
npm run typecheck
npm test
npm run build
```

Production API output is generated in `apps/api/dist`; the frontend build is generated in `apps/web/dist`.

To run the compiled API after building:

```bash
npm run start:api
```

For a production frontend preview, use Vite's preview command:

```bash
npm run preview --workspace @aura/web
```

## REST API reference

All endpoints are prefixed with `/api`. Cart endpoints accept an optional `x-cart-id` header; the frontend creates and stores a browser-specific cart ID.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health status |
| GET | `/products` | Product list; supports `search`, `category`, `sort`, `page`, and `limit` |
| GET | `/products/:slug` | Product detail |
| GET | `/categories` | Available categories |
| GET | `/cart` | Current cart |
| POST | `/cart/items` | Add item: `{ "productId": "aura-001", "quantity": 1 }` |
| PATCH | `/cart/items/:productId` | Set quantity: `{ "quantity": 2 }` |
| DELETE | `/cart/items/:productId` | Remove an item |
| DELETE | `/cart` | Clear the current cart |
| POST | `/checkout` | Create a simulated order |
| GET | `/checkout/:orderId` | Retrieve an order |

Example checkout payload:

```json
{
  "customer": {
    "name": "AURA Customer",
    "email": "customer@example.com",
    "phone": "+628123456789",
    "address": "Jl. Contoh Nomor 10",
    "city": "Bandung",
    "postalCode": "40123"
  },
  "paymentMethod": "bank_transfer"
}
```

Supported demo payment methods are `bank_transfer`, `card`, and `cash_on_delivery`. Selecting one only records the chosen method in the demo order; it does **not** contact a payment gateway or charge a card.

## Demo data and production notes

- Product prices are Indonesian Rupiah (IDR).
- Product images are currently loaded from Unsplash URLs; replace them with licensed brand photography before a commercial launch.
- Product, cart, and order data are seeded/in-memory. Restarting the API resets demo carts and orders.
- There is no login, real customer account, persistent database, payment gateway, shipping integration, or transactional stock reservation yet.
- Before production, add a database (for example PostgreSQL), authentication and authorization, durable sessions, rate limiting, audit logging, payment-provider integration, input/output monitoring, and deployment secrets management.

## Brand assets

- Horizontal logo: [aura-logo.svg](apps/web/public/brand/aura-logo.svg)
- Monogram: [aura-mark.svg](apps/web/public/brand/aura-mark.svg)
- README banner: [aura-banner.svg](apps/web/public/brand/aura-banner.svg)
- Favicon: [favicon.svg](apps/web/public/favicon.svg)

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE).
