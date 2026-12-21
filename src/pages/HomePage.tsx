import { Link, useLocation } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import PageMeta from '@/components/PageMeta';
import { getFeaturedProducts, getNewArrivals } from '@/data/products';
import { categories } from '@/data/categories';
import { seriesList } from '@/data/series';
import { articles } from '@/data/articles';
import { useTheme } from '@/context/ThemeContext';
import { staticPageSeo } from '@/seo/pages';
import tensuraCover from '@/assets/images/tensura-cover.png';

const homeSeoByPath = {
  '/': staticPageSeo.home,
  '/about': staticPageSeo.about,
  '/shipping': staticPageSeo.shipping,
  '/contact': staticPageSeo.contact,
} as const;

const heroSlides = [
  {
    image: tensuraCover,
    title: "Tensura Collection",
    subtitle: "That Time I Got Reincarnated as a Slime merchandise now available!"
  },
  {
    image: "https://staticg.sportskeeda.com/editor/2023/02/871d9-16757938399220-1920.jpg",
    title: "Mushoku Tensei",
    subtitle: "Jobless Reincarnation premium merch collection"
  },
  {
    image: "https://cdn.shopify.com/s/files/1/0577/1254/1891/files/y7DTwXkaDymgZyEA7Nkf.jpg?v=1664945493",
    title: "Nijisanji EN",
    subtitle: "Support your favorite VTubers with exclusive merch"
  }
];

export default function HomePage() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const seo = homeSeoByPath[pathname as keyof typeof homeSeoByPath] ?? staticPageSeo.home;
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredProducts = getFeaturedProducts();
  const newArrivals = getNewArrivals();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className={theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}>
      <PageMeta title={seo.title} description={seo.description} path={seo.path} />
      <h1 className="sr-only">{seo.title}</h1>
      {/* Hero Carousel */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end pb-12 px-6">
              <div className="max-w-7xl mx-auto w-full text-white">
                <h2 className="text-3xl md:text-5xl font-bold text-shadow">{slide.title}</h2>
                <p className="text-lg md:text-xl mt-2 text-shadow">{slide.subtitle}</p>
              </div>
            </div>
          </div>
        ))}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition"
        >
          <ChevronRight size={24} />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Featured Products */}
        <section className="mb-12">
          <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-t-lg text-center">
            <h2 className="text-2xl md:text-3xl font-bold">PRODUCTS YOU MAY LIKE</h2>
            <p className="mt-1 text-brand-cream/80">life is full of problems, just watch anime</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-b-4 border-brand-red rounded-full mb-12" />

        {/* New Arrivals */}
        <section className="mb-12">
          <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-t-lg text-center">
            <h2 className="text-2xl md:text-3xl font-bold">NEW ARRIVALS</h2>
            <p className="mt-1 text-brand-cream/80">beware of truck-kun, you might get isekaid</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Divider */}
        <div className="border-b-4 border-brand-red rounded-full mb-12" />

        {/* Top Series */}
        <section className="mb-12">
          <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-t-lg text-center">
            <h2 className="text-2xl md:text-3xl font-bold">TOP SERIES MERCH</h2>
            <p className="mt-1 text-brand-cream/80">if you haven't watched these, you know what to do</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
            {seriesList.slice(0, 6).map((series) => (
              <Link
                key={series.id}
                to={`/products?series=${encodeURIComponent(series.name)}`}
                className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition ${
                  theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'
                }`}
              >
                <div className="p-4 flex justify-center">
                  <img
                    src={series.image}
                    alt={series.name}
                    className="w-full aspect-square object-cover rounded-full group-hover:scale-105 transition"
                  />
                </div>
                <div className="pb-4 text-center">
                  <span className="bg-brand-red text-white px-3 py-1 rounded-full text-sm">
                    {series.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/series"
              className="inline-block bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-brand-red-dark transition"
            >
              View All Series
            </Link>
          </div>
        </section>

        {/* Divider */}
        <div className="border-b-4 border-brand-red rounded-full mb-12" />

        {/* Shop by Category */}
        <section className="mb-12">
          <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-t-lg text-center">
            <h2 className="text-2xl md:text-3xl font-bold">SHOP BY CATEGORY</h2>
            <p className="mt-1 text-brand-cream/80">are you missing something in your collection?</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition ${
                  theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'
                }`}
              >
                <div className="p-4 flex justify-center">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full aspect-square object-cover rounded-full group-hover:scale-105 transition"
                  />
                </div>
                <div className="pb-4 text-center">
                  <span className="bg-brand-red text-white px-3 py-1 rounded-full text-sm">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link
              to="/categories"
              className="inline-block bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-brand-red-dark transition"
            >
              View All Categories
            </Link>
          </div>
        </section>

        {/* Divider */}
        <div className="border-b-4 border-brand-red rounded-full mb-12" />

        {/* Anime News */}
        <section className="mb-12">
          <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-t-lg text-center">
            <h2 className="text-2xl md:text-3xl font-bold">ANIME UPDATES</h2>
            <p className="mt-1 text-brand-cream/80">don't forget to watch 20 episodes per day!</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/articles/${article.id}`}
                className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition ${
                  theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'
                }`}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <div className="p-4">
                  <h3 className={`font-bold line-clamp-2 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                    {article.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-brand-red text-white text-xs px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
