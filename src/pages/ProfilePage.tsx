import { useState } from 'react';
import { User, ShoppingBag, Ticket, Settings, Lock } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import PageMeta from '@/components/PageMeta';
import { staticPageSeo } from '@/seo/pages';

type TabType = 'account' | 'purchases' | 'vouchers' | 'password' | 'settings';

export default function ProfilePage() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>('account');

  const tabs = [
    { id: 'account' as TabType, label: 'My Account', icon: User },
    { id: 'purchases' as TabType, label: 'My Purchases', icon: ShoppingBag },
    { id: 'vouchers' as TabType, label: 'My Vouchers', icon: Ticket },
    { id: 'password' as TabType, label: 'Change Password', icon: Lock },
    { id: 'settings' as TabType, label: 'Settings', icon: Settings },
  ];

  const demoUser = {
    name: 'Demo User',
    email: 'demo@animazuki.com',
    phone: '+1 234 567 8900',
    address: 'Tokyo, Japan',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anime',
  };

  const demoPurchases = [
    { id: 1, name: 'Usada Pekora T-shirt', date: '2023-12-15', status: 'Delivered', total: 69 },
    { id: 2, name: 'Nijisanji Sticker Pack', date: '2023-12-10', status: 'Shipping', total: 15 },
    { id: 3, name: 'Mushoku Tensei Figure', date: '2023-12-05', status: 'Delivered', total: 199 },
  ];

  const demoVouchers = [
    { code: 'ANIME10', discount: '10% OFF', expiry: '2024-01-31', minSpend: 50 },
    { code: 'FREESHIP', discount: 'Free Shipping', expiry: '2024-02-28', minSpend: 100 },
  ];

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-pattern-dark' : 'bg-pattern-light'}`}>
      <PageMeta
        title={staticPageSeo.profile.title}
        description={staticPageSeo.profile.description}
        path={staticPageSeo.profile.path}
        noIndex={staticPageSeo.profile.noIndex}
      />
      <h1 className="sr-only">My Profile</h1>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className={`rounded-lg p-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-lg`}>
            {/* Avatar */}
            <div className="text-center mb-6">
              <img
                src={demoUser.avatar}
                alt="Profile"
                className="w-24 h-24 rounded-full mx-auto border-4 border-brand-red"
              />
              <h2 className={`mt-3 font-bold ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                {demoUser.name}
              </h2>
            </div>

            {/* Nav */}
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    activeTab === tab.id
                      ? 'bg-brand-red text-white'
                      : theme === 'dark'
                      ? 'text-brand-cream hover:bg-brand-red/20'
                      : 'text-brand-dark hover:bg-brand-red/10'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className={`md:col-span-3 rounded-lg p-6 ${theme === 'dark' ? 'bg-brand-dark/50' : 'bg-white'} shadow-lg`}>
            {activeTab === 'account' && (
              <div>
                <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  My Account
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream/60' : 'text-brand-gray'}`}>
                      Full Name
                    </label>
                    <p className={`${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>{demoUser.name}</p>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream/60' : 'text-brand-gray'}`}>
                      Email
                    </label>
                    <p className={`${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>{demoUser.email}</p>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream/60' : 'text-brand-gray'}`}>
                      Phone
                    </label>
                    <p className={`${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>{demoUser.phone}</p>
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream/60' : 'text-brand-gray'}`}>
                      Address
                    </label>
                    <p className={`${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>{demoUser.address}</p>
                  </div>
                  <button className="mt-4 bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-brand-red-dark transition">
                    Edit Profile
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'purchases' && (
              <div>
                <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  My Purchases
                </h2>
                <div className="space-y-4">
                  {demoPurchases.map((purchase) => (
                    <div
                      key={purchase.id}
                      className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-brand-gray' : 'border-gray-200'}`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className={`font-medium ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                            {purchase.name}
                          </p>
                          <p className="text-sm text-brand-gray">Order Date: {purchase.date}</p>
                        </div>
                        <div className="text-right">
                          <span className={`text-sm px-2 py-1 rounded ${
                            purchase.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {purchase.status}
                          </span>
                          <p className="mt-2 text-brand-red font-bold">${purchase.total}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'vouchers' && (
              <div>
                <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  My Vouchers
                </h2>
                <div className="space-y-4">
                  {demoVouchers.map((voucher) => (
                    <div
                      key={voucher.code}
                      className="flex items-center gap-4 p-4 rounded-lg border-2 border-dashed border-brand-red"
                    >
                      <div className="bg-brand-red text-white px-4 py-6 rounded-lg text-center">
                        <p className="text-lg font-bold">{voucher.discount}</p>
                      </div>
                      <div>
                        <p className={`font-mono font-bold ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                          {voucher.code}
                        </p>
                        <p className="text-sm text-brand-gray">Min. spend: ${voucher.minSpend}</p>
                        <p className="text-sm text-brand-gray">Expires: {voucher.expiry}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'password' && (
              <div>
                <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  Change Password
                </h2>
                <div className="max-w-md space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                      Current Password
                    </label>
                    <input
                      type="password"
                      className={`w-full px-4 py-2 rounded-lg border ${
                        theme === 'dark'
                          ? 'bg-brand-dark border-brand-gray text-brand-cream'
                          : 'bg-white border-gray-200 text-brand-dark'
                      } focus:outline-none focus:border-brand-red`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                      New Password
                    </label>
                    <input
                      type="password"
                      className={`w-full px-4 py-2 rounded-lg border ${
                        theme === 'dark'
                          ? 'bg-brand-dark border-brand-gray text-brand-cream'
                          : 'bg-white border-gray-200 text-brand-dark'
                      } focus:outline-none focus:border-brand-red`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      className={`w-full px-4 py-2 rounded-lg border ${
                        theme === 'dark'
                          ? 'bg-brand-dark border-brand-gray text-brand-cream'
                          : 'bg-white border-gray-200 text-brand-dark'
                      } focus:outline-none focus:border-brand-red`}
                    />
                  </div>
                  <button className="bg-brand-red text-white px-6 py-2 rounded-lg hover:bg-brand-red-dark transition">
                    Update Password
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <h2 className={`text-xl font-bold mb-6 ${theme === 'dark' ? 'text-brand-cream' : 'text-brand-dark'}`}>
                  Settings
                </h2>
                <p className={`${theme === 'dark' ? 'text-brand-cream/80' : 'text-brand-dark/80'}`}>
                  Settings and preferences management coming soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
