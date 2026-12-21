# AnimeZuki V2

**AnimeZuki V2** is a modern, Vercel-ready port of the original [sceiiya/animazoooki](https://github.com/sceiiya/animazoooki) anime merch e-commerce website.

The original was built with PHP + MySQL + AWS S3/CloudFront. This version is a complete rewrite using modern web technologies, deployable to Vercel with zero configuration.

## Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router DOM v7
- **State Management:** React Context + localStorage persistence
- **Notifications:** react-hot-toast
- **Icons:** Lucide React
- **Deployment:** Vercel (zero-config)

## Features

All original features have been preserved and modernized:

- **Home Page** - Hero carousel, featured products, top series, categories, and anime news
- **Product Catalog** - Browse all products with search, category/series filtering, and sorting
- **Product Detail** - Image gallery, size/variation selection, add to cart, buy now
- **Categories** - Browse by product category (T-shirts, Hoodies, Figures, etc.)
- **Series** - Browse by anime series (Hololive, Nijisanji, Mushoku Tensei, etc.)
- **Shopping Cart** - Slide-out drawer with quantity controls and localStorage persistence
- **Checkout** - Demo checkout flow with order confirmation
- **Profile** - Account info, purchases, vouchers, settings (demo data)
- **Articles/News** - Anime news section
- **Light/Dark Theme** - Toggle with localStorage persistence
- **Responsive Design** - Mobile-first, works on all devices

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/sceiiya/animazuki-v2.git
cd animazuki-v2

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Build for Production

```bash
pnpm build
```

The build output will be in the `dist/` folder.

### Preview Production Build

```bash
pnpm preview
```

## Deploy to Vercel

This project is configured for zero-config Vercel deployment:

1. Push to GitHub
2. Import the repository in [Vercel Dashboard](https://vercel.com/new)
3. Deploy!

Or use the Vercel CLI:

```bash
npx vercel
```

## Project Structure

```
animazuki-v2/
├── src/
│   ├── assets/images/     # Product, series, category images
│   ├── components/        # Reusable UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── ProductCard.tsx
│   │   └── BackToTop.tsx
│   ├── context/           # React Context providers
│   │   ├── CartContext.tsx
│   │   └── ThemeContext.tsx
│   ├── data/              # Demo product/category/series data
│   │   ├── products.ts
│   │   ├── categories.ts
│   │   ├── series.ts
│   │   └── articles.ts
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── ProductsPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── CategoriesPage.tsx
│   │   ├── SeriesPage.tsx
│   │   ├── ArticlesPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   └── ProfilePage.tsx
│   ├── App.tsx            # Main app with routing
│   ├── main.tsx           # Entry point
│   └── index.css          # Tailwind CSS styles
├── vercel.json            # Vercel SPA routing config
├── vite.config.ts         # Vite configuration
└── package.json
```

## Original Repository

This is a Vercel-ready modernization of:
- **Repository:** [sceiiya/animazoooki](https://github.com/sceiiya/animazoooki)
- **Branch:** `prime`
- **Original Stack:** PHP + HTML/CSS/JS/jQuery + AWS S3

## Credits

- Original design and development by **Jayfourth** and **Sceiiya**
- Product images and branding from the original animazoooki project
- Modernized port for Vercel deployment

## License

MIT License - See original repository for details.
