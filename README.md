# Apple House By Aritha

A responsive storefront for brand new and certified used iPhones, from the iPhone 11 Pro to the iPhone 15 Pro Max. The homepage opens with a short intro and a 3D iPhone you can recolor. Online card and PayPal checkout are built, and both are switched off until you turn them on.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, copy the env file with:

```powershell
Copy-Item .env.example .env.local
```

Open [http://localhost:3000](http://localhost:3000).

Catalog photos are real-device JPEGs in `public/images`. Each finish has a front shot (`iphone-15-pro-natural-titanium.jpg`) and a back shot (`iphone-15-pro-natural-titanium-back.jpg`). Pro Max listings reuse the matching Pro photo under a Pro Max filename.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run generate:images` | Rebuild the unused SVG sketches (the shop uses the JPEGs) |

## The hero and the 360° view

The homepage spins a real iPhone 15 Pro photograph for the selected finish. The front shows the default lock-screen wallpaper, and the back shows the camera. The product page 360° view spins that phone's own front and back shots. Drag to turn it yourself.

Replace `public/images/iphone-15-pro-natural-titanium.jpg` and the matching `-back.jpg` (and the other finishes) to change what spins.

## Edit products

The catalog is `src/data/products.ts`. Add an object to the `seeds` array:

```ts
{ model: "iPhone 15 Pro", condition: "new", storage: "256GB", color: "Natural Titanium", price: 1099 }
```

`condition` is `"new"` or `"used"`. Used phones should include `batteryHealth`. Set `featured: true` to show a phone on the homepage.

If the color is new for that model, add one line to `src/data/looks.ts`:

```ts
{ model: "iPhone 15 Pro", color: "Natural Titanium", hex: "#8F8A81", year: 2023 },
```

Then add `public/images/{slug}.jpg` and `public/images/{slug}-back.jpg`, where the slug is the model and color in lowercase with hyphens. Replacing those files is how you swap a photo. Specs for each model live in `src/data/models.ts`.

Prices are plain numbers. Currency is set in one place:

```ts
// src/config/currency.ts
export const currencyConfig = { code: "LKR", locale: "en-LK" };
```

Change the code and locale together, then update the numbers in the catalog. PayPal uses the same currency code.

Shop name, WhatsApp number, email, shipping, and warranty length are in `src/config/site.ts`. The WhatsApp number can also be set with `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` (digits only, country code included).

## Enable PayPal

Payments start disabled in `src/config/payments.ts`.

1. Create a PayPal REST app in the [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/applications) and copy the **sandbox** Client ID.
2. Put it in `.env.local`:

   ```bash
   NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_sandbox_client_id
   ```

3. In `src/config/payments.ts` set:

   ```ts
   export const ENABLE_PAYPAL_PAYMENTS = true;
   ```

4. Restart `npm run dev`.

Checkout then renders PayPal Smart Buttons. Approving a payment creates an order for the cart total, captures it, clears the cart, and opens `/order-success`. Cancel and error paths show a toast. Use a sandbox buyer account to test. A live Client ID charges real money — only switch to it when you mean to.

## Enable card payments later

```ts
export const ENABLE_CARD_PAYMENTS = true;
```

That reveals `src/components/checkout/CardPaymentSlot.tsx`, which renders an empty `#stripe-card-slot`. Mount Stripe Elements there and create a PaymentIntent for the cart total from your own server route. The placeholder does not charge a card, and **Place Order stays disabled** until that Stripe handler exists. While both flags are `false`, checkout shows the Coming Soon state and this notice:

> Online payments are temporarily unavailable. Please check back soon or contact us on WhatsApp to place your order.

The button in that notice opens WhatsApp with the cart lines and total already filled in.

## Project map

```
src/app                routes (home, shop, product, cart, checkout, about, contact)
src/components/hero    intro, scroll story, marquee
src/components/phone    photo turntable used by the hero and the 360° view
src/components/shop    filters and product cards
src/components/checkout
src/config             currency, site, payment flags
src/data               models, finishes, products
src/store/cart.ts      Zustand cart, persisted in localStorage
public/images          front and back photos for every finish
public/models          drop iphone.glb here
```

Apple House By Aritha is an independent reseller and is not affiliated with Apple. iPhone and Apple are trademarks of Apple Inc.
