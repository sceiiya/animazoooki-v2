export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  series: string;
  description: string;
  images: string[];
  sizes: string[];
  variations: string[];
  rating: number;
  reviews: number;
  sold: number;
  stock: number;
  manufacturer: string;
  designer: string;
}

import product1 from '@/assets/images/products/1.jpg';
import product2 from '@/assets/images/products/2.jpg';
import product3 from '@/assets/images/products/3.jpg';
import product4 from '@/assets/images/products/4.jpg';
import product5 from '@/assets/images/products/5.jpg';
import product6 from '@/assets/images/products/6.jpg';
import product7 from '@/assets/images/products/7.jpg';
import product8 from '@/assets/images/products/8.jpg';
import product9 from '@/assets/images/products/9.jpg';
import product10 from '@/assets/images/products/10.jpg';
import product11 from '@/assets/images/products/11.jpg';
import product12 from '@/assets/images/products/12.jpg';
import pekora1 from '@/assets/images/products/pekora/1.jpg';
import pekora2 from '@/assets/images/products/pekora/2.jpg';
import pekora3 from '@/assets/images/products/pekora/3.jpg';
import pekora4 from '@/assets/images/products/pekora/4.jpg';

export const products: Product[] = [
  {
    id: 1,
    name: "Usada Pekora HOLOLIVE JP Inspired T-shirt",
    price: 69,
    category: "Oversized T-shirt",
    series: "Hololive",
    description: "Premium quality oversized t-shirt featuring Usada Pekora from Hololive JP. Made with 100% cotton for maximum comfort. Perfect for any VTuber fan who wants to show their support for the chaotic rabbit idol. Features high-quality print that won't fade after multiple washes.",
    images: [pekora1, pekora2, pekora3, pekora4],
    sizes: ["S", "M", "L", "XL", "XXL"],
    variations: ["White", "Black", "Navy"],
    rating: 5,
    reviews: 128,
    sold: 342,
    stock: 45,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Studio Pekora"
  },
  {
    id: 2,
    name: "Rimuru Tempest Tensura Hoodie Jacket",
    price: 89,
    category: "Hoodie Jacket",
    series: "Tensura",
    description: "Stay cozy with this premium Rimuru Tempest hoodie. Features embroidered slime design and comfortable fleece lining. Perfect for cool anime nights.",
    images: [product1, product2, product3, product4],
    sizes: ["S", "M", "L", "XL"],
    variations: ["Blue", "Black"],
    rating: 5,
    reviews: 89,
    sold: 234,
    stock: 32,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Tensura Studio"
  },
  {
    id: 3,
    name: "Nijisanji EN Ethyria Collection Dry-fit T-shirt",
    price: 59,
    category: "Dry-fit T-shirt",
    series: "Nijisanji",
    description: "Celebrate Nijisanji EN's Ethyria wave with this breathable dry-fit t-shirt. Perfect for active fans who love Enna, Nina, Reimu, and Millie.",
    images: [product2, product1, product4, product3],
    sizes: ["S", "M", "L", "XL", "XXL"],
    variations: ["Black", "White", "Purple"],
    rating: 4,
    reviews: 67,
    sold: 189,
    stock: 78,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "ANYCOLOR Inc."
  },
  {
    id: 4,
    name: "Mushoku Tensei Rudeus Premium Figure 1/7 Scale",
    price: 199,
    category: "1/7 Scale Figurine",
    series: "Mushoku Tensei",
    description: "Highly detailed 1/7 scale figure of Rudeus Greyrat. Sculpted with intricate details and premium paint finish. A must-have for any Mushoku Tensei collector.",
    images: [product3, product4, product1, product2],
    sizes: ["One Size"],
    variations: ["Standard Edition"],
    rating: 5,
    reviews: 45,
    sold: 89,
    stock: 15,
    manufacturer: "Good Smile Company",
    designer: "Shirotani"
  },
  {
    id: 5,
    name: "Overlord Ainz Ooal Gown Keychain Set",
    price: 25,
    category: "Keychain",
    series: "Overlord",
    description: "Set of 3 premium metal keychains featuring Ainz Ooal Gown and the Guardians. Perfect accessory for any Overlord fan.",
    images: [product4, product5, product6, product1],
    sizes: ["One Size"],
    variations: ["Gold", "Silver", "Bronze"],
    rating: 4,
    reviews: 156,
    sold: 423,
    stock: 200,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Nazarick Studio"
  },
  {
    id: 6,
    name: "Spy x Family Anya Forger Nendoroid",
    price: 65,
    category: "Nendoroid",
    series: "Spy x Family",
    description: "Adorable Nendoroid of Anya Forger with multiple face plates and accessories. Includes her iconic 'Waku Waku' expression!",
    images: [product5, product6, product7, product8],
    sizes: ["One Size"],
    variations: ["Standard"],
    rating: 5,
    reviews: 234,
    sold: 567,
    stock: 42,
    manufacturer: "Good Smile Company",
    designer: "Tatsuya Endo"
  },
  {
    id: 7,
    name: "Jujutsu Kaisen Gojo Satoru Sticker Pack",
    price: 15,
    category: "Stickers",
    series: "Jujutsu Kaisen",
    description: "Pack of 20 waterproof vinyl stickers featuring Gojo Satoru in various poses. Perfect for laptops, bottles, and notebooks.",
    images: [product6, product7, product8, product9],
    sizes: ["One Size"],
    variations: ["Full Pack"],
    rating: 5,
    reviews: 312,
    sold: 892,
    stock: 500,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "JJK Studio"
  },
  {
    id: 8,
    name: "No Game No Life Shiro Button Pin Set",
    price: 12,
    category: "Button Pins",
    series: "No Game No Life",
    description: "Set of 5 colorful button pins featuring Shiro from No Game No Life. Add some gaming spirit to your collection!",
    images: [product7, product8, product9, product10],
    sizes: ["One Size"],
    variations: ["Full Set"],
    rating: 4,
    reviews: 89,
    sold: 234,
    stock: 150,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "NGNL Studio"
  },
  {
    id: 9,
    name: "Eminence in Shadow Cid Premium Mug",
    price: 22,
    category: "Mugs",
    series: "Eminence in Shadow",
    description: "High-quality ceramic mug featuring Shadow from The Eminence in Shadow. Heat-resistant and dishwasher safe.",
    images: [product8, product9, product10, product11],
    sizes: ["350ml"],
    variations: ["Black", "White"],
    rating: 4,
    reviews: 67,
    sold: 178,
    stock: 85,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Shadow Garden"
  },
  {
    id: 10,
    name: "Date A Live Tohka Yatogami Water Bottle",
    price: 28,
    category: "Water Bottle",
    series: "Date A Live",
    description: "Stainless steel water bottle featuring Tohka Yatogami. Keeps drinks cold for 24 hours or hot for 12 hours.",
    images: [product9, product10, product11, product12],
    sizes: ["500ml"],
    variations: ["Purple", "Silver"],
    rating: 5,
    reviews: 45,
    sold: 123,
    stock: 60,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "DAL Studio"
  },
  {
    id: 11,
    name: "Steins;Gate Lab Member Tote Bag",
    price: 35,
    category: "Tote Bag",
    series: "Steins;Gate",
    description: "Durable canvas tote bag with Future Gadget Laboratory design. Perfect for carrying your manga, light novels, or daily essentials.",
    images: [product10, product11, product12, product1],
    sizes: ["One Size"],
    variations: ["Black", "Natural"],
    rating: 5,
    reviews: 78,
    sold: 201,
    stock: 90,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "FGL Studio"
  },
  {
    id: 12,
    name: "Made in Abyss Nanachi Premium Figure",
    price: 149,
    category: "1/7 Scale Figurine",
    series: "Made in Abyss",
    description: "Beautifully crafted 1/7 scale figure of Nanachi. Captures the fluffy charm of everyone's favorite hollow.",
    images: [product11, product12, product1, product2],
    sizes: ["One Size"],
    variations: ["Standard"],
    rating: 5,
    reviews: 34,
    sold: 67,
    stock: 12,
    manufacturer: "FuRyu",
    designer: "Akihito Tsukushi"
  },
  {
    id: 13,
    name: "Darling in the Franxx Zero Two Oversized Tee",
    price: 65,
    category: "Oversized T-shirt",
    series: "Darling in the Franxx",
    description: "Stylish oversized t-shirt featuring Zero Two. Made with premium cotton blend for ultimate comfort.",
    images: [product12, product1, product2, product3],
    sizes: ["S", "M", "L", "XL"],
    variations: ["Pink", "Black", "White"],
    rating: 5,
    reviews: 198,
    sold: 456,
    stock: 78,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Studio Trigger"
  },
  {
    id: 14,
    name: "VShojo Ironmouse Stationery Set",
    price: 32,
    category: "Stationaries",
    series: "VShojo",
    description: "Complete stationery set featuring Ironmouse designs. Includes notebook, pens, and stickers.",
    images: [product1, product3, product5, product7],
    sizes: ["One Size"],
    variations: ["Full Set"],
    rating: 4,
    reviews: 56,
    sold: 134,
    stock: 65,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "VShojo"
  },
  {
    id: 15,
    name: "Reincarnated as a Sword Fran Hoodie",
    price: 85,
    category: "Hoodie Jacket",
    series: "Reincarnated as a Sword",
    description: "Cozy hoodie featuring Fran and Teacher. Premium quality with embroidered details.",
    images: [product2, product4, product6, product8],
    sizes: ["S", "M", "L", "XL"],
    variations: ["Black", "Gray"],
    rating: 4,
    reviews: 43,
    sold: 98,
    stock: 40,
    manufacturer: "AnimeZuki Merch Co.",
    designer: "Sword Studio"
  },
  {
    id: 16,
    name: "Hololive Minato Aqua Scale Figure",
    price: 189,
    category: "1/7 Scale Figurine",
    series: "Hololive",
    description: "Stunning 1/7 scale figure of Minato Aqua in her iconic maid outfit. Premium paint finish and detailed sculpting.",
    images: [product3, product5, product7, product9],
    sizes: ["One Size"],
    variations: ["Aqua Dream Ver."],
    rating: 5,
    reviews: 78,
    sold: 145,
    stock: 18,
    manufacturer: "FuRyu",
    designer: "Cover Corp"
  }
];

export const getProductById = (id: number): Product | undefined => {
  return products.find(p => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(p => p.category === category);
};

export const getProductsBySeries = (series: string): Product[] => {
  return products.filter(p => p.series === series);
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.series.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
};

export const getFeaturedProducts = (): Product[] => {
  return products.slice(0, 6);
};

export const getNewArrivals = (): Product[] => {
  return products.slice(6, 12);
};
