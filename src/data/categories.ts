import cat1 from '@/assets/images/categories/1.jpg';
import cat2 from '@/assets/images/categories/2.jpg';
import cat3 from '@/assets/images/categories/3.jpg';
import cat4 from '@/assets/images/categories/4.jpg';
import cat5 from '@/assets/images/categories/5.jpg';
import cat6 from '@/assets/images/categories/6.jpg';
import cat7 from '@/assets/images/categories/7.jpg';
import cat8 from '@/assets/images/categories/8.jpg';
import cat9 from '@/assets/images/categories/9.jpg';
import cat10 from '@/assets/images/categories/10.jpg';
import cat11 from '@/assets/images/categories/11.jpg';
import cat12 from '@/assets/images/categories/12.jpg';

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const categories: Category[] = [
  { id: "oversized-tshirt", name: "Oversized T-shirt", image: cat1 },
  { id: "dryfit-tshirt", name: "Dry-fit T-shirt", image: cat2 },
  { id: "hoodie-jacket", name: "Hoodie Jacket", image: cat3 },
  { id: "keychain", name: "Keychain", image: cat4 },
  { id: "button-pins", name: "Button Pins", image: cat5 },
  { id: "stickers", name: "Stickers", image: cat6 },
  { id: "scale-figurine", name: "1/7 Scale Figurine", image: cat7 },
  { id: "nendoroid", name: "Nendoroid", image: cat8 },
  { id: "mugs", name: "Mugs", image: cat9 },
  { id: "water-bottle", name: "Water Bottle", image: cat10 },
  { id: "tote-bag", name: "Tote Bag", image: cat11 },
  { id: "stationaries", name: "Stationaries", image: cat12 },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.id === slug);
};
