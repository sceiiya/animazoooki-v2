import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, subtotal, shippingFee, total } = useCart();
  const { theme } = useTheme();
  const navigate = useNavigate();

  if (!state.isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={closeCart} />

      {/* Drawer */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md shadow-2xl flex flex-col ${
          theme === 'dark' ? 'bg-brand-dark text-brand-cream' : 'bg-brand-cream text-brand-dark'
        }`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-4 border-b ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag size={24} />
            Shopping Cart
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-brand-red/10 rounded-full transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={64} className="text-brand-gray mb-4" />
              <p className="text-lg font-medium mb-2">Your cart is empty</p>
              <p className="text-brand-gray mb-4">Start shopping to add items to your cart</p>
              <Link
                to="/products"
                onClick={closeCart}
                className="bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-brand-red-dark transition"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item, index) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.variation}-${index}`}
                  className={`flex gap-4 p-3 rounded-lg ${theme === 'dark' ? 'bg-brand-gray/20' : 'bg-white'}`}
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.product.id}`}
                      onClick={closeCart}
                      className="font-medium line-clamp-2 hover:text-brand-red transition"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-brand-gray mt-1">
                      {item.variation} / {item.size}
                    </p>
                    <p className="text-brand-red font-bold mt-1">
                      ${item.product.price}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.variation, item.quantity - 1)
                          }
                          className="p-1 bg-brand-red text-white rounded-full hover:bg-brand-red-dark transition"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.variation, item.quantity + 1)
                          }
                          className="p-1 bg-brand-red text-white rounded-full hover:bg-brand-red-dark transition"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.size, item.variation)}
                        className="p-1 text-brand-red hover:bg-brand-red/10 rounded-full transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className={`p-4 border-t ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-brand-gray">
                <span>Shipping</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span className="text-brand-red">${total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-brand-red text-white py-3 rounded-lg font-semibold hover:bg-brand-red-dark transition"
            >
              Proceed to Checkout
            </button>
            <button
              onClick={closeCart}
              className={`w-full mt-2 py-2 rounded-lg border ${
                theme === 'dark' ? 'border-brand-cream/30' : 'border-brand-dark/30'
              } hover:bg-brand-red/10 transition`}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
