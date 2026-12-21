import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import PageMeta from '@/components/PageMeta';
import { products, searchProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { seriesList } from '@/data/series';
import { useTheme } from '@/context/ThemeContext';
import { staticPageSeo } from '@/seo/pages';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

export default function ProductsPage() {
  const { theme } = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedSeries, setSelectedSeries] = useState(searchParams.get('series') || '');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      result = searchProducts(searchQuery);
    }

    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedSeries) {
      result = result.filter(p => p.series === selectedSeries);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedSeries, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedSeries('');
    setSortBy('default');
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || selectedCategory || selectedSeries;

  let seoTitle: string = staticPageSeo.products.title;
  let seoDescription: string = staticPageSeo.products.description;
  if (searchQuery) {
    seoTitle = `Search results for "${searchQuery}"`;
    seoDescription = `Search AnimeZuki merch for "${searchQuery}". Browse matching T-shirts, figures, stickers, and other anime merchandise.`;
  } else if (selectedCategory) {
    seoTitle = `${selectedCategory} Merch`;
    seoDescription = `Shop ${selectedCategory} anime merchandise at AnimeZuki. Find series-inspired ${selectedCategory.toLowerCase()} with sizes, variations, and collector details.`;
  } else if (selectedSeries) {
    seoTitle = `${selectedSeries} Merch`;
    seoDescription = `Shop ${selectedSeries} merchandise at AnimeZuki, including apparel, figures, and accessories inspired by the series.`;
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta title={seoTitle} description={seoDescription} path="/products" />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-brand-red-dark/90 text-white py-6 px-4 rounded-lg text-center mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">BROWSE ALL PRODUCTS</h1>
          <p className="mt-1 text-brand-cream/80">discover different products here, lots of merch to pick with</p>
        </div>

        {/* Search & Filters Bar */}
        <div className={`rounded-lg p-4 mb-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-md`}>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gray" size={20} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-brand-dark border-brand-gray text-brand-cream'
                    : 'bg-white border-gray-200 text-brand-dark'
                } focus:outline-none focus:border-brand-red`}
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className={`px-4 py-2 rounded-lg border ${
                theme === 'dark'
                  ? 'bg-brand-dark border-brand-gray text-brand-cream'
                  : 'bg-white border-gray-200 text-brand-dark'
              } focus:outline-none focus:border-brand-red`}
            >
              <option value="default">Sort by: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>

            {/* Filter Toggle (Mobile) */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 bg-brand-red text-white rounded-lg"
            >
              <Filter size={20} />
              Filters
            </button>
          </div>

          {/* Filter Options */}
          <div className={`mt-4 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className={`px-4 py-2 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-brand-dark border-brand-gray text-brand-cream'
                    : 'bg-white border-gray-200 text-brand-dark'
                } focus:outline-none focus:border-brand-red`}
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>

              {/* Series Filter */}
              <select
                value={selectedSeries}
                onChange={(e) => setSelectedSeries(e.target.value)}
                className={`px-4 py-2 rounded-lg border ${
                  theme === 'dark'
                    ? 'bg-brand-dark border-brand-gray text-brand-cream'
                    : 'bg-white border-gray-200 text-brand-dark'
                } focus:outline-none focus:border-brand-red`}
              >
                <option value="">All Series</option>
                {seriesList.map((s) => (
                  <option key={s.id} value={s.name}>{s.name}</option>
                ))}
              </select>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1 px-4 py-2 text-brand-red hover:bg-brand-red/10 rounded-lg transition"
                >
                  <X size={18} />
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <p className={`mb-4 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
          Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={`text-center py-16 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
            <p className="text-xl font-medium mb-2">No products found</p>
            <p className="text-brand-gray">Try adjusting your filters or search query</p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-brand-red text-white rounded-lg hover:bg-brand-red-dark transition"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
