import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Check, ArrowRight, ShieldCheck, Cpu, Droplets, Layers, Search, Filter, Calculator, DollarSign, X, CheckCircle2 } from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const { setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Financing Calculator State
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [selectedProductForCalc, setSelectedProductForCalc] = useState('Mechanized Equipment Leasing Scheme');
  const [calcAmount, setCalcAmount] = useState(30000000);
  const [calcTenure, setCalcTenure] = useState(48);

  // Application Modal
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [appliedProduct, setAppliedProduct] = useState('');
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [farmerName, setFarmerName] = useState('');
  const [farmerPhone, setFarmerPhone] = useState('');
  const [farmerState, setFarmerState] = useState('Kaduna');
  const [farmSize, setFarmSize] = useState('50 - 200 Hectares');

  const categories = [
    'All',
    'Mechanisation',
    'Solar Irrigation',
    'Working Capital',
    'Agro-processing',
    'Warehouse Financing'
  ];

  const productsList = [
    {
      id: 'prod-equip',
      name: 'Mechanized Equipment Leasing Scheme',
      category: 'Mechanisation',
      rate: '9.0% p.a.',
      tenure: 'Up to 7 Years',
      description: 'Asset-backed leasing facility for high-capacity 420HP combine harvesters, 120HP tractors, boom sprayers, and precision planters with seasonal harvest bullet repayments.',
      image: '/images/gallery/IMG_0188.jpg',
      features: ['Up to 85% equipment asset financing', '24-month manufacturer telematics warranty', 'Seasonal repayments aligned with harvest calendar'],
      specs: 'Min Facility: ₦5,000,000 · Max Facility: ₦500,000,000'
    },
    {
      id: 'prod-solar',
      name: 'Solar Irrigation & Green Energy Credit',
      category: 'Solar Irrigation',
      rate: '7.5% p.a. (Green Subsidised)',
      tenure: 'Up to 5 Years',
      description: 'Turnkey credit line for installing commercial solar-powered deep aquifer submersible pumps, central pivots, and automated drip networks to enable year-round triple harvesting.',
      image: '/images/gallery/IMG_0186.jpg',
      features: ['Zero greenhouse gas emissions', '10-year solar panel performance warranty', 'Reduces water and fuel expenses by 70%'],
      specs: 'Min Facility: ₦2,500,000 · Max Facility: ₦250,000,000'
    },
    {
      id: 'prod-capital',
      name: 'Agri-Business Working Capital Scheme',
      category: 'Working Capital',
      rate: '11.0% p.a.',
      tenure: '12 to 24 Months',
      description: 'Rapid operational liquidity for procuring high-germination certified hybrid seeds, organic fertilizers, crop protection bio-inputs, and seasonal farm labor.',
      image: '/images/gallery/IMG_0177.jpg',
      features: ['Disbursements timed to regional planting dates', 'Cashless input vouchers through registered agro-dealers', 'Subsidized credit risk guarantee coverage'],
      specs: 'Min Facility: ₦1,000,000 · Max Facility: ₦100,000,000'
    },
    {
      id: 'prod-processing',
      name: 'Agro-Processing & Industrial Value Addition Fund',
      category: 'Agro-processing',
      rate: '8.5% p.a.',
      tenure: 'Up to 10 Years',
      description: 'Long-term development loans for constructing integrated rice mills, cassava starch extraction plants, soybean oil expellers, and hermetic grain silos to eliminate spoilage.',
      image: '/images/gallery/IMG_0190.jpg',
      features: ['Finances civil engineering, silos, and milling machinery', 'Grace period of up to 18 months during construction', 'Technical advisory from IITA and FAO experts'],
      specs: 'Min Facility: ₦20,000,000 · Max Facility: ₦1,000,000,000'
    },
    {
      id: 'prod-warehouse',
      name: 'Warehouse Receipt & Commodity Collateral Financing',
      category: 'Warehouse Financing',
      rate: '10.0% p.a.',
      tenure: '6 to 9 Months',
      description: 'Immediate liquidity advances secured by certified grains deposited in registered collateral management silos, allowing farmers to sell during peak market prices.',
      image: '/images/gallery/IMG_0189.jpg',
      features: ['Unlock up to 75% of commodity market value', 'Electronic warehouse receipt issued on sovereign commodity exchange', 'Zero distress selling at farm gate'],
      specs: 'Min Facility: ₦5,000,000 · Max Facility: ₦300,000,000'
    },
    {
      id: 'prod-greenhouse',
      name: 'Smart Climate Greenhouse Franchise Package',
      category: 'Solar Irrigation',
      rate: '8.0% p.a.',
      tenure: 'Up to 6 Years',
      description: 'Computer-controlled polycarbonate greenhouse units with evaporative cooling pads, NFT hydroponic troughs, and solar nutrient dosing for premium horticultural crops.',
      image: '/images/gallery/IMG_0183.jpg',
      features: ['Yields up to 10x higher than open-field cultivation', 'Eliminates 95% of pest infestations organically', 'Guaranteed retail supermarket off-take contract'],
      specs: 'Units from 500m² to 5,000m²'
    }
  ];

  const filtered = productsList.filter(p => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const calculateMonthlyPayment = () => {
    const annualRate = 0.09;
    const monthlyRate = annualRate / 12;
    const n = calcTenure;
    const payment = (calcAmount * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
    return Math.round(payment);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppSubmitted(true);
  };

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen pt-24 pb-20">
      
      {/* Page Header */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-12">
        <div className="flex items-center gap-2 typo-caption text-gray-500 mb-3">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#005930] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#005930] font-semibold">Products & Financing Facilities</span>
        </div>
        <span className="typo-eyebrow text-[#cca159] block mb-2">
          FINANCIAL PRODUCTS ACROSS SECTORS
        </span>
        <h1 className="typo-h1 text-[#005930]">
          Agricultural Products & Financing Solutions
        </h1>
        <p className="typo-hero-desc text-gray-600 mt-2 max-w-2xl">
          Subsidized development credit, modern mechanisation leasing, and renewable solar irrigation packages customized for Nigerian farmers, cooperatives, and agribusinesses.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-[#f8faf9] rounded-2xl border border-gray-200">
          
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box & Calculator Trigger */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search products or loans..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-3.5 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#005930]"
              />
            </div>

            <button
              onClick={() => setCalculatorOpen(true)}
              className="px-4 py-2 bg-[#cca159] hover:bg-[#b88f47] text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Loan Calculator</span>
            </button>
          </div>

        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#005930] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                    {prod.category}
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#005930] transition-colors leading-tight mb-2">
                    {prod.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {prod.description}
                  </p>

                  <div className="p-4 bg-[#f8faf9] rounded-2xl border border-gray-200/80 mb-6 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Interest Rate:</span>
                      <span className="font-bold text-[#005930]">{prod.rate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500 font-medium">Repayment Tenor:</span>
                      <span className="font-semibold text-gray-800">{prod.tenure}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-gray-200">
                      <span className="text-gray-500 font-medium">Facility Range:</span>
                      <span className="font-bold text-[#cca159]">{prod.specs}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {prod.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#005930] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-7 pt-0 flex items-center gap-3">
                <button
                  onClick={() => {
                    setAppliedProduct(prod.name);
                    setAppSubmitted(false);
                    setApplyModalOpen(true);
                  }}
                  className="flex-1 py-3 bg-[#005930] hover:bg-white hover:text-[#005930] border-2 border-[#005930] text-white font-bold text-xs rounded-xl shadow-md transition-all duration-300 text-center cursor-pointer"
                >
                  Apply for this Facility
                </button>
                <button
                  onClick={() => {
                    setSelectedProductForCalc(prod.name);
                    setCalculatorOpen(true);
                  }}
                  className="p-3 bg-[#f8faf9] border border-gray-200 hover:bg-gray-100 text-gray-700 rounded-xl transition-all cursor-pointer"
                  title="Calculate Repayment"
                >
                  <Calculator className="w-4 h-4 text-[#005930]" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* MODAL 1: FINANCING CALCULATOR */}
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
              <span>Concessionary Repayment Calculator</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Estimate Monthly Repayments
            </h3>

            <div className="space-y-5 text-xs text-gray-700">
              <div>
                <label className="block font-semibold mb-1">Facility Type</label>
                <select
                  value={selectedProductForCalc}
                  onChange={(e) => setSelectedProductForCalc(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                >
                  {productsList.map((p, i) => (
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
                <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                  <span>₦1M</span>
                  <span>₦50M</span>
                  <span>₦100M</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Repayment Tenor</span>
                  <span className="font-bold text-[#005930] text-sm">{calcTenure} Months ({Math.round(calcTenure / 12 * 10) / 10} Yrs)</span>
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
                <div className="flex justify-between text-[10px] text-gray-400 mt-0.5">
                  <span>12 Months</span>
                  <span>48 Months</span>
                  <span>84 Months</span>
                </div>
              </div>

              <div className="bg-[#f4f8f5] rounded-2xl p-5 border border-[#005930]/20 text-center">
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                  Estimated Subsidized Monthly Installment
                </span>
                <div className="text-3xl font-extrabold text-[#005930]">
                  ₦{calculateMonthlyPayment().toLocaleString()}
                  <span className="text-xs font-normal text-gray-500"> / month</span>
                </div>
                <p className="text-[11px] text-gray-600 mt-2">
                  At 9.0% p.a. concessionary development interest rate (saves up to 64% vs commercial bank rates).
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setCalculatorOpen(false);
                    setAppliedProduct(selectedProductForCalc);
                    setAppSubmitted(false);
                    setApplyModalOpen(true);
                  }}
                  className="w-full py-3 bg-[#005930] hover:bg-[#004726] text-white font-bold text-sm rounded-xl shadow-md transition-all text-center cursor-pointer"
                >
                  Apply for this Loan Now
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: APPLICATION FORM */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-200">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {!appSubmitted ? (
              <div>
                <span className="text-[11px] font-bold text-[#cca159] uppercase tracking-wider block mb-1">
                  AGRO-FINANCE APPLICATION
                </span>
                <h3 className="text-xl font-bold text-[#005930] mb-2">
                  {appliedProduct}
                </h3>
                <p className="text-xs text-gray-600 mb-6">
                  Submit your preliminary farm verification data. An Agrotech desk officer will contact you within 48 business hours.
                </p>

                <form onSubmit={handleApplySubmit} className="space-y-4 text-xs text-gray-700">
                  <div>
                    <label className="block font-semibold mb-1">Full Legal Name / Enterprise Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alhaji Danladi Garba / Zaria Agro Farms Ltd"
                      value={farmerName}
                      onChange={(e) => setFarmerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold mb-1">Phone Number (WhatsApp Verified)</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0803 123 4567"
                      value={farmerPhone}
                      onChange={(e) => setFarmerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold mb-1">State Location</label>
                      <select
                        value={farmerState}
                        onChange={(e) => setFarmerState(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                      >
                        <option value="Kaduna">Kaduna</option>
                        <option value="Kano">Kano</option>
                        <option value="Oyo">Oyo</option>
                        <option value="Ogun">Ogun</option>
                        <option value="Benue">Benue</option>
                        <option value="Niger">Niger</option>
                        <option value="Abuja">Abuja FCT</option>
                        <option value="Other">Other 36 States</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold mb-1">Farm / Enterprise Scale</label>
                      <select
                        value={farmSize}
                        onChange={(e) => setFarmSize(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-gray-300 text-sm focus:border-[#005930] outline-none"
                      >
                        <option value="Smallholder (< 20 Ha)">Smallholder (&lt; 20 Ha)</option>
                        <option value="Medium (20 - 100 Ha)">Medium (20 - 100 Ha)</option>
                        <option value="Commercial (> 100 Ha)">Commercial (&gt; 100 Ha)</option>
                        <option value="Processing Plant">Processing Plant</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 py-3 bg-[#005930] hover:bg-[#004726] text-white font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Submit Facility Application
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#005930] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">Application Submitted!</h3>
                <p className="text-xs text-gray-600 mb-6">
                  Thank you, <span className="font-semibold">{farmerName}</span>. Your request for <span className="font-semibold">{appliedProduct}</span> has been logged under Tracking ID: <span className="font-bold text-[#005930]">AGRO-APP-2026-{Math.floor(1000 + Math.random() * 9000)}</span>.
                </p>

                <button
                  onClick={() => setApplyModalOpen(false)}
                  className="w-full py-3 bg-[#005930] text-white font-bold text-sm rounded-xl"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
