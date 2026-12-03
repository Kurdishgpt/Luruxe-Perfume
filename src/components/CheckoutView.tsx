import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { IRAQ_DELIVERY_CITIES, formatIQD } from '../data/perfumes';
import { resolveSizePrice, useStore } from '../context/StoreContext';
import { Order } from '../types/perfume';

export function CheckoutView() {
  const {
    perfumes,
    cart,
    profile,
    addresses,
    selectedCity,
    setSelectedCity,
    placeOrder,
    navigate,
    openShopWithFilter,
  } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) ?? addresses[0];

  const [fullName, setFullName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);

  const [city, setCity] = useState(defaultAddr?.city ?? selectedCity);
  const [area, setArea] = useState(defaultAddr?.area ?? '');
  const [street, setStreet] = useState(defaultAddr?.street ?? '');
  const [building, setBuilding] = useState(defaultAddr?.building ?? '');
  const [instructions, setInstructions] = useState(defaultAddr?.instructions ?? '');

  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 4829');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('842');
  const [formError, setFormError] = useState<string | null>(null);

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const cityInfo =
    IRAQ_DELIVERY_CITIES.find((c) => c.name === city) ?? IRAQ_DELIVERY_CITIES[0];

  const subtotal = cart.reduce((sum, item) => {
    const p = perfumes.find((perf) => perf.id === item.productId);
    if (!p) return sum;
    return sum + resolveSizePrice(p, item.size).priceIQD * item.quantity;
  }, 0);

  const deliveryFee =
    subtotal === 0 ? 0 : subtotal >= cityInfo.freeThresholdIQD ? 0 : cityInfo.feeIQD;
  const total = subtotal + deliveryFee;

  const handleApplySavedAddress = (id: string) => {
    const found = addresses.find((a) => a.id === id);
    if (!found) return;
    setCity(found.city);
    setSelectedCity(found.city);
    setArea(found.area);
    setStreet(found.street);
    setBuilding(found.building);
    setInstructions(found.instructions);
    setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || phone.trim().replace(/\D/g, '').length < 8 || !area.trim() || !street.trim()) {
      setFormError('Please provide your full name, valid Iraq phone number, delivery area, and street.');
      return;
    }
    setFormError(null);
    const order = placeOrder({
      customer: { fullName: fullName.trim(), phone: phone.trim(), email: email.trim() },
      address: {
        city,
        area: area.trim(),
        street: street.trim(),
        building: building.trim(),
        instructions: instructions.trim(),
      },
      paymentMethod,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="min-h-screen bg-[#0B0B0D] text-[#F5F2EB] pt-28 pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="bg-[#141418] border border-[#C9A45C]/40 p-8 sm:p-10 space-y-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#C9A45C]/15 border border-[#C9A45C] flex items-center justify-center text-[#C9A45C]">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A45C]">
                Order Confirmed
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
                Thank You, {confirmedOrder.customer.fullName}
              </h1>
              <p className="text-sm text-[#A59F94]">
                Order <span className="text-[#F5F2EB] font-semibold">{confirmedOrder.orderNumber}</span> is now{' '}
                <span className="text-[#C9A45C]">{confirmedOrder.status}</span> for delivery to{' '}
                {confirmedOrder.address.city}.
              </p>
            </div>

            <div className="bg-[#0B0B0D] border border-white/10 p-5 text-left space-y-3 text-xs">
              <div className="flex justify-between text-[#A59F94]">
                <span>Estimated Arrival</span>
                <span className="text-[#F5F2EB]">{cityInfo.estimatedTime}</span>
              </div>
              <div className="flex justify-between text-[#A59F94]">
                <span>Payment Method</span>
                <span className="text-[#F5F2EB]">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery (IQD)'
                    : 'Card Payment'}
                </span>
              </div>
              <div className="flex justify-between gap-4 text-[#A59F94]">
                <span className="shrink-0">Delivery Address</span>
                <span className="text-[#F5F2EB] text-right">
                  {confirmedOrder.address.area}, {confirmedOrder.address.street},{' '}
                  {confirmedOrder.address.city}
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-semibold">
                <span>Total Paid / Due</span>
                <span className="text-[#E2C588] tabular-nums">
                  {formatIQD(confirmedOrder.totalIQD)}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('account')}
                className="flex-1 min-h-[46px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-wider uppercase cursor-pointer"
              >
                Track Order in Account
              </button>
              <button
                type="button"
                onClick={() => openShopWithFilter({})}
                className="flex-1 min-h-[46px] border border-white/15 hover:border-[#C9A45C] text-[#F5F2EB] text-xs font-semibold tracking-wider uppercase cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F7F3EC] text-[#141418] pt-24 pb-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => openShopWithFilter({})}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#6A6359] hover:text-[#141418] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Store</span>
          </button>
          <span className="text-xs text-[#9A7836] uppercase tracking-widest">
            Boutique Checkout · IQD
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#141418] mb-8">
          Complete Your Order
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white border border-[#141418]/10 p-12 text-center space-y-4">
            <p className="font-display text-2xl text-[#141418]">Your shopping bag is currently empty</p>
            <button
              type="button"
              onClick={() => openShopWithFilter({})}
              className="px-7 py-3 bg-[#141418] text-[#F5F2EB] text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              Explore Fragrances
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Forms */}
            <div className="lg:col-span-7 space-y-6">
              {formError && (
                <div
                  role="alert"
                  className="bg-rose-50 border border-rose-300 text-rose-900 px-4 py-3 text-xs flex items-center gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Customer Information */}
              <div className="bg-white border border-[#141418]/10 p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#141418] pb-3 border-b border-[#141418]/10">
                  1. Customer Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label htmlFor="co-name" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Full Name
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alan Soran"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="co-phone" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Phone Number (Iraq / Kurdistan)
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0751 547 5970"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="co-email" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Email Address
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white border border-[#141418]/10 p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#141418]/10">
                  <h2 className="font-display text-2xl font-semibold text-[#141418]">
                    2. Delivery Address
                  </h2>
                  {addresses.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {addresses.map((addr) => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => handleApplySavedAddress(addr.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#141418]/15 hover:border-[#C9A45C] text-[11px] text-[#5A534A] hover:text-[#141418] cursor-pointer"
                        >
                          <MapPin className="w-3 h-3 text-[#C9A45C]" />
                          <span>{addr.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="co-city" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      City
                    </label>
                    <select
                      id="co-city"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        setSelectedCity(e.target.value);
                      }}
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    >
                      {IRAQ_DELIVERY_CITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} ({c.region} · {c.estimatedTime})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="co-area" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Area / District
                    </label>
                    <input
                      id="co-area"
                      type="text"
                      required
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. Empire World, Ankawa, Mansour"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="co-street" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Street
                    </label>
                    <input
                      id="co-street"
                      type="text"
                      required
                      value={street}
                      onChange={(e) => setStreet(e.target.value)}
                      placeholder="Street name or number"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="co-building" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      House / Building
                    </label>
                    <input
                      id="co-building"
                      type="text"
                      value={building}
                      onChange={(e) => setBuilding(e.target.value)}
                      placeholder="Villa, Apartment, or Floor"
                      className="w-full min-h-[44px] bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label htmlFor="co-notes" className="block text-xs uppercase tracking-wider text-[#6A6359]">
                      Delivery Notes
                    </label>
                    <textarea
                      id="co-notes"
                      rows={2}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Landmarks, gift wrapping note, or preferred delivery hours"
                      className="w-full bg-[#FAF8F4] border border-[#141418]/15 px-3.5 py-2.5 text-sm focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white border border-[#141418]/10 p-6 sm:p-8 space-y-5">
                <h2 className="font-display text-2xl font-semibold text-[#141418] pb-3 border-b border-[#141418]/10">
                  3. Payment
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#C9A45C] bg-[#141418] text-[#F5F2EB]'
                        : 'border-[#141418]/15 bg-[#FAF8F4] text-[#141418]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-sm">Cash on Delivery</span>
                      <Banknote className="w-4 h-4 text-[#C9A45C]" />
                    </div>
                    <p
                      className={`text-xs ${
                        paymentMethod === 'cod' ? 'text-[#B9B2A6]' : 'text-[#6A6359]'
                      }`}
                    >
                      Pay in Iraqi Dinar (IQD) upon doorstep arrival.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border text-left transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#C9A45C] bg-[#141418] text-[#F5F2EB]'
                        : 'border-[#141418]/15 bg-[#FAF8F4] text-[#141418]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-semibold text-sm">Online Card Payment</span>
                      <CreditCard className="w-4 h-4 text-[#C9A45C]" />
                    </div>
                    <p
                      className={`text-xs ${
                        paymentMethod === 'card' ? 'text-[#B9B2A6]' : 'text-[#6A6359]'
                      }`}
                    >
                      Visa, Mastercard & QiCard gateway ready.
                    </p>
                  </button>
                </div>

                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="sm:col-span-3 space-y-1">
                      <label htmlFor="co-card-number" className="block text-[11px] uppercase tracking-wider text-[#6A6359]">
                        Card Number
                      </label>
                      <input
                        id="co-card-number"
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full min-h-[42px] bg-[#FAF8F4] border border-[#141418]/15 px-3 py-2 text-sm tabular-nums"
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <label htmlFor="co-card-exp" className="block text-[11px] uppercase tracking-wider text-[#6A6359]">
                        Expiry
                      </label>
                      <input
                        id="co-card-exp"
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full min-h-[42px] bg-[#FAF8F4] border border-[#141418]/15 px-3 py-2 text-sm tabular-nums"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="co-card-cvc" className="block text-[11px] uppercase tracking-wider text-[#6A6359]">
                        CVC
                      </label>
                      <input
                        id="co-card-cvc"
                        type="text"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full min-h-[42px] bg-[#FAF8F4] border border-[#141418]/15 px-3 py-2 text-sm tabular-nums"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-5 bg-[#141418] text-[#F5F2EB] p-6 sm:p-8 border border-white/10 lg:sticky lg:top-24 space-y-6">
              <h2 className="font-display text-2xl font-semibold pb-3 border-b border-white/10">
                Order Summary
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const p = perfumes.find((perf) => perf.id === item.productId);
                  if (!p) return null;
                  const { priceIQD } = resolveSizePrice(p, item.size);
                  return (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center gap-3.5"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        referrerPolicy="no-referrer"
                        className="w-14 h-16 object-cover bg-[#1B1B21] border border-white/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-base font-semibold truncate">{p.name}</p>
                        <p className="text-xs text-[#A59F94] tabular-nums">
                          {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="text-sm font-medium text-[#E2C588] tabular-nums shrink-0">
                        {formatIQD(priceIQD * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#A59F94]">
                  <span>Subtotal</span>
                  <span className="text-[#F5F2EB] tabular-nums">{formatIQD(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#A59F94]">
                  <span>Courier to {cityInfo.name}</span>
                  <span className="text-[#F5F2EB] tabular-nums">
                    {deliveryFee === 0 ? 'Complimentary' : formatIQD(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-[#A59F94]">
                  <span>Estimated Window</span>
                  <span className="text-[#C9A45C]">{cityInfo.estimatedTime}</span>
                </div>
                <div className="pt-3 border-t border-white/10 flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span className="text-[#E2C588] text-xl tabular-nums">{formatIQD(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full min-h-[50px] bg-[#C9A45C] hover:bg-[#DFBE7D] text-[#0B0B0D] text-xs font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer"
              >
                Place Order
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-[#888278]">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C]" />
                <span>Insured luxury packaging · Pay on inspection available</span>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  );
}
