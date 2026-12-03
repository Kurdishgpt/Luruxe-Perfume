import { useMemo, useState } from 'react';
import { ArrowRight, Check, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { FRAGRANCE_FAMILIES, formatIQD } from '../data/perfumes';
import { useStore } from '../context/StoreContext';
import { FragranceFamily, GenderCategory } from '../types/perfume';

interface FragranceFinderProps {
  standalone?: boolean;
}

export function FragranceFinder({ standalone = false }: FragranceFinderProps) {
  const { perfumes, navigate, addToCart } = useStore();
  const [selectedFamily, setSelectedFamily] = useState<FragranceFamily | null>(null);
  const [selectedAudience, setSelectedAudience] = useState<GenderCategory | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const recommendations = useMemo(() => {
    if (!selectedFamily || !selectedAudience) return [];

    const scored = perfumes.map((p) => {
      let score = 0;
      if (p.specs.family === selectedFamily) score += 50;
      const allNotes = [...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(' ')
        .toLowerCase();
      if (allNotes.includes(selectedFamily.toLowerCase())) score += 25;
      if (selectedFamily === 'Oriental' && (allNotes.includes('amber') || allNotes.includes('oud'))) {
        score += 20;
      }
      if (selectedFamily === 'Sweet' && allNotes.includes('vanilla')) score += 20;
      if (selectedFamily === 'Citrus' && (allNotes.includes('bergamot') || allNotes.includes('citrus') || allNotes.includes('lemon'))) {
        score += 20;
      }
      if (selectedFamily === 'Woody' && (allNotes.includes('cedar') || allNotes.includes('sandalwood') || allNotes.includes('wood'))) {
        score += 20;
      }
      if (p.category === selectedAudience) score += 35;
      else if (p.category === 'Unisex') score += 18;
      return { perfume: p, score };
    });

    return scored
      .sort((a, b) => b.score - a.score || b.perfume.rating - a.perfume.rating)
      .slice(0, 3)
      .map((item) => item.perfume);
  }, [perfumes, selectedFamily, selectedAudience]);

  const handleSelectFamily = (family: FragranceFamily) => {
    setSelectedFamily(family);
    setStep(2);
  };

  const handleSelectAudience = (audience: GenderCategory) => {
    setSelectedAudience(audience);
    setStep(3);
  };

  const handleReset = () => {
    setSelectedFamily(null);
    setSelectedAudience(null);
    setStep(1);
  };

  return (
    <section
      id="fragrance-finder"
      className={`bg-[#F7F3EC] text-[#141418] ${
        standalone ? 'pt-28 pb-20 min-h-[82vh]' : 'py-20 lg:py-24'
      } border-y border-[#141418]/10`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#9A7836]">
            Personal Scent Consultation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141418] text-balance">
            Find Your Perfect Fragrance
          </h2>
          <p className="text-sm sm:text-base text-[#5A534A] leading-relaxed">
            Answer two brief questions to receive curated Luruxe Atelier pairings tailored to your olfactory preference.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-3 sm:gap-6 mb-10 text-xs tracking-wider uppercase">
          {[
            { num: 1, label: 'Scent Profile' },
            { num: 2, label: 'Recipient' },
            { num: 3, label: 'Curated Pairings' },
          ].map((s) => {
            const active = step === s.num;
            const completed = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num === 1) setStep(1);
                  if (s.num === 2 && selectedFamily) setStep(2);
                  if (s.num === 3 && selectedFamily && selectedAudience) setStep(3);
                }}
                className={`flex items-center gap-2 py-2 px-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#141418] font-semibold border-b border-[#9A7836]'
                    : completed
                    ? 'text-[#9A7836]'
                    : 'text-[#8B8378]'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-full text-[11px] flex items-center justify-center tabular-nums ${
                    active
                      ? 'bg-[#141418] text-[#F5F2EB]'
                      : completed
                      ? 'bg-[#C9A45C] text-[#0B0B0D]'
                      : 'border border-[#141418]/20 text-[#8B8378]'
                  }`}
                >
                  {completed ? <Check className="w-3.5 h-3.5" /> : s.num}
                </span>
                <span className="hidden sm:inline">{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Step 1: Scent Family */}
        {step === 1 && (
          <div className="space-y-6">
            <h3 className="font-display text-2xl sm:text-3xl text-center text-[#141418]">
              What type of fragrance do you prefer?
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {FRAGRANCE_FAMILIES.map((family) => {
                const isSelected = selectedFamily === family.id;
                return (
                  <button
                    key={family.id}
                    type="button"
                    onClick={() => handleSelectFamily(family.id)}
                    className={`group text-left p-5 border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#141418] text-[#F5F2EB] border-[#C9A45C]'
                        : 'bg-white text-[#141418] border-[#141418]/12 hover:border-[#C9A45C] hover:-translate-y-0.5'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-2xl font-semibold">{family.label}</span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${
                          isSelected ? 'text-[#C9A45C]' : 'text-[#9A7836]'
                        }`}
                      />
                    </div>
                    <p
                      className={`text-xs mb-1.5 ${
                        isSelected ? 'text-[#D6B46C]' : 'text-[#8D6F34]'
                      }`}
                    >
                      {family.mood}
                    </p>
                    <p
                      className={`text-xs ${
                        isSelected ? 'text-[#B9B2A6]' : 'text-[#6A6359]'
                      }`}
                    >
                      {family.notesPreview}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Audience */}
        {step === 2 && (
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-1">
              <p className="text-xs uppercase tracking-widest text-[#9A7836]">
                Selected Profile · {selectedFamily}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#141418]">
                Who is the fragrance for?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(
                [
                  {
                    gender: 'Men',
                    desc: 'Structured woody, fresh, and smoked amber blends.',
                  },
                  {
                    gender: 'Women',
                    desc: 'Luminous floral, silk vanilla, and warm musk compositions.',
                  },
                  {
                    gender: 'Unisex',
                    desc: 'Artisanal oud, saffron, and leather creations for all.',
                  },
                ] as const
              ).map((option) => (
                <button
                  key={option.gender}
                  type="button"
                  onClick={() => handleSelectAudience(option.gender)}
                  className="group bg-white border border-[#141418]/12 hover:border-[#C9A45C] hover:bg-[#141418] hover:text-[#F5F2EB] p-7 text-left transition-all duration-200 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-3xl font-semibold">{option.gender}</span>
                    <ArrowRight className="w-4 h-4 text-[#C9A45C] transition-transform group-hover:translate-x-1" />
                  </div>
                  <p className="text-xs text-[#6A6359] group-hover:text-[#B9B2A6] leading-relaxed">
                    {option.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs uppercase tracking-wider text-[#6A6359] hover:text-[#141418] underline underline-offset-4 cursor-pointer"
              >
                ← Change Fragrance Profile
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Recommendations */}
        {step === 3 && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#141418]/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#9A7836] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    Matched for {selectedAudience} · {selectedFamily} Accord
                  </span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141418] mt-1">
                  Your Recommended Signatures
                </h3>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#141418]/20 text-xs font-semibold tracking-wider uppercase text-[#141418] hover:border-[#141418] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Consultation</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendations.map((perfume, idx) => (
                <div
                  key={perfume.id}
                  className="bg-white border border-[#141418]/10 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div
                      onClick={() => navigate('product', { productSlug: perfume.slug })}
                      className="relative aspect-[4/3] overflow-hidden bg-[#141418] cursor-pointer"
                    >
                      <img
                        src={perfume.image}
                        alt={perfume.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-[#0B0B0D]/90 px-2.5 py-1 text-[10px] tracking-widest uppercase text-[#C9A45C]">
                        {idx === 0 ? 'Top Match' : `Pairing 0${idx + 1}`}
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-[11px] uppercase tracking-wider text-[#6A6359]">
                        {perfume.brand} · {perfume.category} · {perfume.specs.family}
                      </div>
                      <h4
                        onClick={() => navigate('product', { productSlug: perfume.slug })}
                        className="font-display text-2xl font-semibold text-[#141418] hover:text-[#9A7836] cursor-pointer"
                      >
                        {perfume.name}
                      </h4>
                      <p className="text-xs text-[#5A534A] leading-relaxed">
                        {perfume.description}
                      </p>
                      <p className="text-xs text-[#8D6F34] pt-1">
                        Key Notes: {perfume.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#141418]/10 flex items-center justify-between gap-3">
                    <span className="text-base font-semibold text-[#141418] tabular-nums">
                      {formatIQD(perfume.priceIQD)}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('product', { productSlug: perfume.slug })}
                        className="px-3 py-2 border border-[#141418]/20 text-xs font-medium text-[#141418] hover:border-[#141418] transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(perfume.id, '50ml', 1, true)}
                        className="px-3.5 py-2 bg-[#141418] hover:bg-[#C9A45C] text-[#F5F2EB] hover:text-[#0B0B0D] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
