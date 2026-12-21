import { Link } from 'react-router-dom';
import { categories } from '@/data/categories';
import { useTheme } from '@/context/ThemeContext';
import PageMeta from '@/components/PageMeta';
import { staticPageSeo } from '@/seo/pages';

export default function CategoriesPage() {
  const { theme } = useTheme();
  const seo = staticPageSeo.categories;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta title={seo.title} description={seo.description} path={seo.path} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-lg text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">SHOP BY CATEGORY</h1>
          <p className="mt-1 text-brand-cream/80">are you missing something in your collection? check out here!</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 ${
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
                <span className="bg-brand-red text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
