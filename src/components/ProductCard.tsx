import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const { theme } = useTheme();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      product,
      quantity: 1,
      size: product.sizes[0],
      variation: product.variations[0],
    });
    toast.success(`Added ${product.name} to cart!`);
    openCart();
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className={`group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${
        theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Quick Add Button */}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-2 right-2 p-2 bg-brand-red text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-red-dark"
        >
          <ShoppingCart size={18} />
        </button>
        {/* Stock Badge */}
        {product.stock < 20 && (
          <span className="absolute top-2 left-2 bg-brand-red text-white text-xs px-2 py-1 rounded">
            Only {product.stock} left!
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className={`font-medium line-clamp-2 text-sm ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
          {product.name}
        </h3>
        <div className="flex items-center gap-1 mt-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < product.rating ? 'fill-brand-red text-brand-red' : 'text-gray-300'}
            />
          ))}
          <span className="text-xs text-brand-gray ml-1">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-brand-red font-bold text-lg">${product.price}</span>
          <span className="text-xs text-brand-gray">{product.sold} sold</span>
        </div>
      </div>
    </Link>
  );
}
