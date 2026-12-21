import { Link } from 'react-router-dom';
import { seriesList } from '@/data/series';
import { useTheme } from '@/context/ThemeContext';
import PageMeta from '@/components/PageMeta';
import { staticPageSeo } from '@/seo/pages';

export default function SeriesPage() {
  const { theme } = useTheme();
  const seo = staticPageSeo.series;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta title={seo.title} description={seo.description} path={seo.path} />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-lg text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">TOP SERIES MERCH</h1>
          <p className="mt-1 text-brand-cream/80">if you haven't watched these, you know what to do</p>
        </div>

        {/* Series Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {seriesList.map((series) => (
            <Link
              key={series.id}
              to={`/products?series=${encodeURIComponent(series.name)}`}
              className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition transform hover:-translate-y-1 ${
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
                <span className="bg-brand-red text-white px-4 py-1.5 rounded-full text-sm font-medium">
                  {series.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
