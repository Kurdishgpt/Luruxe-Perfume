import { useState } from 'react';
import {
  Check,
  CreditCard,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { IRAQ_DELIVERY_CITIES, formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types/perfume';

type AccountTab =
  | 'profile'
  | 'orders'
  | 'wishlist'
  | 'addresses'
  | 'payments'
  | 'settings';

const ORDER_STEPS: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Preparing',
  'Shipped',
  'Delivered',
];

export function AccountView() {
  const {
    profile,
    updateProfile,
    orders,
    advanceOrderStatus,
    wishlist,
    perfumes,
    toggleWishlist,
    addToCart,
    addresses,
    addAddress,
    removeAddress,
    setDefaultAddress,
    payments,
    setDefaultPayment,
    navigate,
    showToast,
  } = useStore();

  const [tab, setTab] = useState<AccountTab>('orders');
  const [nameInput, setNameInput] = useState(profile.fullName);
  const [phoneInput, setPhoneInput] = useState(profile.phone);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [cityInput, setCityInput] = useState(profile.preferredCity);

  const [newLabel, setNewLabel] = useState('');
  const [newCity, setNewCity] = useState('Erbil');
  const [newArea, setNewArea] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newBuilding, setNewBuilding] = useState('');

  const savedPerfumes = perfumes.filter((p) => wishlist.includes(p.id));

  if (!profile.isSignedIn) {
    return (
      <section className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] pt-28 pb-20">
        <div className="max-w-md mx-auto px-4">
          <div className="bg-[#141418] border border-white/10 p-8 text-center space-y-5">
            <User className="w-8 h-8 text-[#C9A45C] mx-auto" />
            <h1 className="font-display text-3xl font-semibold">Luruxe Client Portal</h1>
            <p className="text-sm text-[#A59F94]">
              You have signed out of your demo boutique session. Sign back in anytime to view orders, addresses, and saved scents.
            </p>
            <button
              type="button"
              onClick={() => {
                updateProfile({ isSignedIn: true });
                showToast('Welcome back to Luruxe Perfume');
              }}
              className="w-full min-h-[46px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              Sign In as {profile.fullName}
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: nameInput,
      phone: phoneInput,
      email: emailInput,
      preferredCity: cityInput,
    });
    showToast('Account profile updated');
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newArea.trim() || !newStreet.trim()) return;
    addAddress({
      label: newLabel.trim(),
      city: newCity,
      area: newArea.trim(),
      street: newStreet.trim(),
      building: newBuilding.trim(),
      instructions: '',
      isDefault: addresses.length === 0,
    });
    setNewLabel('');
    setNewArea('');
    setNewStreet('');
    setNewBuilding('');
  };

  const navItems: { id: AccountTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'payments', label: 'Saved Payment Methods', icon: CreditCard },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ];

  return (
    <section className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
              Client Atelier Dashboard
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              Welcome, {profile.fullName}
            </h1>
            <p className="text-xs text-[#A59F94]">
              {profile.email} · {profile.preferredCity}, Kurdistan Region
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              updateProfile({ isSignedIn: false });
              showToast('Signed out of Luruxe Account');
            }}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 border border-white/15 hover:border-rose-400/60 text-xs uppercase tracking-wider text-[#CFC9BE] hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Layout */}
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Tabs */}
          <aside className="lg:col-span-3">
            <div className="bg-[#141418] border border-white/10 p-2 flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex items-center gap-2.5 px-4 py-3 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                        : 'text-[#CFC9BE] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Panel */}
          <div className="lg:col-span-9">
            {/* ORDERS TAB */}
            {tab === 'orders' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                    Order History & Tracking
                  </h2>
                  <span className="text-xs text-[#A59F94] tabular-nums">
                    {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                  </span>
                </div>

                {orders.length === 0 ? (
                  <div className="bg-[#141418] border border-white/10 p-10 text-center space-y-4">
                    <Package className="w-8 h-8 text-[#C9A45C] mx-auto" />
                    <h3 className="font-display text-2xl text-[#F5F2EB]">No orders placed yet</h3>
                    <p className="text-sm text-[#A59F94] max-w-md mx-auto">
                      Your past and active fragrance deliveries will appear here once you place an order.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate('shop')}
                      className="px-6 py-3 bg-[#C9A45C] text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                    >
                      Explore Fragrances
                    </button>
                  </div>
                ) : (
                  orders.map((order) => {
                  const currentIdx = ORDER_STEPS.indexOf(order.status);
                  return (
                    <div
                      key={order.orderNumber}
                      className="bg-[#141418] border border-white/10 p-6 space-y-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-[#C9A45C]">
                            Order {order.orderNumber}
                          </p>
                          <p className="text-xs text-[#A59F94] mt-0.5">
                            Placed {order.createdAt} · Deliver to {order.address.city}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-base font-semibold text-[#E2C588] tabular-nums">
                            {formatIQD(order.totalIQD)}
                          </span>
                          <button
                            type="button"
                            onClick={() => advanceOrderStatus(order.orderNumber)}
                            className="px-3 py-1.5 border border-[#C9A45C]/40 hover:border-[#C9A45C] text-[11px] text-[#E2C588] uppercase tracking-wider cursor-pointer"
                          >
                            Advance Demo Status
                          </button>
                        </div>
                      </div>

                      {/* 5-Stage Fulfillment Stepper */}
                      <div className="grid grid-cols-5 gap-2 py-2">
                        {ORDER_STEPS.map((stage, idx) => {
                          const completed = idx <= currentIdx;
                          const isCurrent = idx === currentIdx;
                          return (
                            <div key={stage} className="space-y-2">
                              <div
                                className={`h-1.5 w-full transition-colors ${
                                  completed ? 'bg-[#C9A45C]' : 'bg-white/10'
                                }`}
                              />
                              <p
                                className={`text-[10px] sm:text-xs text-center ${
                                  isCurrent
                                    ? 'text-[#E2C588] font-semibold'
                                    : completed
                                    ? 'text-[#F5F2EB]'
                                    : 'text-[#888278]'
                                }`}
                              >
                                {stage}
                              </p>
                            </div>
                          );
                        })}
                      </div>

                      {/* Items */}
                      <div className="space-y-3 pt-2">
                        {order.items.map((item) => (
                          <div
                            key={`${order.orderNumber}-${item.productId}-${item.size}`}
                            className="flex items-center gap-3.5 text-xs"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-14 object-cover border border-white/10 shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-display text-base text-[#F5F2EB] truncate">
                                {item.name}
                              </p>
                              <p className="text-[#A59F94] tabular-nums">
                                {item.size} · Qty {item.quantity}
                              </p>
                            </div>
                            <span className="text-[#F5F2EB] tabular-nums">
                              {formatIQD(item.unitPriceIQD * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })
                )}
              </div>
            )}

            {/* PROFILE TAB */}
            {tab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="bg-[#141418] border border-white/10 p-6 sm:p-8 space-y-5"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold pb-3 border-b border-white/10">
                  Personal Profile
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#A59F94]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="w-full min-h-[44px] bg-[#0B0B0D] border border-white/15 px-3.5 py-2 text-sm text-[#F5F2EB]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#A59F94]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      className="w-full min-h-[44px] bg-[#0B0B0D] border border-white/15 px-3.5 py-2 text-sm text-[#F5F2EB]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#A59F94]">
                      Email
                    </label>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full min-h-[44px] bg-[#0B0B0D] border border-white/15 px-3.5 py-2 text-sm text-[#F5F2EB]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs uppercase tracking-wider text-[#A59F94]">
                      Preferred City
                    </label>
                    <select
                      value={cityInput}
                      onChange={(e) => setCityInput(e.target.value)}
                      className="w-full min-h-[44px] bg-[#0B0B0D] border border-white/15 px-3.5 py-2 text-sm text-[#F5F2EB]"
                    >
                      {IRAQ_DELIVERY_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </form>
            )}

            {/* WISHLIST TAB */}
            {tab === 'wishlist' && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Saved Wishlist ({savedPerfumes.length})
                </h2>
                {savedPerfumes.length === 0 ? (
                  <div className="bg-[#141418] border border-white/10 p-8 text-center text-sm text-[#A59F94]">
                    No fragrances saved yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {savedPerfumes.map((p) => (
                      <div
                        key={p.id}
                        className="bg-[#141418] border border-white/10 p-4 flex items-center gap-4"
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          onClick={() => navigate('product', { productSlug: p.slug })}
                          className="w-20 h-24 object-cover cursor-pointer shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <h3 className="font-display text-xl font-semibold truncate">{p.name}</h3>
                          <p className="text-xs text-[#E2C588] tabular-nums">
                            {formatIQD(p.priceIQD)}
                          </p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => addToCart(p.id, '50ml', 1, true)}
                              className="px-3 py-1.5 bg-[#C9A45C] text-[#0B0B0D] text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1 cursor-pointer"
                            >
                              <ShoppingBag className="w-3 h-3" />
                              <span>Add</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(p.id)}
                              className="px-2.5 py-1.5 border border-white/15 text-[11px] text-[#A59F94] hover:text-rose-300 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {tab === 'addresses' && (
              <div className="space-y-6">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Delivery Addresses
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`bg-[#141418] border p-5 space-y-2 ${
                        addr.isDefault ? 'border-[#C9A45C]' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold">{addr.label}</span>
                        {addr.isDefault && (
                          <span className="text-[11px] uppercase tracking-wider text-[#C9A45C]">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#CFC9BE]">
                        {addr.area}, {addr.street}
                        {addr.building ? `, ${addr.building}` : ''}
                      </p>
                      <p className="text-xs text-[#A59F94]">{addr.city}</p>
                      <div className="pt-2 flex items-center gap-3 text-xs">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-[#C9A45C] hover:underline cursor-pointer"
                          >
                            Set as Default
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeAddress(addr.id)}
                          className="text-[#888278] hover:text-rose-400 inline-flex items-center gap-1 ml-auto cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleCreateAddress}
                  className="bg-[#141418] border border-white/10 p-6 space-y-4"
                >
                  <h3 className="font-display text-xl font-semibold flex items-center gap-2">
                    <Plus className="w-4 h-4 text-[#C9A45C]" />
                    <span>Add New Iraq / Kurdistan Address</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input
                      type="text"
                      required
                      value={newLabel}
                      onChange={(e) => setNewLabel(e.target.value)}
                      placeholder="Label (e.g. Family Home)"
                      className="min-h-[42px] bg-[#0B0B0D] border border-white/15 px-3 text-sm"
                    />
                    <select
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="min-h-[42px] bg-[#0B0B0D] border border-white/15 px-3 text-sm"
                    >
                      {IRAQ_DELIVERY_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      value={newArea}
                      onChange={(e) => setNewArea(e.target.value)}
                      placeholder="Area / Quarter"
                      className="min-h-[42px] bg-[#0B0B0D] border border-white/15 px-3 text-sm"
                    />
                    <input
                      type="text"
                      required
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      placeholder="Street"
                      className="min-h-[42px] bg-[#0B0B0D] border border-white/15 px-3 text-sm"
                    />
                    <input
                      type="text"
                      value={newBuilding}
                      onChange={(e) => setNewBuilding(e.target.value)}
                      placeholder="Building / Villa"
                      className="sm:col-span-2 min-h-[42px] bg-[#0B0B0D] border border-white/15 px-3 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#C9A45C] text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Save Address
                  </button>
                </form>
              </div>
            )}

            {/* PAYMENTS TAB */}
            {tab === 'payments' && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold">
                  Saved Payment Methods
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {payments.map((pm) => (
                    <div
                      key={pm.id}
                      className={`bg-[#141418] border p-5 space-y-3 ${
                        pm.isDefault ? 'border-[#C9A45C]' : 'border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold">{pm.label}</span>
                        {pm.isDefault && (
                          <Check className="w-4 h-4 text-[#C9A45C]" />
                        )}
                      </div>
                      <p className="text-xs text-[#A59F94]">
                        {pm.type === 'Card'
                          ? `Ending in •••• ${pm.last4} · Expires ${pm.expiry}`
                          : 'Pay courier directly upon parcel inspection'}
                      </p>
                      {!pm.isDefault && (
                        <button
                          type="button"
                          onClick={() => setDefaultPayment(pm.id)}
                          className="text-xs text-[#C9A45C] hover:underline cursor-pointer"
                        >
                          Make Default Payment
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SETTINGS TAB */}
            {tab === 'settings' && (
              <div className="bg-[#141418] border border-white/10 p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold pb-3 border-b border-white/10">
                  Account Preferences
                </h2>
                <label className="flex items-center justify-between py-2 cursor-pointer">
                  <div>
                    <p className="text-sm font-medium">Courier SMS & WhatsApp Alerts</p>
                    <p className="text-xs text-[#A59F94]">
                      Receive live dispatch notifications for Erbil, Sulaymaniyah, and Iraq deliveries.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.smsUpdates}
                    onChange={(e) => {
                      updateProfile({ smsUpdates: e.target.checked });
                      showToast('Notification settings saved');
                    }}
                    className="w-4 h-4 accent-[#C9A45C]"
                  />
                </label>
                <label className="flex items-center justify-between py-2 border-t border-white/10 cursor-pointer">
                  <div>
                    <p className="text-sm font-medium">Private Releases & Seasonal Offers</p>
                    <p className="text-xs text-[#A59F94]">
                      Early access to small-batch Niche and Oud editions.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={profile.newsletterOptIn}
                    onChange={(e) => {
                      updateProfile({ newsletterOptIn: e.target.checked });
                      showToast('Subscription preferences saved');
                    }}
                    className="w-4 h-4 accent-[#C9A45C]"
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
