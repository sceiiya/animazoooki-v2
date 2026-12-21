import { Link } from 'react-router-dom';
import { Search, ShoppingCart, User, Moon, Sun, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import { useState } from 'react';
import logoDark from '@/assets/images/logos/animazooki-b.png';
import logoLight from '@/assets/images/logos/animazooki-w.png';

export default function Header() {
  const { toggleCart, totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
    setSearchOpen(false);
  };

  return (
    <>
      {/* Promo Banner */}
      <div className="bg-brand-red text-white text-center py-1 text-sm overflow-hidden">
        <div className="animate-marquee whitespace-nowrap">
          🎉 FREE SHIPPING on orders over $100! | Use code ANIME10 for 10% off | New arrivals every week! 🎉
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 shadow-md ${theme === 'dark' ? 'bg-brand-dark' : 'bg-brand-cream'}`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img
                src={theme === 'dark' ? logoLight : logoDark}
                alt="AnimeZuki"
                className="h-10 md:h-12"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/products" className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                All Products
              </Link>
              <Link to="/categories" className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                Categories
              </Link>
              <Link to="/series" className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                Series
              </Link>
              <Link to="/articles" className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                News
              </Link>
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSearchOpen(true)}
                className={`p-2 rounded-full hover:bg-brand-red/10 transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                <Search size={20} />
              </button>
              
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full hover:bg-brand-red/10 transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              <button
                onClick={toggleCart}
                className={`p-2 rounded-full hover:bg-brand-red/10 transition relative ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-red text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <Link
                to="/profile"
                className={`p-2 rounded-full hover:bg-brand-red/10 transition hidden md:block ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                <User size={20} />
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`p-2 rounded-full hover:bg-brand-red/10 transition md:hidden ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className={`md:hidden mt-4 pb-4 border-t pt-4 ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}>
              <div className="flex flex-col space-y-3">
                <Link
                  to="/products"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
                >
                  All Products
                </Link>
                <Link
                  to="/categories"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
                >
                  Categories
                </Link>
                <Link
                  to="/series"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
                >
                  Series
                </Link>
                <Link
                  to="/articles"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
                >
                  News
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-medium hover:text-brand-red transition ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
                >
                  Profile
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-20">
          <div className={`w-full max-w-2xl mx-4 rounded-lg shadow-2xl ${theme === 'dark' ? 'bg-brand-dark' : 'bg-white'}`}>
            <form onSubmit={handleSearch} className="flex items-center p-4">
              <Search size={20} className={theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'} />
              <input
                type="text"
                placeholder="Search products, series, categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className={`flex-1 ml-3 bg-transparent outline-none text-lg ${theme === 'dark' ? 'text-brand-cream placeholder-brand-gray' : 'text-brand-dark placeholder-gray-400'}`}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className={`p-2 hover:bg-brand-red/10 rounded-full ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}
              >
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </>
  );
}
