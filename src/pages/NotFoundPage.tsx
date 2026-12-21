import { Link, useLocation } from 'react-router-dom';
import PageMeta from '@/components/PageMeta';
import { useTheme } from '@/context/ThemeContext';
import { staticPageSeo } from '@/seo/pages';

export default function NotFoundPage() {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const seo = staticPageSeo.notFound;

  return (
    <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-brand-dark text-brand-cream' : 'bg-brand-cream text-brand-dark'}`}>
      <PageMeta
        title={seo.title}
        description={seo.description}
        path={pathname}
        noIndex={seo.noIndex}
      />
      <div className="text-center px-4">
        <h1 className="text-2xl font-bold mb-4">Page not found</h1>
        <p className="mb-4">The page you requested does not exist.</p>
        <Link to="/" className="text-brand-red hover:underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
