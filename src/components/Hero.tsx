import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, ChevronLeft, Sprout } from 'lucide-react';

export const Hero: React.FC<{ onOpenLearnMore?: () => void }> = ({ onOpenLearnMore }) => {
  const {
    setCurrentPage,
    siteVisuals,
    seedlingPrices,
    activeSiteContent,
    resolveSectionImages,
    imageCollections
  } = useApp();

  const [currentSlide, setCurrentSlide] = useState(0);

  const visibleSlides = (activeSiteContent.heroSlides || []).filter((s) => s.visible);
  const slides =
    visibleSlides.length > 0
      ? visibleSlides
      : [
          {
            id: 'fallback-1',
            eyebrow: activeSiteContent.heroEyebrow,
            headlineTop: activeSiteContent.heroHeadline,
            headlineBottom: '',
            subtitle: activeSiteContent.heroSubheadline,
            ctaLabel: activeSiteContent.heroPrimaryCtaLabel,
            ctaPage: 'services' as const,
            imageUrl: siteVisuals?.hero_main?.imageUrl || '/granoo-hero-field.jpg',
            visible: true
          }
        ];

  const heroCollection = imageCollections.find((c) => c.sectionKey === 'hero_gallery');
  const resolvedHeroImages = resolveSectionImages('hero_gallery', [
    siteVisuals?.hero_main?.imageUrl || '/granoo-hero-field.jpg'
  ]);

  // Automatic rotation when collection mode === 'slideshow'
  useEffect(() => {
    if (heroCollection?.mode !== 'slideshow' || slides.length <= 1) return;
    const ms = Math.max(2500, heroCollection.intervalMs || 4800);
    const id = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, ms);
    return () => window.clearInterval(id);
  }, [heroCollection?.mode, heroCollection?.intervalMs, slides.length]);

  const safeIndex = currentSlide % slides.length;
  const activeSlide = slides[safeIndex];

  // Keep the former homepage hero image (/granoo-hero-field.jpg) on Slide 1 by default
  const collectionBg =
    resolvedHeroImages[safeIndex % Math.max(1, resolvedHeroImages.length)]?.url;
  const heroImage =
    activeSlide.imageUrl ||
    (heroCollection?.enabled && collectionBg) ||
    siteVisuals?.hero_main?.imageUrl ||
    '/granoo-hero-field.jpg';

  const heroFocal = resolvedHeroImages[safeIndex % Math.max(1, resolvedHeroImages.length)]?.focalPoint;
  const currency = activeSiteContent.currencySymbol || '₦';

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev <= 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev >= slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[580px] lg:min-h-[650px] flex items-center bg-[#042f20] overflow-hidden select-none">
      {/* Background Former Hero Agricultural Visual */}
      <img
        src={heroImage}
        alt={activeSlide.headlineTop || 'Luke Chukwunta International'}
        fetchPriority="high"
        decoding="async"
        className="hero-img absolute inset-0 w-full h-full object-cover transition-all duration-700 select-none"
        style={{
          objectPosition: heroFocal ? `${heroFocal.x}% ${heroFocal.y}%` : '50% 50%'
        }}
        data-hero="true"
      />

      {/* Atmospheric Deep Emerald Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#022015]/92 via-[#042f20]/75 to-[#042f20]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#022015]/80 via-transparent to-black/25" />

      {/* Main Hero Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Eyebrow, 56px H1, Subheadline & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-[#cca159]/45 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#cca159] animate-pulse shrink-0" />
              <span className="typo-eyebrow text-[#f2cb63]">
                {activeSlide.eyebrow || activeSiteContent.heroEyebrow}
              </span>
            </div>

            <h1 className="typo-hero-h1 text-white mb-4 max-w-[18ch] drop-shadow-sm">
              <span className="block text-white">
                {activeSlide.headlineTop || activeSiteContent.heroHeadline}
              </span>
              {activeSlide.headlineBottom && (
                <span className="text-[#cca159] block mt-1">
                  {activeSlide.headlineBottom}
                </span>
              )}
            </h1>

            <p className="typo-hero-desc text-emerald-50/95 max-w-xl mb-7 drop-shadow-xs">
              {activeSlide.subtitle || activeSiteContent.heroSubheadline}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => setCurrentPage(activeSlide.ctaPage || 'products')}
                className="inline-flex items-center gap-2 bg-[#cca159] hover:bg-white text-slate-950 typo-btn px-6 py-3.5 rounded-xl shadow-lg transition-all duration-200 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{activeSlide.ctaLabel || activeSiteContent.heroPrimaryCtaLabel}</span>
                <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setCurrentPage('fertilizer')}
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md text-white typo-btn px-6 py-3.5 rounded-xl border border-white/30 transition-all duration-200 cursor-pointer"
              >
                <span>Fertilizer &amp; Farm Store</span>
                <ChevronRight className="w-4 h-4 text-[#cca159]" />
              </button>
            </div>
          </div>

          {/* Right Column: Slide Switcher & Live Tenera Seedling Price Card */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end w-full">
            <div className="w-full max-w-[430px] bg-slate-950/65 backdrop-blur-xl border border-white/20 rounded-2xl p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-[#cca159] shrink-0" />
                  <span className="typo-caption font-bold text-amber-200 uppercase tracking-wider">
                    Showcase {safeIndex + 1} / {slides.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Synced Live Seedling Rates Card */}
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 mb-4 space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="typo-caption text-emerald-200 font-semibold">
                      F1 Hybrid Tenera Seedlings
                    </div>
                    <div className="typo-card-title text-white tabular-nums mt-0.5">
                      {currency}{seedlingPrices.threeMonth.toLocaleString()} – {currency}{seedlingPrices.oneYear.toLocaleString()}
                    </div>
                  </div>
                  <button
                    onClick={() => setCurrentPage('agriculture')}
                    className="px-3.5 py-2 rounded-lg bg-[#cca159] hover:bg-amber-300 text-slate-950 typo-caption font-bold cursor-pointer transition-colors shrink-0"
                  >
                    Order Seedlings
                  </button>
                </div>

                <div className="grid grid-cols-4 gap-1.5 pt-2 border-t border-white/15 text-center typo-caption">
                  <div className="bg-black/25 rounded-lg py-1.5 px-1">
                    <div className="text-[10px] text-emerald-200">1-Mo</div>
                    <div className="font-bold text-white truncate">
                      {seedlingPrices.oneMonth ? `${currency}${seedlingPrices.oneMonth.toLocaleString()}` : 'Enquiry'}
                    </div>
                  </div>
                  <div className="bg-black/25 rounded-lg py-1.5 px-1">
                    <div className="text-[10px] text-emerald-200">3-Mo</div>
                    <div className="font-bold text-[#cca159] tabular-nums">
                      {currency}{seedlingPrices.threeMonth.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-black/25 rounded-lg py-1.5 px-1">
                    <div className="text-[10px] text-emerald-200">8-Mo</div>
                    <div className="font-bold text-[#cca159] tabular-nums">
                      {currency}{seedlingPrices.eightMonth.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-black/25 rounded-lg py-1.5 px-1">
                    <div className="text-[10px] text-emerald-200">1-Yr</div>
                    <div className="font-bold text-[#cca159] tabular-nums">
                      {currency}{seedlingPrices.oneYear.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={() => {
                    if (onOpenLearnMore) onOpenLearnMore();
                    else setCurrentPage('about');
                  }}
                  className="inline-flex items-center gap-1.5 typo-nav text-white hover:text-[#cca159] transition-colors cursor-pointer group focus:outline-none"
                >
                  <span>Explore Vision</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                {/* Indicator Dots */}
                <div className="flex items-center gap-1.5">
                  {slides.map((sl, idx) => (
                    <button
                      key={sl.id}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        safeIndex === idx ? 'w-6 bg-[#cca159]' : 'w-1.5 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
