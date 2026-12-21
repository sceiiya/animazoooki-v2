# AnimeZuki V2

A modern, Vercel-ready rewrite of the [sceiiya/animazoooki](https://github.com/sceiiya/animazoooki) anime merchandise e-commerce store, originally built with PHP, MySQL, and AWS S3/CloudFront.

**Live demo:** https://animazoooki-v2.vercel.app

## Key Features

- **Home page:** hero section, featured products, top series, categories, and anime news
- **Product catalog (`/products`):** search, category/series filtering, and sorting
- **Product detail (`/product/:id`):** image gallery, size/variation selection, add to cart, and buy now
- **Browse by category (`/categories`) and anime series (`/series`)**
- **Shopping cart:** slide-out drawer with quantity controls, persisted in `localStorage`
- **Demo checkout (`/checkout`):** order confirmation without real payments
- **Profile (`/profile`):** account info, purchases, vouchers, and settings with demo data
- **Articles (`/articles`, `/articles/:id`):** anime news section
- **Light/dark theme** toggle, persisted in `localStorage`
- **Responsive, mobile-first layout** with toast notifications and a back-to-top button

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router DOM v7
- React Context for cart and theme state, persisted in `localStorage`
- react-hot-toast, Lucide React icons
- oxlint for linting
- Deployed on Vercel (SPA rewrites via `vercel.json`)

## Local Development

Requires Node.js 18+ and pnpm.

```bash
git clone https://github.com/sceiiya/animazoooki-v2.git
cd animazoooki-v2
git checkout prime

pnpm install
pnpm dev
```

## Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `pnpm dev` | `vite` | Start the development server |
| `pnpm build` | `tsc -b && vite build` | Type-check and build to `dist/` |
| `pnpm preview` | `vite preview` | Preview the production build |
| `pnpm lint` | `oxlint` | Run the linter |

## Environment Variables

None required. All data is static demo data bundled with the app.

## Project Structure

```
src/
├── components/   # Header, Footer, CartDrawer, ProductCard, BackToTop
├── context/      # CartContext, ThemeContext
├── data/         # products, categories, series, articles
├── pages/        # Home, Products, ProductDetail, Categories, Series, Articles, Checkout, Profile
├── App.tsx       # Routes
└── main.tsx
```

## Credits

Original design and development by Jayfourth and Sceiiya.
