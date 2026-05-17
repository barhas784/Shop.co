# SHOP.CO — Fashion E-Commerce Website

A full-stack e-commerce website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**, faithfully implementing the SHOP.CO design.

## 🚀 Features

- **Homepage** — Hero, brand strip, New Arrivals, Top Selling, Browse by Style, Reviews
- **Shop / Category Page** — Filters (category, price, color, size, style), sorting, pagination
- **Product Detail Page** — Image gallery, color/size selector, quantity picker, reviews, related products
- **Cart Page** — Quantity management, promo codes (SAVE20, FIRST10), order summary
- **Checkout** — 3-step form (contact → shipping → payment), order confirmation
- **Responsive** — Mobile-first, works on all screen sizes
- **Cart Persistence** — Cart saved to localStorage

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| State | React Context API |

## 📦 Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/shopco.git
cd shopco

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
http://localhost:3000
```

## 📁 Project Structure

```
shopco/
├── app/
│   ├── layout.tsx          # Root layout (Navbar + Footer)
│   ├── page.tsx            # Homepage
│   ├── shop/page.tsx       # Shop/Category page
│   ├── product/[id]/       # Product detail page
│   ├── cart/page.tsx       # Cart page
│   ├── checkout/page.tsx   # Checkout page
│   └── account/page.tsx    # Account page
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProductCard.tsx
│   └── StarRating.tsx
├── context/
│   └── CartContext.tsx     # Global cart state
├── data/
│   └── products.ts         # Product & review data
└── types/
    └── index.ts            # TypeScript types
```

## 🚀 Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

## 📸 Pages

- `/` — Homepage
- `/shop` — Shop & Category browsing
- `/product/[id]` — Product detail
- `/cart` — Shopping cart
- `/checkout` — Checkout flow
- `/account` — User account
