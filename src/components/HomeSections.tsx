import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ThematicArea } from '../types';
import { initialThematicAreas, initialPartners } from '../data/initialData';
import {
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  X,
  Calculator,
  ShoppingBag
} from 'lucide-react';

export const HomeSections: React.FC = () => {
  const {
    news,
    setCurrentPage,
    thematicAreas,
    setPaymentModalItem,
    seedlingPrices,
    activeSiteContent,
    resolveSectionImages,
    imageCollections,
    cmsPrices,
    fertilizers,
    bankDetails,
    impactStats
  } = useApp();

  const activeThematicAreas = thematicAreas && thematicAreas.length > 0 ? thematicAreas : initialThematicAreas;
  const currency = activeSiteContent.currencySymbol || '₦';
  const pubSections = activeSiteContent.publishedSections;
  const waClean = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
  const waDisplay = waClean.startsWith('234') ? `0${waClean.slice(3)}` : waClean;

  // Resolve configurable image pools (Respects Admin Random / Manual / Slideshow / Fixed settings)
  const overviewGallery = resolveSectionImages('agro_farm_gallery', ['/images/gallery/IMG_0189.jpg']);
  const programmeBannerImages = resolveSectionImages('programme_banners', [
    activeSiteContent.featuredBannerImage || '/images/gallery/IMG_0186.jpg'
  ]);
  const featuredShowcaseImages = resolveSectionImages('featured_projects', [
    '/images/gallery/IMG_0177.jpg',
    '/images/gallery/IMG_0186.jpg',
    '/images/gallery/IMG_0188.jpg',
    '/images/gallery/IMG_0190.jpg'
  ]);
  const farmerStoryImages = resolveSectionImages('farmer_stories', [
    '/images/gallery/IMG_0183.jpg',
    '/images/gallery/IMG_0189.jpg',
    '/images/gallery/IMG_0190.jpg'
  ]);
  const thematicGalleryImages = resolveSectionImages('thematic_gallery', []);
  const thematicCollectionEnabled = Boolean(
    imageCollections.find((c) => c.sectionKey === 'thematic_gallery')?.enabled &&
      thematicGalleryImages.length > 0
  );

  // Auto-scrolling Six Thematic Areas Carousel State
  const thematicScrollRef = useRef<HTMLDivElement>(null);
  const [isThematicHovered, setIsThematicHovered] = useState(false);

  // Conference Registration Modal
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [eventRegistered, setEventRegistered] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regOrg, setRegOrg] = useState('');
  const [regMode, setRegMode] = useState<'physical' | 'virtual'>('physical');

  // Executive Statement Modal
  const [statementModalOpen, setStatementModalOpen] = useState(false);

  // Thematic Area Selected Modal
  const [selectedThematic, setSelectedThematic] = useState<ThematicArea | null>(null);

  // Products Category / Slider
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [calcAmount, setCalcAmount] = useState(25000000); // 25M Naira
  const [calcTenure, setCalcTenure] = useState(36); // 36 months
  const [calcProduct, setCalcProduct] = useState('Solar Irrigation & Green Energy Credit');

  // Products scroll container
  const productsScrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logic for the Six Thematic Areas (continuously scrolls to left smoothly)
  useEffect(() => {
    const el = thematicScrollRef.current;
    if (!el) return;

    let animationFrameId: number;
    const scrollSpeed = 0.85; // Smooth continuous pixel speed

    const scrollStep = () => {
      if (!isThematicHovered && el) {
        el.scrollLeft += scrollSpeed;
        // Infinite wrap-around when halfway through duplicated array
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scrollStep);
    };

    animationFrameId = requestAnimationFrame(scrollStep);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isThematicHovered]);

  const scrollThematicManual = (direction: 'left' | 'right') => {
    if (thematicScrollRef.current) {
      thematicScrollRef.current.scrollBy({
        left: direction === 'left' ? -340 : 340,
        behavior: 'smooth'
      });
    }
  };

  // Resolve synced featured fertilizers (live with Admin Pricing & Fertilizer CMS)
  const featuredFertilizers = fertilizers.slice(0, 4).map((item) => {
    const cmsEntry = cmsPrices.find(
      (p) => p.linkedTarget === `fertilizer:${item.id}` || p.key === item.id
    );
    const effectivePrice =
      cmsEntry && cmsEntry.visible === false
        ? 0
        : cmsEntry && cmsEntry.amount !== null
        ? cmsEntry.amount
        : item.price;
    const priceHidden = cmsEntry ? !cmsEntry.visible || cmsEntry.amount === null : false;
    return {
      ...item,
      price: effectivePrice,
      priceHidden
    };
  });

  // Products Across Sectors (Concise 3 core pillars)
  const productList = [
    {
      id: 'prod-seedlings',
      name: 'F1 Hybrid Tenera Oil Palm Seedlings',
      tag: 'De LUKE Agro Palm Nursery',
      rate: `From ${currency}${seedlingPrices.threeMonth.toLocaleString()} / seedling`,
      tenure: '1-Mo, 3-Mo, 8-Mo & 1-Yr',
      desc: 'High-yielding certified Tenera seedlings conditioned under shaded nursery beds for early 3-year fruiting and thick oil mesocarp.',
      coverage: 'Supplied in Enugu State & nationwide dispatch across Nigeria.',
      image: '/images/gallery/IMG_0177.jpg'
    },
    {
      id: 'prod-fertilizer',
      name: 'Commercial Fertilizers & NPK Nutrition',
      tag: 'Soil Fertility Inputs',
      rate: 'Bulk & Single Bag Dispatch',
      tenure: '50 kg & 25 kg Bags',
      desc: 'Genuine Indorama Urea, Golden NPK, Masterchem 12:12:17 + MgO, Kieserite, and MOP Muriate of Potash.',
      coverage: 'Agronomic application rates tailored to oil palm, maize, cassava & rice.',
      image: '/images/gallery/IMG_0186.jpg'
    },
    {
      id: 'prod-digital',
      name: 'Books, Websites & Brand Identity',
      tag: 'Luke Chukwunta Creative Studio',
      rate: 'Custom Milestones',
      tenure: '2 – 5 Weeks Turnaround',
      desc: 'Ghostwriting, biographies, modern React corporate web platforms, SEO architecture, and brand logo identity systems.',
      coverage: 'Served clients across Nigeria, UK, US, India & Canada.',
      image: '/images/gallery/IMG_0188.jpg'
    }
  ];

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEventRegistered(true);
  };

  const calculateMonthlyPayment = () => {
    const annualRate = 0.09; // 9% subsidized rate
    const monthlyRate = annualRate / 12;
    const n = calcTenure;
    const payment = (calcAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    return Math.round(payment);
  };


  const activeWhoWeServe = (activeSiteContent.whoWeServe || []).filter((c) => c.visible !== false);
  const activeTestimonials = (activeSiteContent.testimonials || []).filter((t) => t.visible !== false);
  const visibleCmsPrices = cmsPrices.filter((p) => p.visible);

  return (
    <div className="w-full bg-white text-gray-900">

      {/* ========================================================
          INSTITUTIONAL OVERVIEW (BEFORE CEO)
          ======================================================== */}
      {pubSections.overview && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100">
          <div className="max-w-[1280px] mx-auto text-center">
            <span className="typo-eyebrow text-[#cca159] mb-2 block">
              {activeSiteContent.overviewEyebrow || 'NATIONAL AGRICULTURAL MANDATE'}
            </span>
            <h2 className="typo-h2 text-[#005930] mb-3 max-w-3xl mx-auto">
              {activeSiteContent.overviewHeading || 'Transforming the Agricultural Sector'}
            </h2>
            <p className="typo-body text-gray-700 max-w-2xl mx-auto mb-8">
              {activeSiteContent.overviewParagraph}
            </p>
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 max-w-4xl mx-auto group">
              <img
                src={overviewGallery[0]?.url || '/images/gallery/IMG_0189.jpg'}
                alt={overviewGallery[0]?.alt || 'De LUKE Ezeiji Agro Palm plantation and nursery groves'}
                loading="lazy"
                decoding="async"
                style={
                  overviewGallery[0]?.focalPoint
                    ? { objectPosition: `${overviewGallery[0].focalPoint.x}% ${overviewGallery[0].focalPoint.y}%` }
                    : undefined
                }
                className="w-full h-[220px] sm:h-[320px] lg:h-[360px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          FEATURED FERTILIZERS & SOIL NUTRITION SHOWCASE
          ======================================================== */}
      {featuredFertilizers.length > 0 && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-[#f8faf9] border-b border-gray-100">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="typo-eyebrow text-[#cca159] block mb-1.5">
                  AGRO PALM, INSECTICIDES &amp; SOIL STORE
                </span>
                <h2 className="typo-h2 text-[#005930]">
                  Featured Fertilizers &amp; Agro-Chemicals
                </h2>
                <p className="typo-secondary text-gray-600 max-w-2xl mt-1.5">
                  Authentic Indorama Urea, Golden NPK, Masterchem 12:12:17, Kieserite, Muriate of Potash (MOP), and crop protection insecticides. Orders route directly to {waDisplay}.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('fertilizer')}
                className="px-5 py-2.5 rounded-xl bg-[#005930] hover:bg-emerald-900 text-white typo-btn inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0 self-start md:self-end"
              >
                <span>View All {fertilizers.length} Products</span>
                <ArrowRight className="w-4 h-4 text-[#cca159]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredFertilizers.map((fert) => (
                <div
                  key={fert.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full bg-slate-50 border-b border-slate-100 p-2 overflow-hidden">
                      <img
                        src={fert.image}
                        alt={fert.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = '/agrotech_harvesting.jpg';
                        }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <div className="typo-caption font-semibold text-[#005930] uppercase tracking-wide">
                        {fert.category} &middot; {fert.bagWeight}
                      </div>
                      <h3 className="typo-card-title text-slate-900 line-clamp-2">
                        {fert.name}
                      </h3>
                      {fert.formula && (
                        <div className="typo-caption text-slate-500 font-mono">
                          {fert.formula}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="font-mono font-extrabold text-[#005930] text-lg tabular-nums">
                      {!fert.priceHidden && fert.price > 0
                        ? `${currency}${fert.price.toLocaleString()}`
                        : 'Enquiry'}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setPaymentModalItem({
                          title: `${fert.name} (${fert.bagWeight})`,
                          category: `Fertilizer · ${fert.category}`,
                          unitPrice: !fert.priceHidden && fert.price > 0 ? fert.price : undefined,
                          quantity: !fert.priceHidden && fert.price > 0 ? 1 : undefined,
                          price:
                            !fert.priceHidden && fert.price > 0
                              ? `${currency}${fert.price.toLocaleString()} / ${fert.bagWeight}`
                              : 'As Agreed / Quoted',
                          description: fert.description
                        })
                      }
                      className="px-3.5 py-2 rounded-lg bg-[#005930] hover:bg-emerald-900 text-white typo-caption font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#cca159]" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          MESSAGE FROM THE MANAGING DIRECTOR / CEO
          (Protected Portrait — Never Randomly Replaced)
          ======================================================== */}
      <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Column: Quote & Vision */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="typo-eyebrow text-[#cca159] mb-2 block">
                Leadership &amp; Enterprise Vision
              </span>

              <blockquote className="typo-h3 text-gray-900 mb-5">
                &ldquo;{activeSiteContent.ceoQuote}&rdquo;
              </blockquote>

              <div className="typo-caption font-bold text-[#cca159] tracking-widest uppercase mb-6 pb-4 border-b border-gray-200 w-full flex items-center flex-wrap gap-2">
                <span className="text-gray-400">—</span>
                <button
                  onClick={() => setStatementModalOpen(true)}
                  className="group/founder text-slate-900 hover:text-[#005930] transition-all cursor-pointer inline-flex items-center gap-1.5 focus:outline-none"
                >
                  <span className="text-base font-extrabold tracking-wider text-[#005930] group-hover/founder:underline decoration-amber-400 decoration-2 underline-offset-4">
                    {(activeSiteContent.ceoName || 'LUKE CHUKWUNTA').toUpperCase()}
                  </span>
                </button>
                <span className="text-slate-500 font-medium typo-caption">
                  &middot; {activeSiteContent.ceoTitle || 'FOUNDER & CEO, LUKE CHUKWUNTA INTERNATIONAL'}
                </span>
              </div>

              <h3 className="typo-h4 text-[#005930] mb-3">
                Turning Ideas Into Opportunities — Plant the Vision. Harvest the Future.
              </h3>

              <p className="typo-body text-gray-600 mb-6 max-w-2xl">
                {activeSiteContent.ceoBio} Supplying certified F1 Hybrid Tenera oil palm seedlings (1-mo, 3-mo at{' '}
                <strong className="tabular-nums">{currency}{seedlingPrices.threeMonth.toLocaleString()}</strong>, 8-mo at{' '}
                <strong className="tabular-nums">{currency}{seedlingPrices.eightMonth.toLocaleString()}</strong>, 1-yr at{' '}
                <strong className="tabular-nums">{currency}{seedlingPrices.oneYear.toLocaleString()}</strong>) nationwide alongside publishing, website engineering, and graphic design.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setStatementModalOpen(true)}
                  className="px-5 py-2.5 border-2 border-[#005930] bg-[#005930] hover:bg-white text-white hover:text-[#005930] typo-btn rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-sm"
                >
                  <span>Read Executive Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl transition-all duration-200 shadow-sm flex items-center gap-2"
                >
                  <span>WhatsApp: {waDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Protected Executive Portrait (Clean card footer, NO overlapping edge badge) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-white">
                <div className="bg-gradient-to-b from-[#eaf3f7] to-[#d2e7ee]">
                  <img
                    src="/luke_chukwunta_ceo.png"
                    alt={`${activeSiteContent.ceoName || 'Luke Chukwunta'} Founder and CEO`}
                    data-protected="true"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-cover max-h-[380px]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setStatementModalOpen(true)}
                  className="w-full bg-[#005930] hover:bg-emerald-950 text-white px-5 py-3.5 typo-caption font-semibold flex items-center justify-between gap-2 border-t-2 border-[#cca159] cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#cca159] shrink-0" />
                    <span>Founder &amp; CEO: <strong className="text-amber-200">{activeSiteContent.ceoName || 'Luke Chukwunta'}</strong></span>
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#cca159] shrink-0" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          FEATURED PROGRAMME / SUSTAINABILITY SHOWCASE
          ======================================================== */}
      {pubSections.featuredBanner && activeSiteContent.featuredBannerVisible !== false && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-[#f8faf9] border-b border-gray-100">
          <div className="max-w-[1280px] mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-5 bg-emerald-950 min-h-[240px] sm:min-h-[320px]">
                  <img
                    src={programmeBannerImages[0]?.url || activeSiteContent.featuredBannerImage || '/images/gallery/IMG_0186.jpg'}
                    alt={activeSiteContent.featuredBannerTitle || 'De LUKE Ezeiji Agro Palm nursery canopy complex'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <span className="typo-eyebrow text-[#cca159] mb-2">
                    {activeSiteContent.featuredBannerEyebrow}
                  </span>

                  <h3 className="typo-h3 text-[#005930] mb-3">
                    {activeSiteContent.featuredBannerTitle}
                  </h3>

                  <p className="typo-body text-gray-600 mb-5">
                    {activeSiteContent.featuredBannerDesc}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 mb-6 typo-caption font-semibold text-slate-700">
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#005930] px-3 py-1.5 rounded-lg border border-emerald-200">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Tue, 17th Nov, 2026</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#005930] px-3 py-1.5 rounded-lg border border-emerald-200">
                      <Clock className="w-3.5 h-3.5" />
                      <span>10:00 AM</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-[#005930] px-3 py-1.5 rounded-lg border border-emerald-200">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Enugu State &amp; Virtual</span>
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setEventRegistered(false);
                        setEventModalOpen(true);
                      }}
                      className="px-5 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl shadow-sm transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>Register / Join Event</span>
                      <ExternalLink className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setCurrentPage('agriculture')}
                      className="px-5 py-2.5 bg-white border border-[#005930] text-[#005930] hover:bg-emerald-50 typo-btn rounded-xl transition-colors cursor-pointer"
                    >
                      Order Nursery Stock
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          KEY STAKEHOLDERS — WHO WE SERVE
          ======================================================== */}
      {pubSections.whoWeServe && activeWhoWeServe.length > 0 && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-[#005930] text-white">
          <div className="max-w-[1280px] mx-auto">

            <div className="flex flex-col items-center text-center mb-10">
              <span className="typo-eyebrow text-emerald-200 mb-1.5">
                Key Stakeholders
              </span>
              <h2 className="typo-h2 text-white">
                Who We Serve
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {activeWhoWeServe.map((card, idx) => (
                <div
                  key={card.id || idx}
                  className="bg-white/10 rounded-2xl overflow-hidden border border-white/15 flex flex-col group hover:bg-white/15 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-black/40">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="typo-card-title text-white mb-2">
                        {card.title}
                      </h3>
                      <p className="typo-secondary text-white/80 line-clamp-3">
                        {card.text}
                      </p>
                    </div>

                    <button
                      onClick={() => setCurrentPage(card.targetPage || 'products')}
                      className="mt-4 inline-flex items-center gap-1.5 typo-label text-[#f2cb63] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* ========================================================
          OUR SIX THEMATIC AREAS
          ======================================================== */}
      {pubSections.thematicAreas && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100 overflow-hidden">
          <div className="max-w-[1280px] mx-auto">

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="typo-eyebrow text-[#cca159] block mb-1.5">
                  STRATEGIC DEVELOPMENT PILLARS
                </span>
                <h2 className="typo-h2 text-[#005930]">
                  Our Six Thematic Areas
                </h2>
                <p className="typo-body text-gray-600 max-w-2xl mt-1.5">
                  Strategic developmental pillars guiding our agribusiness nurseries, publishing studio, and enterprise solutions.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  onClick={() => scrollThematicManual('left')}
                  className="w-9 h-9 rounded-full border border-gray-300 bg-white hover:bg-[#005930] hover:text-white text-gray-700 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => scrollThematicManual('right')}
                  className="w-9 h-9 rounded-full border border-gray-300 bg-white hover:bg-[#005930] hover:text-white text-gray-700 flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={thematicScrollRef}
              onMouseEnter={() => setIsThematicHovered(true)}
              onMouseLeave={() => setIsThematicHovered(false)}
              className="flex gap-5 overflow-x-auto scrollbar-none scroll-smooth pb-3 cursor-grab active:cursor-grabbing select-none"
            >
              {[...activeThematicAreas, ...activeThematicAreas].map((area, idx) => {
                const displayDesc = area.desc || area.description || '';
                const displayStats = area.stats || area.subtitle || '';
                const cardImage = thematicCollectionEnabled
                  ? thematicGalleryImages[idx % thematicGalleryImages.length]?.url || area.image
                  : area.image;
                return (
                  <div
                    key={`${area.id}-${idx}`}
                    onClick={() => setSelectedThematic({ ...area, image: cardImage })}
                    className="w-[270px] sm:w-[300px] shrink-0 rounded-2xl overflow-hidden border border-gray-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col group cursor-pointer bg-white"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                      <img
                        src={cardImage}
                        alt={area.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-4 sm:p-5 bg-[#eaf3f7] flex-1 flex flex-col justify-between border-t border-cyan-100">
                      <div>
                        <span className="typo-caption uppercase tracking-wider font-bold text-[#005930] block mb-1">
                          Thematic Pillar
                        </span>
                        <h3 className="typo-card-title text-slate-900 mb-1.5 group-hover:text-[#005930] transition-colors">
                          {area.title}
                        </h3>
                        <p className="typo-secondary text-gray-700 mb-3 line-clamp-3">
                          {displayDesc}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-cyan-200/60 flex items-center justify-between gap-2">
                        <span className="typo-caption font-semibold text-cyan-800 line-clamp-1">
                          {displayStats.includes('·') ? displayStats.split('·')[0] : displayStats}
                        </span>
                        <span className="typo-caption font-bold text-[#005930] flex items-center gap-1 shrink-0">
                          Details <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>
      )}

      {/* ========================================================
          OUR PRODUCTS ACROSS SECTORS & LIVE PRICING SHOWCASE
          ======================================================== */}
      {pubSections.productsAcrossSectors && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-[#0097b2] text-white">
          <div className="max-w-[1280px] mx-auto">

            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="typo-h2 text-white">
                  Our Products &amp; Services Across Sectors
                </h2>
                <p className="typo-body text-white/90 max-w-2xl mt-2">
                  Certified Tenera oil palm seedlings, granular NPK fertilizers, and creative digital packages synced directly with Admin pricing.
                </p>
              </div>
            </div>

            <div
              ref={productsScrollRef}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {productList.map((prod, idx) => (
                <div
                  key={prod.id || idx}
                  className="bg-white text-gray-900 rounded-2xl p-6 shadow-md flex flex-col justify-between border border-white/20"
                >
                  <div>
                    <div className="aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-gray-100">
                      <img
                        src={featuredShowcaseImages[idx % Math.max(1, featuredShowcaseImages.length)]?.url || prod.image}
                        alt={prod.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="typo-caption font-bold text-[#00738a] uppercase tracking-wider mb-1">
                      {prod.tag}
                    </div>
                    <h3 className="typo-card-title text-gray-900 mb-2">
                      {prod.name}
                    </h3>
                    <p className="typo-secondary text-gray-600 mb-4 line-clamp-3">
                      {prod.desc}
                    </p>

                    <div className="space-y-1.5 py-3 border-t border-b border-gray-100 typo-caption text-gray-700">
                      <div className="flex justify-between gap-2">
                        <span className="text-gray-500 font-medium">Rate / Plan:</span>
                        <span className="font-bold text-[#005930] tabular-nums">{prod.rate}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-gray-500 font-medium">Delivery / Timeline:</span>
                        <span className="font-semibold">{prod.tenure}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex items-center gap-2.5">
                    <button
                      onClick={() => {
                        setPaymentModalItem({
                          title: prod.name,
                          category: prod.tag,
                          price: prod.rate,
                          description: `${prod.desc} (${prod.coverage})`
                        });
                      }}
                      className="flex-1 py-2.5 bg-[#005930] hover:bg-[#004726] text-white typo-btn rounded-xl transition-colors text-center cursor-pointer shadow-xs"
                    >
                      Buy / Order Now
                    </button>
                    <button
                      onClick={() => {
                        setCalcProduct(prod.name);
                        setCalculatorOpen(true);
                      }}
                      className="py-2.5 px-3 border border-[#005930] text-[#005930] hover:bg-gray-50 typo-caption font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      Calculate
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Published Rate Card (Synced directly with Admin Pricing Manager) */}
            {visibleCmsPrices.length > 0 && (
              <div className="mt-8 bg-white/10 rounded-2xl border border-white/20 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="typo-eyebrow text-amber-200 block">
                      Live Published Rate Card
                    </span>
                    <h3 className="typo-h4 text-white">
                      Seedlings, Fertilizers &amp; Service Packages
                    </h3>
                  </div>
                  <button
                    onClick={() => setCurrentPage('fertilizer')}
                    className="px-4 py-2 rounded-lg bg-white text-[#005930] hover:bg-emerald-50 typo-caption font-bold cursor-pointer transition-colors"
                  >
                    Visit Fertilizer Store &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {visibleCmsPrices.slice(0, 4).map((p) => (
                    <div
                      key={p.id}
                      onClick={() =>
                        setPaymentModalItem({
                          title: p.label,
                          category: p.category,
                          unitPrice: p.amount && p.amount > 0 ? p.amount : undefined,
                          quantity: p.amount && p.amount > 0 ? 1 : undefined,
                          price:
                            p.amount && p.amount > 0
                              ? `${currency}${p.amount.toLocaleString()} ${p.unitLabel}`
                              : 'Enquiry / Direct Quote',
                          description: p.description
                        })
                      }
                      className="bg-white text-slate-900 rounded-xl p-4 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <span className="typo-caption font-semibold text-[#005930] uppercase block mb-1">
                          {p.category}
                        </span>
                        <div className="typo-card-title text-slate-900 text-base line-clamp-1">
                          {p.label}
                        </div>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-100 flex items-baseline justify-between">
                        <span className="font-mono font-extrabold text-[#005930] text-lg tabular-nums">
                          {p.amount !== null && p.amount > 0
                            ? `${currency}${p.amount.toLocaleString()}`
                            : 'Enquiry'}
                        </span>
                        <span className="typo-caption text-slate-500">{p.unitLabel}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>
      )}

      {/* ========================================================
          NATIONAL ENTERPRISE IMPACT & STRATEGIC PARTNERS
          ======================================================== */}
      <section className="py-10 lg:py-12 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100">
        <div className="max-w-[1280px] mx-auto space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {impactStats.slice(0, 6).map((stat) => (
              <div
                key={stat.id}
                className="bg-[#f4f8f5] border border-emerald-900/10 rounded-xl p-4 text-center"
              >
                <div className="font-mono font-extrabold text-[#005930] text-xl sm:text-2xl tabular-nums">
                  {stat.prefix}
                  {stat.value.toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="typo-caption font-semibold text-slate-700 mt-1 line-clamp-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="typo-eyebrow text-[#cca159] shrink-0">
              Institutional &amp; Development Partners
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {initialPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 typo-caption font-bold text-slate-700 flex items-center gap-1.5"
                >
                  <span className="text-[#005930]">{partner.initials}</span>
                  <span className="text-slate-400">&middot;</span>
                  <span className="font-medium text-slate-600">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          FARMER & AUTHOR TESTIMONIALS
          ======================================================== */}
      {pubSections.testimonials && activeTestimonials.length > 0 && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-[#f8faf9] border-b border-gray-100">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <span className="typo-eyebrow text-[#cca159] block mb-1.5">
                  PROVEN FIELD &amp; CREATIVE IMPACT
                </span>
                <h2 className="typo-h2 text-[#005930]">
                  Farmer &amp; Client Success Stories
                </h2>
              </div>
              <button
                onClick={() => setCurrentPage('farmers')}
                className="typo-btn text-[#005930] hover:underline flex items-center gap-1.5 cursor-pointer"
              >
                <span>Join Partner Farmers</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {activeTestimonials.map((item, idx) => {
                const storyImg =
                  farmerStoryImages[idx % Math.max(1, farmerStoryImages.length)]?.url ||
                  item.image;
                return (
                  <div
                    key={item.id || idx}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs flex flex-col justify-between"
                  >
                    {storyImg && (
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                        <img
                          src={storyImg}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      {item.metrics && (
                        <div className="typo-caption font-semibold text-[#005930] uppercase tracking-wider">
                          {item.metrics}
                        </div>
                      )}
                      <p className="typo-secondary text-gray-700 italic leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="pt-3 border-t border-gray-100">
                        <div className="typo-card-title text-gray-900">{item.name}</div>
                        <div className="typo-caption text-[#005930] font-semibold">
                          {item.roleOrFarm} &middot; {item.location}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================
          NEWS & EVENTS
          ======================================================== */}
      {pubSections.newsMedia && (
        <section className="py-12 lg:py-16 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100">
          <div className="max-w-[1280px] mx-auto">

            {/* Section Heading: News & Events */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-3 border-b border-gray-200">
              <div>
                <h2 className="typo-h2 text-[#005930]">
                  News &amp; Events
                </h2>
                <p className="typo-secondary text-gray-600 mt-1">
                  Latest institutional updates, nursery dispatches, and regional field initiatives.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('resources')}
                className="mt-3 sm:mt-0 typo-btn text-[#005930] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>View All Releases</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Dynamic News Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {news.length > 0 && (
                <div
                  onClick={() => setCurrentPage('resources')}
                  className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group cursor-pointer"
                >
                  {news[0].image ? (
                    <div className="h-56 sm:h-64 overflow-hidden bg-gray-100">
                      <img
                        src={news[0].image}
                        alt={news[0].title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="bg-gradient-to-r from-[#005930] to-[#003820] text-white p-6 flex items-center justify-between">
                      <div>
                        <span className="typo-caption font-bold text-[#f2cb63] uppercase tracking-wider block mb-1">
                          {news[0].category}
                        </span>
                        <div className="typo-caption text-emerald-200">{news[0].date} &middot; {news[0].readTime}</div>
                      </div>
                      <div className="typo-caption text-[#cca159] font-mono uppercase tracking-wider font-semibold">
                        Official Release
                      </div>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="typo-caption text-gray-500 font-medium mb-2">
                        {news[0].category} &middot; {news[0].date}
                      </div>
                      <h3 className="typo-h4 text-gray-900 group-hover:text-[#005930] transition-colors mb-2.5">
                        {news[0].title}
                      </h3>
                      <p className="typo-secondary text-gray-600 line-clamp-3">
                        {news[0].excerpt || news[0].content}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="typo-caption font-semibold text-[#005930]">{news[0].readTime}</span>
                      <span className="typo-caption font-bold text-[#005930] flex items-center gap-1">
                        Read Story <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Side Secondary News Stack */}
              <div className="flex flex-col gap-4">
                {(news.slice(1, 3)).map((item, idx) => (
                  <div
                    key={item.id || idx}
                    onClick={() => setCurrentPage('resources')}
                    className="bg-[#f8faf9] rounded-2xl p-5 border border-gray-200 hover:shadow-sm transition-shadow group cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="typo-caption font-bold text-[#cca159] uppercase tracking-wider block">
                        {item.category}
                      </span>
                      <span className="typo-caption text-gray-400">{item.readTime || '3 min read'}</span>
                    </div>
                    <h4 className="typo-card-title text-gray-900 mb-1.5 group-hover:text-[#005930] transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <p className="typo-secondary text-gray-600 line-clamp-2">
                      {item.excerpt || item.content}
                    </p>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </section>
      )}

      {/* ========================================================
          INSTITUTIONAL CONTACT / BOTTOM CTA SECTION
          ======================================================== */}
      {pubSections.bottomCta && (
        <section className="py-12 px-4 sm:px-8 lg:px-14 bg-white border-b border-gray-100">
          <div className="max-w-[1100px] mx-auto bg-[#f4f8f5] border border-[#005930]/20 rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
            <div>
              <span className="typo-eyebrow text-[#cca159] mb-1.5 block">
                CONNECT WITH OUR INSTITUTION
              </span>
              <h3 className="typo-h3 text-[#005930] mb-1.5">
                {activeSiteContent.bottomCtaHeading || 'Ready to Turn Your Idea Into Lasting Enterprise?'}
              </h3>
              <p className="typo-secondary text-gray-600 max-w-xl">
                {activeSiteContent.bottomCtaSubheading ||
                  `Reach our team at ${activeSiteContent.contactAddress} or via WhatsApp on ${waDisplay} for orders and project briefs.`}
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-7 py-3 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl shadow-sm transition-colors cursor-pointer shrink-0"
            >
              Contact Us
            </button>
          </div>
        </section>
      )}



      {/* ========================================================
          MODAL 1: CONFERENCE REGISTRATION MODAL
          ======================================================== */}
      {eventModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-200 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setEventModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!eventRegistered ? (
              <div>
                <span className="text-[11px] font-bold text-[#cca159] uppercase tracking-wider block mb-1">
                  AGROTECH SUSTAINABILITY CONFERENCE 2026
                </span>
                <h3 className="text-xl font-bold text-[#005930] mb-2 leading-snug">
                  Register for the 2026 Summit
                </h3>
                <p className="text-xs text-gray-600 mb-6">
                  Tuesday, 17th November, 2026 · 10:00 AM Prompt · Victoria Island, Lagos & Virtual
                </p>

                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Aminu Bello"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] focus:ring-1 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. aminu@farms.ng"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] focus:ring-1 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Agribusiness / Organization</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Savannah Agri-Holdings Ltd"
                      value={regOrg}
                      onChange={(e) => setRegOrg(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] focus:ring-1 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Attendance Mode</label>
                    <div className="grid grid-cols-2 gap-3 text-xs font-medium">
                      <button
                        type="button"
                        onClick={() => setRegMode('physical')}
                        className={`py-2.5 px-3 rounded-xl border text-center transition-all ${
                          regMode === 'physical'
                            ? 'bg-[#005930] text-white border-[#005930] font-bold'
                            : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Physical (VI, Lagos)
                      </button>
                      <button
                        type="button"
                        onClick={() => setRegMode('virtual')}
                        className={`py-2.5 px-3 rounded-xl border text-center transition-all ${
                          regMode === 'virtual'
                            ? 'bg-[#005930] text-white border-[#005930] font-bold'
                            : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Virtual Live Stream
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 bg-[#005930] hover:bg-[#004726] text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Confirm Registration & Issue Pass
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#005930] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Registration Confirmed!</h3>
                <p className="text-xs text-gray-600 mb-6">
                  Thank you, <span className="font-semibold">{regName}</span>. Your VIP delegate pass has been issued and emailed to <span className="font-semibold">{regEmail}</span>.
                </p>

                <div className="bg-[#f8faf9] p-4 rounded-2xl border border-gray-200 mb-6 text-left text-xs space-y-1">
                  <div><strong>Delegate ID:</strong> AGRO-2026-{Math.floor(1000 + Math.random() * 9000)}</div>
                  <div><strong>Event:</strong> Agrotech Sustainability Conference 2026</div>
                  <div><strong>Date:</strong> Tuesday 17th November, 2026 · 10:00 AM Prompt</div>
                  <div><strong>Mode:</strong> {regMode === 'physical' ? 'Physical (Eko Convention Centre, Lagos)' : 'Virtual HD Live Stream'}</div>
                </div>

                <button
                  onClick={() => setEventModalOpen(false)}
                  className="w-full py-3 bg-[#005930] text-white font-bold text-sm rounded-xl"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 2: FINANCING CALCULATOR MODAL
          ======================================================== */}
      {calculatorOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-200 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setCalculatorOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-[#005930] font-bold text-xs uppercase tracking-wider mb-1">
              <Calculator className="w-4 h-4" />
              <span>Agrotech Concessionary Financing Calculator</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Estimate Monthly Repayments
            </h3>

            <div className="space-y-5 text-xs text-gray-700">
              <div>
                <label className="block font-semibold mb-1">Facility Type</label>
                <select
                  value={calcProduct}
                  onChange={(e) => setCalcProduct(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                >
                  {productList.map((p, i) => (
                    <option key={i} value={p.name}>{p.name} ({p.rate})</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Financing Amount Requested</span>
                  <span className="font-bold text-[#005930] text-sm">₦{(calcAmount).toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={1000000}
                  max={100000000}
                  step={500000}
                  value={calcAmount}
                  onChange={(e) => setCalcAmount(Number(e.target.value))}
                  className="w-full accent-[#005930]"
                />
                <div className="flex justify-between typo-caption text-gray-400 mt-0.5 tabular-nums">
                  <span>₦1M</span>
                  <span>₦50M</span>
                  <span>₦100M</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Repayment Tenor</span>
                  <span className="font-bold text-[#005930] text-sm tabular-nums">{calcTenure} Months ({Math.round(calcTenure / 12 * 10) / 10} Yrs)</span>
                </div>
                <input
                  type="range"
                  min={12}
                  max={84}
                  step={6}
                  value={calcTenure}
                  onChange={(e) => setCalcTenure(Number(e.target.value))}
                  className="w-full accent-[#005930]"
                />
                <div className="flex justify-between typo-caption text-gray-400 mt-0.5 tabular-nums">
                  <span>12 Months</span>
                  <span>36 Months</span>
                  <span>84 Months</span>
                </div>
              </div>

              {/* Result Box */}
              <div className="bg-[#f4f8f5] rounded-2xl p-5 border border-[#005930]/20 text-center">
                <span className="typo-caption font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                  Estimated Subsidized Monthly Installment
                </span>
                <div className="text-3xl font-extrabold text-[#005930] font-mono tabular-nums">
                  {currency}{calculateMonthlyPayment().toLocaleString()}
                  <span className="typo-caption font-normal text-gray-500"> / month</span>
                </div>
                <p className="typo-caption text-gray-600 mt-2">
                  At 9.0% p.a. concessionary development interest rate (saves up to 64% vs commercial bank rates).
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setCalculatorOpen(false);
                    setCurrentPage('products');
                  }}
                  className="flex-1 py-3 bg-[#005930] hover:bg-white hover:text-[#005930] border-2 border-[#005930] text-white typo-btn rounded-xl shadow-md transition-all duration-300 text-center cursor-pointer"
                >
                  View Full Product Details &amp; Apply ↗
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 3: EXECUTIVE STATEMENT MODAL
          ======================================================== */}
      {statementModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 sm:p-10 shadow-2xl relative border border-gray-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setStatementModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#cca159] shadow-md shrink-0">
                <img src="/luke_chukwunta_ceo.png" alt="Luke Chukwunta" data-protected="true" className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="typo-h4 text-gray-900">{activeSiteContent.ceoName || 'Luke Chukwunta'}</h3>
                <div className="typo-caption text-[#cca159] font-bold uppercase tracking-wider">
                  {activeSiteContent.ceoTitle || 'Founder & Owner · Luke Chukwunta International & De LUKE Ezeiji Agro Palm'}
                </div>
                <div className="typo-caption text-gray-500 mt-0.5">
                  {activeSiteContent.contactAddress}
                </div>
              </div>
            </div>

            <div className="prose prose-sm text-gray-700 space-y-4 typo-secondary border-t border-gray-100 pt-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-[#005930] font-medium">
                &ldquo;{activeSiteContent.ceoQuote}&rdquo;
              </div>

              <h4 className="typo-label uppercase tracking-wide text-[#005930]">
                Executive Profile &amp; Vision
              </h4>
              <p>
                {activeSiteContent.ceoName || 'Luke Chukwunta'} is a Nigerian entrepreneur and business owner with professional interests spanning agricultural enterprise, digital services, creative content development, and business innovation. He is the founder and owner of <strong>De LUKE Ezeiji Agro Palm Nigeria Limited</strong>, specializing in certified F1 Hybrid Tenera oil palm seedlings, and <strong>Luke Chukwunta International</strong>, delivering writing, publishing, website development, and graphic design.
              </p>

              <h4 className="typo-label uppercase tracking-wide text-[#005930]">
                Agricultural Specialization: F1 Hybrid Tenera Oil Palm
              </h4>
              <p>
                Supplying certified F1 Hybrid Tenera oil palm seedlings at different growth stages (1-month, 3-month at {currency}{seedlingPrices.threeMonth.toLocaleString()}, 8-month at {currency}{seedlingPrices.eightMonth.toLocaleString()}, and 1-year seedlings at {currency}{seedlingPrices.oneYear.toLocaleString()} per seedling).
              </p>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 typo-caption text-amber-900 space-y-1">
                <div><strong>Direct Phone &amp; Orders WhatsApp:</strong> {waDisplay}</div>
                <div><strong>Email:</strong> {activeSiteContent.contactEmail}</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={`https://wa.me/${waClean}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl shadow-md text-center flex items-center justify-center gap-2 transition-all"
              >
                <span>Direct WhatsApp Chat ({waDisplay})</span>
              </a>
              <button
                onClick={() => setStatementModalOpen(false)}
                className="py-3 px-6 bg-gray-100 hover:bg-gray-200 text-gray-800 typo-btn rounded-xl transition-all"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 4: THEMATIC AREA DETAIL DRAWER / MODAL
          ======================================================== */}
      {selectedThematic && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl relative border border-gray-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedThematic(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="h-48 rounded-2xl overflow-hidden mb-5 bg-gray-100">
              <img src={selectedThematic.image} alt={selectedThematic.title} className="w-full h-full object-cover" />
            </div>

            <span className="typo-caption uppercase tracking-wider font-bold text-[#005930] block mb-1">
              Thematic Priority
            </span>
            <h3 className="text-2xl font-bold text-[#005930] mb-2">
              {selectedThematic.title}
            </h3>
            <p className="text-xs text-[#cca159] font-bold uppercase tracking-wider mb-4">
              {selectedThematic.stats || selectedThematic.subtitle}
            </p>

            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              {selectedThematic.desc || selectedThematic.description}
            </p>

            {((selectedThematic.initiatives && selectedThematic.initiatives.length > 0) || (selectedThematic.bulletPoints && selectedThematic.bulletPoints.length > 0)) && (
              <>
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-3">
                  Strategic Interventions & Dedicated Focus:
                </h4>
                <div className="space-y-2.5 mb-8">
                  {(selectedThematic.initiatives || selectedThematic.bulletPoints || []).map((init, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-gray-700 bg-[#f8faf9] p-3 rounded-xl border border-gray-200">
                      <CheckCircle2 className="w-4 h-4 text-[#005930] shrink-0 mt-0.5" />
                      <span>{init}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedThematic(null);
                  setCurrentPage('products');
                }}
                className="flex-1 py-3 bg-[#005930] hover:bg-white hover:text-[#005930] border-2 border-[#005930] text-white font-bold text-sm rounded-xl shadow-md transition-all duration-300 text-center cursor-pointer"
              >
                Explore Thematic Credit Lines
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
