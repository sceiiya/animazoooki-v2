import { DEFAULT_DESCRIPTION } from '@/seo/site';

export const staticPageSeo = {
  home: {
    title: 'Premium Anime Merchandise',
    description: DEFAULT_DESCRIPTION,
    path: '/',
  },
  products: {
    title: 'Browse All Products',
    description:
      'Browse the full AnimeZuki catalog of anime merch. Filter by series or category, search titles, and sort by price, rating, or newest arrivals.',
    path: '/products',
  },
  categories: {
    title: 'Shop by Category',
    description:
      'Shop anime merchandise by category, including oversized tees, hoodies, figurines, nendoroids, keychains, stickers, mugs, and more.',
    path: '/categories',
  },
  series: {
    title: 'Top Series Merch',
    description:
      'Find official-style merch for top anime and VTuber series, including Hololive, Nijisanji, Tensura, Mushoku Tensei, Spy x Family, and Jujutsu Kaisen.',
    path: '/series',
  },
  articles: {
    title: 'Anime News and Reads',
    description:
      'Read the latest anime news, event coverage, and series updates from the AnimeZuki reads section.',
    path: '/articles',
  },
  checkout: {
    title: 'Checkout',
    description: 'Review your AnimeZuki cart, enter shipping details, and place a demo order.',
    path: '/checkout',
    noIndex: true,
  },
  profile: {
    title: 'My Profile',
    description: 'View your AnimeZuki account details, demo purchases, vouchers, and settings.',
    path: '/profile',
    noIndex: true,
  },
  about: {
    title: 'About Us',
    description:
      'Learn about AnimeZuki Merch Co., a demo storefront for premium anime merchandise from popular series and VTuber groups.',
    path: '/about',
  },
  shipping: {
    title: 'Shipping Info',
    description:
      'See AnimeZuki shipping details, including free shipping on orders over $100 and overseas fulfillment for anime merch orders.',
    path: '/shipping',
  },
  contact: {
    title: 'Customer Service',
    description:
      'Get help with AnimeZuki orders, shipping questions, and customer service for anime merchandise purchases.',
    path: '/contact',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'The page you requested could not be found on AnimeZuki. Return home or browse the merch catalog.',
    path: '/404',
    noIndex: true,
  },
} as const;
