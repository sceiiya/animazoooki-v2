import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, Heart, ChevronLeft } from 'lucide-react';
import { getProductById, products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import PageMeta from '@/components/PageMeta';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { theme } = useTheme();
  const { addItem, openCart } = useCart();
  const product = getProductById(Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedVariation, setSelectedVariation] = useState('');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-brand-dark text-brand-cream' : 'bg-brand-cream text-brand-dark'}`}>
        <PageMeta
          title="Product Not Found"
          description="This AnimeZuki product could not be found. Browse the catalog for available anime merchandise."
          path={`/product/${id ?? ''}`}
          noIndex
        />
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link to="/products" className="text-brand-red hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    if (!selectedVariation) {
      toast.error('Please select a variation');
      return;
    }
    addItem({
      product,
      quantity,
      size: selectedSize,
      variation: selectedVariation,
    });
    toast.success(`Added ${product.name} to cart!`);
    openCart();
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      toast.error('Please select a size');
      return;
    }
    if (!selectedVariation) {
      toast.error('Please select a variation');
      return;
    }
    addItem({
      product,
      quantity,
      size: selectedSize,
      variation: selectedVariation,
    });
    window.location.href = '/checkout';
  };

  const similarProducts = products
    .filter(p => p.id !== product.id && (p.series === product.series || p.category === product.category))
    .slice(0, 6);

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta
        title={product.name}
        description={product.description}
        path={`/product/${product.id}`}
        type="product"
        image={product.images[0]}
      />
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <Link
          to="/products"
          className={`inline-flex items-center gap-1 mb-6 hover:text-brand-red transition ${
            theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'
          }`}
        >
          <ChevronLeft size={20} />
          Back to Products
        </Link>

        <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-lg`}>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-brand-red mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${
                      selectedImage === idx ? 'border-brand-red opacity-100' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div className={theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}>
              <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>

              {/* Rating & Stats */}
              <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
                <span className="text-brand-red font-medium">{product.sold} sold</span>
                <span>|</span>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={i < product.rating ? 'fill-brand-red text-brand-red' : 'text-gray-300'}
                    />
                  ))}
                  <span className="ml-1 text-brand-red">{product.reviews} reviews</span>
                </div>
                <span>|</span>
                <span className="text-brand-red">{product.stock} in stock</span>
              </div>

              {/* Price */}
              <div className="mt-4">
                <span className="text-3xl font-bold text-brand-red">${product.price}</span>
              </div>

              {/* Shipping & Availability */}
              <div className="mt-4 space-y-1 text-sm">
                <p><strong>Shipping:</strong> From Overseas</p>
                <p><strong>Availability:</strong> {product.stock > 20 ? 'In Stock' : `Only ${product.stock} left!`}</p>
              </div>

              {/* Category & Series */}
              <div className="mt-4 text-sm">
                <p><strong>Category:</strong> {product.category} | <strong>Series:</strong> {product.series}</p>
              </div>

              {/* Variations */}
              <div className="mt-6">
                <p className="font-medium mb-2">Variation:</p>
                <div className="flex flex-wrap gap-2">
                  {product.variations.map((v) => (
                    <button
                      key={v}
                      onClick={() => setSelectedVariation(v)}
                      className={`px-4 py-2 rounded-lg border transition ${
                        selectedVariation === v
                          ? 'bg-brand-red text-white border-brand-red'
                          : `border-brand-red text-brand-red hover:bg-brand-red/10`
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-4">
                <p className="font-medium mb-2">Size:</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-4 py-2 rounded-lg border transition ${
                        selectedSize === s
                          ? 'bg-brand-red text-white border-brand-red'
                          : `border-brand-red text-brand-red hover:bg-brand-red/10`
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-6 flex items-center gap-4">
                <span className="font-medium">Quantity:</span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 bg-brand-red text-white rounded-full hover:bg-brand-red-dark transition"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-medium text-lg">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 bg-brand-red text-white rounded-full hover:bg-brand-red-dark transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-brand-red text-brand-red rounded-lg hover:bg-brand-red/10 transition"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 px-6 py-3 bg-brand-red text-white rounded-lg hover:bg-brand-red-dark transition"
                >
                  Buy Now
                </button>
                <button className="p-3 border-2 border-brand-red text-brand-red rounded-lg hover:bg-brand-red/10 transition">
                  <Heart size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className={`mt-8 pt-8 border-t ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}>
            <h2 className={`text-xl font-bold mb-4 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
              Product Description
            </h2>
            <div className={`space-y-2 ${theme === 'dark' ? 'text-brand-cream/80' : 'text-brand-dark/80'}`}>
              <p><strong>Product Name:</strong> {product.name}</p>
              <p><strong>Series:</strong> {product.series}</p>
              <p><strong>Manufacturer:</strong> {product.manufacturer}</p>
              <p><strong>Designer:</strong> {product.designer}</p>
              <p className="mt-4">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {similarProducts.length > 0 && (
          <div className="mt-12">
            <div className={`border-b-4 border-brand-red pb-2 mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
              <h2 className="text-xl font-bold">Similar Products</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {similarProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
