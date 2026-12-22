import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { fertilizerDefaultHeroImage } from '../data/initialData';
import {
  Sprout,
  Search,
  ShoppingBag,
  MessageSquare,
  Calculator,
  Truck,
  ShieldCheck
} from 'lucide-react';

export const FertilizerPage: React.FC = () => {
  const {
    fertilizers,
    setPaymentModalItem,
    siteVisuals,
    bankDetails,
    activeSiteContent,
    cmsPrices
  } = useApp();

  const currency = activeSiteContent.currencySymbol || '₦';
  const orderPhoneClean = bankDetails.whatsappNumber.replace(/\D/g, '') || '2349157062582';
  const orderPhoneDisplay = orderPhoneClean.startsWith('234')
    ? `0${orderPhoneClean.slice(3)}`
    : orderPhoneClean;

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Palm & Farm Fertilizer Estimator
  const [palmCount, setPalmCount] = useState<number>(150);
  const [selectedCalcId, setSelectedCalcId] = useState<string>(
    fertilizers[0]?.id || ''
  );

  // Sync each fertilizer with centralized CMS price configuration (supports visibility, promo strikethrough, updates)
  const enrichedFertilizers = useMemo(() => {
    return fertilizers.map((item) => {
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
        priceHidden,
        originalAmount: cmsEntry?.originalAmount || null,
        promoBadge: cmsEntry?.promoBadge || ''
      };
    });
  }, [fertilizers, cmsPrices]);

  const categories = [
    'All',
    'Compound NPK',
    'Palm & Organic',
    'Nitrogen & Potash',
    'Micronutrients & Foliar',
    'Insecticides & Chemicals'
  ];

  const filteredFertilizers = useMemo(() => {
    return enrichedFertilizers.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.formula || '').toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [enrichedFertilizers, selectedCategory, searchQuery]);

  const calcProduct =
    enrichedFertilizers.find((f) => f.id === selectedCalcId) || enrichedFertilizers[0];
  // ~1.5 kg per palm / application => ~33 palms per 50kg bag
  const recommendedBags = Math.max(1, Math.ceil((palmCount * 1.5) / 50));
  const calcTotalCost =
    calcProduct && !calcProduct.priceHidden && calcProduct.price > 0
      ? recommendedBags * calcProduct.price
      : null;

  const heroImage =
    siteVisuals?.fertilizer_hero?.imageUrl || fertilizerDefaultHeroImage;

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <PageHero
        badge="Soil Nutrition, Insecticides & Agro-Chemicals"
        title="Fertilizers, Insecticides & Crop Store"
        description={`Quality granular NPK, organic palm boosters, prilled urea, potash fertilizers, and crop protection insecticides & agro-chemicals across Nigeria. Order directly via Access Bank transfer or WhatsApp (${orderPhoneDisplay}).`}
        image={heroImage}
      >
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/${orderPhoneClean}?text=${encodeURIComponent(
              'Hello Luke Chukwunta, I want to place a fertilizer or agro-chemical order.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn shadow-lg transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Order on WhatsApp ({orderPhoneDisplay})</span>
          </a>
        </div>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Filter & Search Toolbar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-white text-[#005930] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search NPK, Urea, Insecticides, Chemicals..."
                className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#005930]"
              />
            </div>
          </div>
        </div>

        {/* Fertilizer & Agro-Chemical Product Catalog Grid */}
        {filteredFertilizers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
            <Sprout className="w-10 h-10 text-emerald-700 mx-auto opacity-70" />
            <h3 className="typo-card-title text-slate-900">
              No products matched your filter
            </h3>
            <p className="typo-secondary text-slate-500 max-w-md mx-auto">
              {selectedCategory === 'Insecticides & Chemicals'
                ? 'No insecticides or agro-chemicals have been uploaded yet. You can post new insecticides and chemical products anytime from your Admin Panel.'
                : 'Clear your search filter or choose another category to view available stock.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#005930] text-white typo-btn rounded-xl cursor-pointer"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFertilizers.map((item) => {
              const hasFailedImg = failedImages[item.id];
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    {/* Product Image (4:3, clean unobstructed frame) */}
                    <div className="aspect-[4/3] w-full bg-slate-50 p-3 overflow-hidden border-b border-slate-100 flex items-center justify-center">
                      {!hasFailedImg && item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [item.id]: true
                            }))
                          }
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-slate-100 flex flex-col items-center justify-center p-6 text-center rounded-xl">
                          <Sprout className="w-10 h-10 text-[#005930] mb-2" />
                          <span className="typo-card-title text-slate-700">
                            {item.name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Details */}
                    <div className="p-5 sm:p-6 space-y-2.5">
                      <div className="flex items-center flex-wrap gap-1.5 typo-caption uppercase tracking-wider text-slate-500 font-semibold">
                        <span className="text-[#005930]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.bagWeight}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.stockStatus}</span>
                        {item.promoBadge && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 text-[#005930] border border-emerald-200 normal-case tracking-normal">
                              {item.promoBadge}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="typo-card-title text-slate-900">
                        {item.name}
                      </h3>

                      {item.formula && (
                        <div className="typo-caption font-mono text-emerald-800 bg-emerald-50/80 px-2.5 py-1 rounded-lg inline-block">
                          {item.formula}
                        </div>
                      )}

                      <p className="typo-secondary text-slate-600">
                        {item.description}
                      </p>

                      {item.applicationGuide && (
                        <div className="pt-2 border-t border-slate-100 typo-caption text-slate-500">
                          <strong className="text-slate-700">Usage:</strong>{' '}
                          {item.applicationGuide}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price & Buy Action Footer */}
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="typo-caption text-slate-500">Unit Price</span>
                      <div className="text-right">
                        {!item.priceHidden &&
                          item.originalAmount &&
                          item.originalAmount > item.price && (
                            <span className="typo-caption text-slate-400 line-through mr-2 tabular-nums">
                              {currency}
                              {item.originalAmount.toLocaleString()}
                            </span>
                          )}
                        <span className="text-lg font-extrabold text-[#005930] font-mono tabular-nums">
                          {!item.priceHidden && item.price > 0
                            ? `${currency}${item.price.toLocaleString()}`
                            : 'Price on Enquiry'}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setPaymentModalItem({
                            title: `${item.name} (${item.bagWeight})`,
                            category: `Fertilizer · ${item.category}`,
                            unitPrice:
                              !item.priceHidden && item.price > 0 ? item.price : undefined,
                            quantity:
                              !item.priceHidden && item.price > 0 ? 1 : undefined,
                            price:
                              !item.priceHidden && item.price > 0
                                ? `${currency}${item.price.toLocaleString()} / ${item.bagWeight}`
                                : 'As Agreed / Quoted',
                            description: item.description
                          })
                        }
                        className="flex-1 py-2.5 px-4 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ShoppingBag className="w-4 h-4 text-[#cca159]" />
                        <span>Buy Now</span>
                      </button>

                      <a
                        href={`https://wa.me/${orderPhoneClean}?text=${encodeURIComponent(
                          `Hello Luke Chukwunta, I want to order "${item.name}" (${item.bagWeight}${
                            !item.priceHidden && item.price > 0
                              ? `, ${currency}${item.price.toLocaleString()}`
                              : ''
                          }).`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl flex items-center justify-center shadow-sm transition-colors"
                        title={`Order on WhatsApp (${orderPhoneDisplay})`}
                      >
                        <MessageSquare className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Interactive Palm & Crop Fertilizer Calculator */}
        {enrichedFertilizers.length > 0 && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#005930] flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5 text-[#cca159]" />
                </div>
                <div>
                  <h2 className="typo-h4 text-slate-900">
                    Plantation Fertilizer Requirement Estimator
                  </h2>
                  <p className="typo-secondary text-slate-500">
                    Estimate bags needed for your oil palm trees or farmland.
                  </p>
                </div>
              </div>

              <div>
                <label className="block typo-label text-slate-700 mb-1.5">
                  Select Fertilizer Blend
                </label>
                <select
                  value={calcProduct?.id || ''}
                  onChange={(e) => setSelectedCalcId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#005930]"
                >
                  {enrichedFertilizers.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.bagWeight}
                      {!f.priceHidden && f.price > 0
                        ? ` — ${currency}${f.price.toLocaleString()}`
                        : ''}
                      )
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between typo-label text-slate-700 mb-1.5">
                  <span>Number of Oil Palm Trees / Stands</span>
                  <span className="text-[#005930] font-mono tabular-nums">
                    {palmCount.toLocaleString()} palms (~
                    {(palmCount / 143).toFixed(1)} Ha)
                  </span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={3000}
                  step={50}
                  value={palmCount}
                  onChange={(e) => setPalmCount(Number(e.target.value))}
                  className="w-full accent-[#005930] cursor-pointer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-4">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                    {recommendedBags}
                  </div>
                  <div className="typo-caption text-slate-500">
                    Recommended Bags ({calcProduct?.bagWeight})
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#005930] font-mono tabular-nums">
                    {calcTotalCost
                      ? `${currency}${calcTotalCost.toLocaleString()}`
                      : 'On Enquiry'}
                  </div>
                  <div className="typo-caption text-slate-500">Estimated Total</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setPaymentModalItem({
                      title: `${calcProduct.name} (${recommendedBags} × ${calcProduct.bagWeight})`,
                      category: 'Bulk Fertilizer Order',
                      unitPrice:
                        !calcProduct.priceHidden && calcProduct.price > 0
                          ? calcProduct.price
                          : undefined,
                      quantity: recommendedBags,
                      price: calcTotalCost
                        ? `${currency}${calcTotalCost.toLocaleString()}`
                        : 'As Agreed / Quoted',
                      description: `Recommended supply of ${recommendedBags} bags for ${palmCount.toLocaleString()} palms.`
                    })
                  }
                  className="flex-1 py-3 px-4 bg-[#005930] hover:bg-emerald-900 text-white typo-btn rounded-xl shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-[#cca159]" />
                  <span>Buy Estimated Supply</span>
                </button>
                <a
                  href={`https://wa.me/${orderPhoneClean}?text=${encodeURIComponent(
                    `Hello Luke Chukwunta, I need ${recommendedBags} bags of ${calcProduct.name} for ${palmCount} palms.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white typo-btn rounded-xl flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp ({orderPhoneDisplay})</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 typo-caption text-slate-500 pt-1">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#005930]" />
                  Nationwide Farm Delivery
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#005930]" />
                  Orders Sent to {orderPhoneDisplay}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
