import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, Truck, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useTheme } from '@/context/ThemeContext';
import PageMeta from '@/components/PageMeta';
import { staticPageSeo } from '@/seo/pages';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const { state, subtotal, shippingFee, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    paymentMethod: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.email || !formData.address || !formData.phone) {
      toast.error('Please fill in all shipping details');
      return;
    }
    if (!formData.paymentMethod) {
      toast.error('Please select a payment method');
      return;
    }

    setOrderPlaced(true);
    clearCart();
    toast.success('Order placed successfully!');
  };

  const checkoutMeta = (
    <PageMeta
      title={orderPlaced ? 'Order Confirmed' : staticPageSeo.checkout.title}
      description={
        orderPlaced
          ? 'Your AnimeZuki demo order was placed successfully. Thank you for shopping anime merchandise with us.'
          : staticPageSeo.checkout.description
      }
      path={staticPageSeo.checkout.path}
      noIndex={staticPageSeo.checkout.noIndex}
    />
  );

  if (state.items.length === 0 && !orderPlaced) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-brand-dark text-brand-cream' : 'bg-brand-cream text-brand-dark'}`}>
        {checkoutMeta}
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link to="/products" className="text-brand-red hover:underline">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-brand-dark' : 'bg-brand-cream'}`}>
        {checkoutMeta}
        <div className={`max-w-md mx-auto p-8 rounded-lg shadow-lg text-center ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'}`}>
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" />
          </div>
          <h1 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
            Order Confirmed!
          </h1>
          <p className={`mb-6 ${theme === 'dark' ? 'text-brand-cream/80' : 'text-brand-dark/80'}`}>
            Thank you for your purchase! We've sent the order details to your email.
          </p>
          <p className="text-brand-red font-medium mb-6">
            Order Total: ${total.toFixed(2)}
          </p>
          <button
            onClick={() => navigate('/')}
            className="w-full bg-brand-red text-white py-3 rounded-lg hover:bg-brand-red-dark transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      {checkoutMeta}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Back Link */}
        <Link
          to="/products"
          className={`inline-flex items-center gap-1 mb-6 hover:text-brand-red transition ${
            theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'
          }`}
        >
          <ChevronLeft size={20} />
          Back to Shopping
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-lg`}>
            <h1 className={`text-2xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
              Checkout
            </h1>

            {/* Shipping Info */}
            <div className="mb-8">
              <h2 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                <Truck size={20} />
                Shipping Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-brand-dark border-brand-gray text-brand-cream'
                        : 'bg-white border-gray-200 text-brand-dark'
                    } focus:outline-none focus:border-brand-red`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-brand-dark border-brand-gray text-brand-cream'
                        : 'bg-white border-gray-200 text-brand-dark'
                    } focus:outline-none focus:border-brand-red`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                    Shipping Address
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Enter your address"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-brand-dark border-brand-gray text-brand-cream'
                        : 'bg-white border-gray-200 text-brand-dark'
                    } focus:outline-none focus:border-brand-red`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className={`w-full px-4 py-2 rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-brand-dark border-brand-gray text-brand-cream'
                        : 'bg-white border-gray-200 text-brand-dark'
                    } focus:outline-none focus:border-brand-red`}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                <CreditCard size={20} />
                Payment Method
              </h2>
              <div className="space-y-3">
                {['PayPal', 'Cash on Delivery', 'Bank Transfer', 'VISA/MasterCard'].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                      formData.paymentMethod === method
                        ? 'border-brand-red bg-brand-red/10'
                        : theme === 'dark'
                        ? 'border-brand-gray hover:border-brand-red/50'
                        : 'border-gray-200 hover:border-brand-red/50'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={formData.paymentMethod === method}
                      onChange={handleInputChange}
                      className="accent-brand-red"
                    />
                    <span className={theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}>
                      {method}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-lg h-fit`}>
            <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
              Order Summary
            </h2>

            {/* Items */}
            <div className="space-y-4 mb-6">
              {state.items.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className={`font-medium line-clamp-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                      {item.product.name}
                    </p>
                    <p className="text-sm text-brand-gray">
                      {item.variation} / {item.size} x {item.quantity}
                    </p>
                    <p className="text-brand-red font-medium">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className={`border-t pt-4 space-y-2 ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}>
              <div className={`flex justify-between ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-brand-gray">
                <span>Shipping</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>
              <div className={`flex justify-between font-bold text-lg pt-2 border-t ${
                theme === 'dark' ? 'text-brand-cream border-brand-gray' : 'text-brand-dark border-gray-200'
              }`}>
                <span>Total</span>
                <span className="text-brand-red">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              className="w-full mt-6 bg-brand-red text-white py-3 rounded-lg font-semibold hover:bg-brand-red-dark transition"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
