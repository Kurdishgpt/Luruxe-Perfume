import { Check, Clock, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { IRAQ_DELIVERY_CITIES, formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';

export function DeliveryIraqSection() {
  const { selectedCity, setSelectedCity, showToast } = useStore();
  const activeCity =
    IRAQ_DELIVERY_CITIES.find((c) => c.name === selectedCity) ?? IRAQ_DELIVERY_CITIES[0];

  const handleSelectCity = (cityName: string) => {
    setSelectedCity(cityName);
    showToast(`Delivery estimator updated for ${cityName}`);
  };

  return (
    <section id="delivery-iraq" className="bg-[#0B0B0D] text-[#F5F2EB] py-20 lg:py-24 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clean Stylized Map of Kurdistan & Iraq */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#141418] border border-white/10 p-6 sm:p-8 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C9A45C]">
                    Regional Logistics Network
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                    Kurdistan Region & Iraq Coverage
                  </h3>
                </div>
                <span className="text-xs text-[#A59F94]">7 Express Hubs</span>
              </div>

              {/* Clean architectural SVG map silhouette */}
              <div className="relative aspect-[4/3] w-full bg-[#0E0E12] border border-white/5 overflow-hidden">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  aria-label="Interactive delivery map of Kurdistan Region and Iraq"
                >
                  {/* Subtle coordinate grid */}
                  <defs>
                    <pattern id="lux-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path
                        d="M 10 0 L 0 0 0 10"
                        fill="none"
                        stroke="rgba(255,255,255,0.035)"
                        strokeWidth="0.3"
                      />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#lux-grid)" />

                  {/* Stylized Iraq landmass outline */}
                  <path
                    d="M27,11 L38,8 L52,11 L65,20 L66,30 L60,39 L67,54 L77,72 L79,86 L68,89 L52,79 L32,68 L17,53 L20,38 L24,23 Z"
                    fill="#18181F"
                    stroke="rgba(201,164,92,0.35)"
                    strokeWidth="0.6"
                  />

                  {/* Kurdistan Region north highlight zone */}
                  <path
                    d="M26,12 L38,9 L52,12 L64,21 L64,31 L53,36 L40,30 L28,22 Z"
                    fill="rgba(201,164,92,0.09)"
                    stroke="rgba(201,164,92,0.45)"
                    strokeWidth="0.45"
                    strokeDasharray="1.5 1"
                  />

                  {/* Route lines from Erbil Boutique Hub */}
                  {IRAQ_DELIVERY_CITIES.filter((c) => c.name !== 'Erbil').map((city) => {
                    const erbil = IRAQ_DELIVERY_CITIES[0];
                    const isActive = city.name === activeCity.name;
                    return (
                      <line
                        key={city.name}
                        x1={erbil.mapX}
                        y1={erbil.mapY}
                        x2={city.mapX}
                        y2={city.mapY}
                        stroke={isActive ? '#C9A45C' : 'rgba(255,255,255,0.14)'}
                        strokeWidth={isActive ? '0.75' : '0.35'}
                        strokeDasharray={isActive ? 'none' : '1.2 1.2'}
                      />
                    );
                  })}
                </svg>

                {/* Interactive city pins */}
                {IRAQ_DELIVERY_CITIES.map((city) => {
                  const isActive = city.name === activeCity.name;
                  return (
                    <button
                      key={city.name}
                      type="button"
                      onClick={() => handleSelectCity(city.name)}
                      style={{ left: `${city.mapX}%`, top: `${city.mapY}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 cursor-pointer focus:outline-none"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full border transition-all ${
                          isActive
                            ? 'bg-[#C9A45C] border-[#F5F2EB] scale-125 shadow-[0_0_16px_rgba(201,164,92,0.8)]'
                            : 'bg-[#141418] border-[#C9A45C]/70 group-hover:bg-[#C9A45C]'
                        }`}
                      />
                      <span
                        className={`px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                            : 'bg-[#0B0B0D]/85 text-[#E7E2D8] border border-white/10 group-hover:border-[#C9A45C]'
                        }`}
                      >
                        {city.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A59F94]">
                <span>Kurdistan Region · Same & Next Day</span>
                <span>Federal Iraq · 1–3 Business Days</span>
              </div>
            </div>
          </div>

          {/* Right: City Selector & Delivery Estimator */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#C9A45C]">
                Direct Boutique Courier
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F5F2EB] text-balance">
                Delivered With Care Across Iraq & Kurdistan
              </h2>
              <p className="text-sm sm:text-base text-[#A59F94] leading-relaxed">
                Every Luruxe flacon travels in temperature-shielded luxury gift packaging with Cash on Delivery available to your doorstep.
              </p>
            </div>

            {/* City Selector Pills (Interactive Filter Controls) */}
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-wider text-[#A59F94]">
                Select Your Delivery City
              </p>
              <div className="flex flex-wrap gap-2">
                {IRAQ_DELIVERY_CITIES.map((city) => {
                  const active = city.name === activeCity.name;
                  return (
                    <button
                      key={city.name}
                      type="button"
                      onClick={() => handleSelectCity(city.name)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#C9A45C] text-[#0B0B0D] font-semibold'
                          : 'bg-[#141418] text-[#E7E2D8] border border-white/12 hover:border-[#C9A45C]'
                      }`}
                    >
                      {city.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active City Delivery Summary */}
            <div className="bg-[#141418] border border-white/10 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[#C9A45C] uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeCity.region}</span>
                  </div>
                  <h4 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                    {activeCity.name} Delivery Details
                  </h4>
                  <p className="text-xs text-[#A59F94]">{activeCity.hubNote}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#A59F94]">Courier Fee</p>
                  <p className="text-lg font-semibold text-[#C9A45C] tabular-nums">
                    {formatIQD(activeCity.feeIQD)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F5F2EB] font-medium">Estimated Arrival</p>
                    <p className="text-[#A59F94]">{activeCity.estimatedTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Truck className="w-4 h-4 text-[#C9A45C] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F5F2EB] font-medium">Complimentary Delivery</p>
                    <p className="text-[#A59F94] tabular-nums">
                      Orders above {formatIQD(activeCity.freeThresholdIQD)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-[#B9B2A6]">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C] shrink-0" />
                <span>Pay cash to our courier upon inspection, or pay securely by card at checkout.</span>
                <Check className="w-3.5 h-3.5 text-[#C9A45C] ml-auto shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
