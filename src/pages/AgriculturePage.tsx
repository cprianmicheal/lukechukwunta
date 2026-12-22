import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import {
  Sprout,
  ShieldCheck,
  CheckCircle2,
  Send,
  X,
  Phone,
  MapPin,
  Calculator,
  Truck,
  Leaf,
  Calendar,
  Layers,
  Award,
  Video,
  Eye,
  ZoomIn,
  UploadCloud,
  MessageSquare,
  ShoppingBag
} from 'lucide-react';

export const AgriculturePage: React.FC = () => {
  const {
    agroGallery,
    submitEnquiry,
    setPaymentModalItem,
    seedlingPrices,
    activeSiteContent,
    cmsPrices,
    bankDetails,
    resolveSectionImages
  } = useApp();
  const currency = activeSiteContent.currencySymbol || '₦';
  const waClean = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
  const waDisplay = waClean.startsWith('234') ? `0${waClean.slice(3)}` : waClean;
  const agroHeroGallery = resolveSectionImages('agro_farm_gallery', ['/images/gallery/IMG_0186.jpg']);

  const isTierVisible = (target: string): boolean => {
    const entry = cmsPrices.find((p) => p.linkedTarget === target);
    return entry ? entry.visible : true;
  };
  const [showEnquiryModal, setShowEnquiryModal] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<string>('All');
  const [selectedMedia, setSelectedMedia] = useState<any | null>(null);

  // Seedling Calculator state
  const [hectares, setHectares] = useState<number>(2);
  const [seedlingAge, setSeedlingAge] = useState<string>('1-year');
  const seedlingsPerHectare = 143; // Standard 9m x 9m triangular planting

  const getStageUnitPrice = (stageKey: string): number | null => {
    if (stageKey === '1-month') {
      return isTierVisible('seedling:oneMonth') && seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0
        ? seedlingPrices.oneMonth
        : null;
    }
    if (stageKey === '3-month') return isTierVisible('seedling:threeMonth') ? seedlingPrices.threeMonth : null;
    if (stageKey === '8-month') return isTierVisible('seedling:eightMonth') ? seedlingPrices.eightMonth : null;
    return isTierVisible('seedling:oneYear') ? seedlingPrices.oneYear : null;
  };

  const activeUnitPrice = getStageUnitPrice(seedlingAge);
  const totalSeedlings = Math.round(hectares * seedlingsPerHectare);
  const estimatedCost = activeUnitPrice ? totalSeedlings * activeUnitPrice : null;

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [stateDestination, setStateDestination] = useState('Enugu State');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    submitEnquiry({
      name,
      email,
      phone,
      subject: `Tenera Seedling Order Inquiry (${seedlingAge} Stage, Dest: ${stateDestination})`,
      message: `${message} | Quantity: ${totalSeedlings} seedlings (approx ${hectares} ha)`,
      type: 'Partnership'
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowEnquiryModal(false);
      setMessage('');
    }, 1500);
  };

  const seedlingStages = [
    {
      title: '1-Month-Old Seedlings',
      age: '1 Month',
      unitPrice: isTierVisible('seedling:oneMonth') && seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0 ? seedlingPrices.oneMonth : null,
      price: isTierVisible('seedling:oneMonth') && seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0 ? `${currency}${seedlingPrices.oneMonth.toLocaleString()}` : null,
      badge: 'Nursery Starter',
      image: '/images/gallery/IMG_0179.jpg',
      desc: 'Carefully germinated Tenera sprouts ready for controlled nursery beds. Ideal for nursery operators and agricultural entrepreneurs establishing secondary regional beds.',
      features: [
        'Certified F1 Hybrid genetics',
        'Pre-germinated high-viability nuts',
        'Protected nursery bed guidance provided',
        'Wholesale bulk supply available'
      ]
    },
    {
      title: '3-Month-Old Seedlings',
      age: '3 Months',
      unitPrice: isTierVisible('seedling:threeMonth') ? seedlingPrices.threeMonth : null,
      price: isTierVisible('seedling:threeMonth') ? `${currency}${seedlingPrices.threeMonth.toLocaleString()}` : null,
      badge: 'Early Vegetative',
      image: '/images/gallery/IMG_0195.jpg',
      desc: 'Young seedlings showing strong initial leaf emergence and healthy root elongation. Acclimatized in nursery polybags under regulated watering.',
      features: [
        'Vigorous foliar emergence',
        'Transplanted into nursery polybags',
        'High tolerance to regional climate conditions',
        'Strict pest and fungal inspection'
      ]
    },
    {
      title: '8-Month-Old Seedlings',
      age: '8 Months',
      unitPrice: isTierVisible('seedling:eightMonth') ? seedlingPrices.eightMonth : null,
      price: isTierVisible('seedling:eightMonth') ? `${currency}${seedlingPrices.eightMonth.toLocaleString()}` : null,
      badge: 'Advanced Nursery',
      image: '/images/gallery/IMG_0188.jpg',
      desc: 'Sturdy, well-established nursery seedlings with bifurcated fronds. Perfect for farmers planning upcoming rainy season field transplants.',
      features: [
        'Advanced bifurcated frond growth',
        'Thickened basal stem diameter',
        'Hardened under ambient solar conditions',
        'High survival rate upon field transfer'
      ]
    },
    {
      title: '1-Year-Old Seedlings',
      age: '1 Year (12 Months)',
      unitPrice: isTierVisible('seedling:oneYear') ? seedlingPrices.oneYear : null,
      price: isTierVisible('seedling:oneYear') ? `${currency}${seedlingPrices.oneYear.toLocaleString()}` : null,
      badge: 'Field Ready (Top Pick)',
      image: '/images/gallery/IMG_0177.jpg',
      desc: 'Fully matured and field-hardened Tenera seedlings ready for immediate permanent plantation establishment. Maximum field establishment rate.',
      features: [
        'Ready for direct field transplanting',
        'Optimal root-ball formation in polybags',
        'Earliest commercial flowering and fruiting',
        'Full planting layout & spacing advisory'
      ]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <PageHero
        badge="F1 Hybrid Tenera Nursery"
        title="F1 Hybrid Tenera Oil Palm Seedlings"
        description={`Supplying certified planting materials for profitable and sustainable oil palm farming. Based at ${activeSiteContent.contactAddress}, serving farmers across Nigeria.`}
        image={agroHeroGallery[0]?.url || '/images/gallery/IMG_0186.jpg'}
        icon={<Sprout className="w-3.5 h-3.5 text-[#cca159]" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">

        {/* Company Overview Card */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-emerald-50 border border-emerald-200 text-[#005930] typo-eyebrow">
                <Leaf className="w-3.5 h-3.5 text-[#cca159]" />
                <span>Agricultural Enterprise Biography</span>
              </div>
              <h2 className="typo-h3 text-slate-900">
                De LUKE Ezeiji Agro Palm Nigeria Limited
              </h2>
              <p className="typo-body text-slate-600">
                De LUKE Ezeiji Agro Palm Nigeria Limited is an agricultural enterprise based at {activeSiteContent.contactAddress}. Led by entrepreneur <strong>{activeSiteContent.ceoName || 'Luke Chukwunta'}</strong>, the company focuses on quality <strong>F1 Hybrid Tenera Oil Palm Seedlings</strong> and nutrition supply nationwide.
              </p>
              <div className="p-4 bg-emerald-950 text-emerald-100 rounded-2xl border border-emerald-800 text-sm italic">
                “Plant the Vision. Build the Plantation. Harvest the Future.”
              </div>
            </div>

            {/* Quick Contact & Location Box */}
            <div className="lg:col-span-4 bg-[#005930] text-white p-6 sm:p-7 rounded-2xl space-y-4 shadow-md">
              <h3 className="text-lg font-bold text-[#cca159] uppercase tracking-wider text-xs">
                Nursery & Farm Headquarters
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-emerald-100">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#cca159] shrink-0 mt-0.5" />
                  <span>{activeSiteContent.contactAddress}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#cca159] shrink-0" />
                  <span>{waDisplay} (Direct Call &amp; Orders WhatsApp)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#cca159] shrink-0" />
                  <span>Enugu, Anambra, Ebonyi, Abia, Imo &amp; Nationwide</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${waClean}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <span>Order on WhatsApp ({waDisplay})</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Four Growth Stages of Tenera Seedlings */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="typo-eyebrow text-[#cca159]">
              OUR SEEDLING PRODUCTS
            </span>
            <h2 className="typo-h2 text-slate-900">
              Tenera Seedlings Across Four Growth Stages
            </h2>
            <p className="typo-secondary text-slate-600">
              We supply Tenera oil palm seedlings at four distinct stages to match your timeline, budget, and plantation establishment schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {seedlingStages.map((stage, idx) => (
              <div
                key={idx}
                className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  {/* Real Authentic Seedling Stage Image */}
                  <div className="relative h-44 w-full rounded-xl overflow-hidden border border-slate-200 shadow-inner group/img">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#005930]/90 backdrop-blur-md text-white border border-white/20">
                      {stage.badge}
                    </div>
                    {stage.price && (
                      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-xs font-black bg-black/60 backdrop-blur-md text-[#cca159] border border-amber-400/30">
                        {stage.price}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#005930] transition-colors">
                      {stage.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">Growth Stage: {stage.age}</p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stage.desc}
                  </p>

                  <div className="border-t border-slate-100 pt-3 space-y-2">
                    {stage.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#005930] shrink-0 mt-0.5 mr-1.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      setPaymentModalItem({
                        title: `F1 Hybrid Tenera — ${stage.title}`,
                        category: 'De LUKE Ezeiji Agro Palm Seedlings',
                        unitPrice: stage.unitPrice ?? undefined,
                        quantity: stage.unitPrice ? 10 : undefined,
                        price: stage.price ? `${stage.price} / seedling` : 'As Agreed / Quoted',
                        description: stage.desc
                      })
                    }
                    className="w-full py-2.5 bg-[#005930] hover:bg-emerald-900 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#cca159]" />
                    <span>{stage.price ? `Buy Now (${stage.price} / unit)` : 'Order / Pay Now'}</span>
                  </button>
                  <a
                    href={`https://wa.me/${waClean}?text=${encodeURIComponent(`Hello De LUKE Ezeiji Agro Palm, I am interested in ordering the ${stage.title}`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2 bg-slate-100 hover:bg-emerald-50 hover:text-[#005930] border border-slate-200 text-slate-700 text-[11px] font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Order on WhatsApp ({waDisplay})</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose F1 Hybrid Tenera */}
        <div className="bg-gradient-to-br from-[#005930] to-emerald-950 text-white p-8 sm:p-12 rounded-3xl shadow-xl space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cca159]">
              AGRONOMIC ADVANTAGE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Why Choose F1 Hybrid Tenera Oil Palm?
            </h2>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Tenera is a commercially preferred hybrid oil palm variety produced by cross-breeding Dura (thick shell, thin flesh) with Pisifera (female sterile, no shell). The resulting F1 Tenera is the global gold standard for commercial palm oil milling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'High Oil Yield & Thick Mesocarp',
                desc: 'Features a thin shell and thick fleshy fruit layer, delivering exceptional palm oil extraction rates compared to traditional varieties.'
              },
              {
                title: 'Earlier Commercial Fruit Production',
                desc: 'Precocious vegetative development allowing trees to begin commercial flowering and bunch bearing within 3 to 4 years.'
              },
              {
                title: 'Attractive Long-Term Agricultural Returns',
                desc: 'A well-established Tenera plantation produces commercial bunches continuously for over 25 to 30 years, creating generational wealth.'
              },
              {
                title: 'Dual Smallholder & Commercial Suitability',
                desc: 'Adaptable from small-scale 1-hectare family farms to 1,000+ hectare institutional commercial plantations.'
              },
              {
                title: 'Regional Climate Adaptability',
                desc: 'Specially selected for resilience in Nigerian soils and high tolerance across the South-Eastern and wider agro-ecological belts.'
              },
              {
                title: 'Complete Nursery-to-Field Support',
                desc: 'De LUKE Ezeiji Agro Palm provides practical planting guidelines, spacing geometry, weed control, and fertilizer scheduling.'
              }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 space-y-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#cca159] text-[#005930] flex items-center justify-center font-bold text-sm">
                  ✓
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-emerald-100 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Plantation Seedling & Budget Calculator */}
        <div className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#005930] flex items-center justify-center font-bold">
              <Calculator className="w-6 h-6 text-[#cca159]" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Plantation Seedling & Budget Calculator
              </h2>
              <p className="text-xs text-slate-500">
                Calculate the required Tenera seedlings and estimated investment for your farmland size.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Farmland Area (Hectares): <span className="text-[#005930] text-sm">{hectares} Ha</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  step="1"
                  value={hectares}
                  onChange={(e) => setHectares(Number(e.target.value))}
                  className="w-full accent-[#005930] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>1 Hectare (~2.5 Acres)</span>
                  <span>25 Ha</span>
                  <span>50 Hectares</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Preferred Seedling Growth Stage:
                </label>
                <select
                  value={seedlingAge}
                  onChange={(e) => setSeedlingAge(e.target.value)}
                  className="w-full p-3 bg-white border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005930]"
                >
                  <option value="1-month">
                    {seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0
                      ? `1-Month-Old Seedlings (${currency}${seedlingPrices.oneMonth.toLocaleString()} / unit)`
                      : '1-Month-Old Seedlings'}
                  </option>
                  <option value="3-month">3-Month-Old Seedlings ({currency}{seedlingPrices.threeMonth.toLocaleString()} / unit)</option>
                  <option value="8-month">8-Month-Old Seedlings ({currency}{seedlingPrices.eightMonth.toLocaleString()} / unit)</option>
                  <option value="1-year">1-Year-Old Seedlings ({currency}{seedlingPrices.oneYear.toLocaleString()} / unit) - Recommended</option>
                </select>
              </div>

              <div className="text-xs text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                <div>• Standard Planting Spacing: <strong>9m x 9m triangular (143 palms/Ha)</strong></div>
                <div>• Planting Mortality Buffer: <strong>Recommended +5% to 10% reserve</strong></div>
                <div>
                  • Selected Stage Price:{' '}
                  <strong className="tabular-nums">
                    {activeUnitPrice ? `${currency}${activeUnitPrice.toLocaleString()} / seedling` : 'Agreed on Enquiry / Order'}
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white p-6 sm:p-7 rounded-2xl border-2 border-emerald-600/30 shadow-md space-y-4 text-center sm:text-left">
              <div className="typo-eyebrow text-[#cca159]">
                Estimated Plantation Requirement
              </div>
              
              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
                    {totalSeedlings.toLocaleString()}
                  </div>
                  <div className="typo-caption text-slate-500 font-medium">Seedlings Required</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#005930] tabular-nums">
                    {estimatedCost ? `${currency}${estimatedCost.toLocaleString()}` : 'On Enquiry'}
                  </div>
                  <div className="typo-caption text-slate-500 font-medium">Estimated Investment</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setPaymentModalItem({
                      title: `Tenera Seedlings (${seedlingAge} Stage) — ${hectares} Hectares`,
                      category: 'Bulk Plantation Seedling Order',
                      unitPrice: activeUnitPrice ?? undefined,
                      quantity: activeUnitPrice ? totalSeedlings : undefined,
                      price: estimatedCost ? `${currency}${estimatedCost.toLocaleString()}` : 'As Agreed / Quoted',
                      description: activeUnitPrice
                        ? `${totalSeedlings.toLocaleString()} certified F1 Hybrid Tenera seedlings at ${currency}${activeUnitPrice.toLocaleString()}/unit for ${hectares} hectare(s).`
                        : `${totalSeedlings.toLocaleString()} 1-month-old F1 Hybrid Tenera seedlings for ${hectares} hectare(s).`
                    })
                  }
                  className="flex-1 py-3 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl text-center shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#cca159]" />
                  <span>{estimatedCost ? `Buy Now (${currency}${estimatedCost.toLocaleString()})` : 'Order / Pay Now'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowEnquiryModal(true)}
                  className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm rounded-xl transition-all cursor-pointer"
                >
                  Submit Order Form
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            DE LUKE EZEIJI AGRO PALM LIVE PHOTO & VIDEO NURSERY SHOWCASE
        ========================================================================= */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] text-xs font-bold uppercase tracking-wider mb-2">
                <Leaf className="w-3.5 h-3.5 text-[#cca159]" />
                <span>Verified Agbanoke Nursery Media</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Authentic Farm Photos & Nursery Media Showcase
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-2xl">
                High-definition live photography and field recordings directly from our shaded canopy nursery beds, germination lots, and high-yield fruiting palms at Agbanoke, Ohofia Oduma.
              </p>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {['All', 'Nursery Facility', 'Field-Ready Seedlings', 'Mature Harvest', 'Nursery Stock', 'Videos'].map((cat) => (
              <button
                key={cat}
                onClick={() => setGalleryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  galleryFilter === cat
                    ? 'bg-[#005930] text-white shadow-md'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(galleryFilter === 'All'
              ? agroGallery
              : galleryFilter === 'Videos'
              ? agroGallery.filter((m) => m.type === 'video')
              : agroGallery.filter(
                  (m) =>
                    m.category.toLowerCase().includes(galleryFilter.toLowerCase()) ||
                    m.stage?.toLowerCase().includes(galleryFilter.toLowerCase())
                )
            ).map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedMedia(item)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-56 w-full overflow-hidden bg-slate-900">
                    {item.type === 'video' ? (
                      <video
                        src={item.url}
                        className="w-full h-full object-cover"
                        poster={item.thumbnail || '/images/gallery/IMG_0186.jpg'}
                      />
                    ) : (
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    )}

                    {/* Gradient Overlay & Zoom Icon */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-80 group-hover:opacity-90 transition-opacity" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#005930]/90 backdrop-blur-md text-white border border-white/20">
                        {item.category}
                      </span>
                      {item.stage && (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 backdrop-blur-md text-amber-300 border border-amber-400/30">
                          {item.stage}
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      {item.type === 'video' ? <Video className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <div className="text-[11px] text-amber-300 font-mono font-medium">{item.dateAdded}</div>
                      <h4 className="font-bold text-sm leading-snug drop-shadow line-clamp-1">{item.title}</h4>
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex items-center justify-between text-xs border-t border-slate-100 mt-2">
                  <span className="text-[#005930] font-semibold inline-flex items-center gap-1 group-hover:underline">
                    <span>View Full Details</span>
                    <Eye className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-slate-400 font-mono text-[11px]">De LUKE Agro Palm</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox Modal for Selected Media Item */}
      {selectedMedia && (
        <div
          onClick={() => setSelectedMedia(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative border border-white/20 animate-in fade-in zoom-in duration-200"
          >
            <button
              onClick={() => setSelectedMedia(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-h-[55vh] bg-black flex items-center justify-center overflow-hidden">
              {selectedMedia.type === 'video' ? (
                <video src={selectedMedia.url} controls autoPlay className="w-full max-h-[55vh] object-contain" />
              ) : (
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full max-h-[55vh] object-contain bg-black/40"
                />
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-[#005930]">
                    {selectedMedia.category}
                  </span>
                  {selectedMedia.stage && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                      {selectedMedia.stage}
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500 font-mono">Captured: {selectedMedia.dateAdded}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                {selectedMedia.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedMedia.description}
              </p>

              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
                <div className="text-xs text-slate-600">
                  {(() => {
                    const st = (selectedMedia.stage || '').toLowerCase();
                    if (st.includes('1-month')) {
                      return seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0 ? (
                        <>
                          <span className="font-bold text-slate-800">1-Month Unit Price: </span>
                          <span className="text-emerald-700 font-extrabold font-mono text-sm tabular-nums">
                            {currency}{seedlingPrices.oneMonth.toLocaleString()} / Seedling
                          </span>
                        </>
                      ) : (
                        <span className="font-bold text-slate-800">1-Month Nursery Starter · Contact for Bulk Pricing</span>
                      );
                    }
                    if (st.includes('3-month') || st.includes('3-8')) {
                      return (
                        <>
                          <span className="font-bold text-slate-800">3-Month Unit Price: </span>
                          <span className="text-emerald-700 font-extrabold font-mono text-sm tabular-nums">
                            {currency}{seedlingPrices.threeMonth.toLocaleString()} / Seedling
                          </span>
                        </>
                      );
                    }
                    if (st.includes('8-month')) {
                      return (
                        <>
                          <span className="font-bold text-slate-800">8-Month Unit Price: </span>
                          <span className="text-emerald-700 font-extrabold font-mono text-sm tabular-nums">
                            {currency}{seedlingPrices.eightMonth.toLocaleString()} / Seedling
                          </span>
                        </>
                      );
                    }
                    if (st.includes('1-year')) {
                      return (
                        <>
                          <span className="font-bold text-slate-800">1-Year Unit Price: </span>
                          <span className="text-emerald-700 font-extrabold font-mono text-sm tabular-nums">
                            {currency}{seedlingPrices.oneYear.toLocaleString()} / Seedling
                          </span>
                        </>
                      );
                    }
                    return (
                      <>
                        <span className="font-bold text-slate-800">Seedling Rates: </span>
                        <span className="text-emerald-700 font-extrabold font-mono text-sm tabular-nums">
                          {currency}{seedlingPrices.threeMonth.toLocaleString()} – {currency}{seedlingPrices.oneYear.toLocaleString()}
                        </span>
                      </>
                    );
                  })()}
                  <div className="text-[11px] text-slate-500">{activeSiteContent.contactAddress}</div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedMedia.title;
                      const desc = selectedMedia.description;
                      const st = (selectedMedia.stage || '').toLowerCase();
                      let unitP: number | undefined = seedlingPrices.oneYear;
                      if (st.includes('1-month')) {
                        unitP = seedlingPrices.oneMonth && seedlingPrices.oneMonth > 0 ? seedlingPrices.oneMonth : undefined;
                      } else if (st.includes('3-month') || st.includes('3-8')) {
                        unitP = seedlingPrices.threeMonth;
                      } else if (st.includes('8-month')) {
                        unitP = seedlingPrices.eightMonth;
                      } else if (st.includes('1-year')) {
                        unitP = seedlingPrices.oneYear;
                      }
                      setSelectedMedia(null);
                      setPaymentModalItem({
                        title: `Tenera Seedlings — ${title}`,
                        category: 'De LUKE Ezeiji Agro Palm Seedlings',
                        unitPrice: unitP,
                        quantity: unitP ? 10 : undefined,
                        price: unitP ? `${currency}${unitP.toLocaleString()} / Seedling` : 'As Agreed / Quoted',
                        description: desc
                      });
                    }}
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#005930] hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#cca159]" />
                    <span>Buy This Batch</span>
                  </button>
                  <a
                    href={`https://wa.me/${waClean}?text=${encodeURIComponent(`Hello ${activeSiteContent.ceoName}, I am viewing the seedling media for "${selectedMedia.title}" and want to place an order.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Seedling Order Enquiry Modal */}
      {showEnquiryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-slate-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowEnquiryModal(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-1">
                DE LUKE EZEIJI AGRO PALM NIGERIA LIMITED
              </span>
              <h3 className="text-2xl font-bold text-[#005930]">
                Tenera Seedling Order Enquiry
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Please complete your requirements. Our farm management team will contact you promptly.
              </p>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#005930] mx-auto" />
                <h4 className="text-lg font-bold text-[#005930]">Enquiry Received!</h4>
                <p className="text-xs text-slate-600">
                  Thank you, {name}. Luke Chukwunta and the De LUKE Agro Palm team have received your order details and will call or message your WhatsApp shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Chief Emeka Okonkwo"
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 09157062582"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. investor@example.com"
                      className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Delivery Destination State</label>
                  <select
                    value={stateDestination}
                    onChange={(e) => setStateDestination(e.target.value)}
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  >
                    <option value="Enugu State">Enugu State (Free / Local pickup available)</option>
                    <option value="Anambra State">Anambra State</option>
                    <option value="Ebonyi State">Ebonyi State</option>
                    <option value="Abia State">Abia State</option>
                    <option value="Imo State">Imo State</option>
                    <option value="Other Nigeria State">Other State in Nigeria (Arranged Logistics)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quantity & Plantation Details</label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="State the number of seedlings needed, preferred delivery timing, and if you need plantation planting guidance..."
                    className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#005930] hover:bg-emerald-900 text-white font-bold rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Order Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
