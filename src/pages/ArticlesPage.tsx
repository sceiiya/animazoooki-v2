import { Link, useParams } from 'react-router-dom';
import { articles, getArticleById } from '@/data/articles';
import { useTheme } from '@/context/ThemeContext';
import PageMeta from '@/components/PageMeta';
import { staticPageSeo } from '@/seo/pages';

export default function ArticlesPage() {
  const { theme } = useTheme();
  const { id } = useParams();
  const article = id ? getArticleById(id) : undefined;
  const seo = article
    ? {
        title: article.title,
        description: article.summary,
        path: `/articles/${article.id}`,
        type: 'article' as const,
        image: article.image,
      }
    : {
        title: staticPageSeo.articles.title,
        description: staticPageSeo.articles.description,
        path: staticPageSeo.articles.path,
        type: 'website' as const,
        image: undefined,
      };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta
        title={seo.title}
        description={seo.description}
        path={seo.path}
        type={seo.type}
        image={seo.image}
        noIndex={Boolean(id) && !article}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-lg text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">ANIME READS SECTION</h1>
          <p className="mt-1 text-brand-cream/80">recent news about your favourite anime</p>
        </div>

        {/* Articles List */}
        <div className="space-y-6">
          {articles.map((article, index) => (
            <Link
              key={article.id}
              to={`/articles/${article.id}`}
              className={`flex flex-col md:flex-row gap-6 p-4 rounded-lg transition hover:shadow-lg ${
                theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'
              } ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-48 h-48 flex-shrink-0">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className={`flex-1 ${index % 2 === 1 ? 'md:text-right' : ''}`}>
                <h2 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  {article.title}
                </h2>
                <div className={`flex flex-wrap gap-2 mb-3 ${index % 2 === 1 ? 'md:justify-end' : ''}`}>
                  <span className={`text-sm ${theme === 'dark' ? 'text-brand-cream/60' : 'text-brand-gray'}`}>
                    by {article.author}
                  </span>
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-brand-red text-white text-xs px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className={`line-clamp-3 ${theme === 'dark' ? 'text-brand-cream/80' : 'text-brand-dark/80'}`}>
                  {article.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
