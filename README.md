# Shar — Erbil & Kurdistan Multi-Vendor Marketplace

**Shar** is a trilingual (**English**, **Kurdish Sorani**, **Arabic** with full RTL support) multi-vendor local marketplace built for **Erbil & the Kurdistan Region, Iraq (IQD)** with Cash-on-Delivery checkout, a two-minute Seller Hub, a website-only Admin Console, and an interactive Android Mobile App Preview.

## Stack

- **Frontend**: React 19 + TypeScript + Tailwind CSS v4 (`src/`)
- **Backend**: Node.js + Express (`server.ts`) with Zod validation & rate limiting
- **Database**: PostgreSQL (Cloud SQL) via Drizzle ORM (`src/db/schema.ts`, `src/db/repository.ts`)
- **Authentication**: Firebase Auth (Google Sign-In + server-verified Bearer ID tokens) + Iraq/Kurdistan phone OTP verification
- **Media**: Client-side Canvas WebP/JPEG compression (`src/lib/imageCompressor.ts`) with size-capped `/api/uploads/image` storage

## Database Schema (`src/db/schema.ts`)

- `users` — Buyer, seller, and admin accounts with phone OTP verification and preferred language (`en | ar | ku`)
- `categories` — Trilingual marketplace taxonomy (`name_en`, `name_ar`, `name_ku`)
- `shops` — Storefronts with shareable `slug`, city, phone/WhatsApp, moderation `status` (`pending | approved | banned`), `commission_rate`, and cached rating stats
- `products` — Multi-photo product listings priced in `IQD` with stock counters
- `orders` & `order_items` — Transactional Cash-on-Delivery orders split cleanly per shop with immutable line snapshots
- `reviews` — Verified 1–5 star shop ratings and buyer comments
- `notifications` — In-app alerts for new seller orders (with 1-click buyer WhatsApp links) and buyer status updates

## Running Locally

1. Configure Cloud SQL (`SQL_HOST`, `SQL_DB_NAME`, `SQL_USER`, `SQL_PASSWORD`, `SQL_ADMIN_USER`, `SQL_ADMIN_PASSWORD`) and `firebase-applet-config.json`.
2. Push schema changes if modified:
   ```bash
   npx drizzle-kit push --config=src/db/drizzle.config.ts
   ```
3. Start the full-stack server on port `3000`:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Testing Key Flows

1. **Buyer Flow**: Browse the seeded Erbil shops and fresh arrivals, switch between **EN / کوردی / العربية** in the toolbar to verify RTL mirroring, search or filter by category/city, add items to your Bag, sign in, and place a Cash-on-Delivery order.
2. **Seller Flow**: Open **Seller Hub**, create a shop in under 2 minutes, upload compressed product photos, manage incoming COD orders (`Confirm → Out for Delivery → Delivered`), and tap **WhatsApp Buyer** to message the customer directly.
3. **Admin Flow**: Sign in with the administrator account (`malajhak@gmail.com`) and open **Admin** to approve or ban shops, set shop commission rates, manage trilingual categories, and inspect platform orders and users.
4. **Mobile Preview**: Toggle **Mobile App Preview** in the workspace toolbar to test the mobile-first Android bottom-tab interface against live database state.
