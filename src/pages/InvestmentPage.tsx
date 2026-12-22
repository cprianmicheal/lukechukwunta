import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DollarSign, TrendingUp, ShieldCheck, CheckCircle2, ArrowRight, Download, Calculator, Building, FileText, QrCode, X } from 'lucide-react';

export const InvestmentPage: React.FC = () => {
  const { setCurrentPage, investments, setActiveDocument } = useApp();

  // Calculator State
  const [loanAmount, setLoanAmount] = useState(50000000); // 50M Naira
  const [loanDurationYears, setLoanDurationYears] = useState(5);
  const [interestRate, setInterestRate] = useState(8.5); // Subsidized developmental agri-credit rate

  const totalPayments = loanDurationYears * 12;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1)
  );
  const totalRepayment = monthlyPayment * totalPayments;

  // Prospectus Modal
  const [prospectusOpen, setProspectusOpen] = useState(false);

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen pt-24 pb-20">
      
      {/* Page Header */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-14">
        <div className="flex items-center gap-2 typo-caption text-gray-500 mb-3">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#005930] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#005930] font-semibold">Investor Relations & Capital Allocation</span>
        </div>
        <span className="typo-eyebrow text-[#cca159] block mb-2">
          SOVEREIGN CAPITAL & TREASURY
        </span>
        <h1 className="typo-h1 text-[#005930]">
          Investor Relations & Capital Allocation
        </h1>
        <p className="typo-hero-desc text-gray-600 mt-2 max-w-2xl">
          Transparent access to our audited balance sheet, green agro-financing structures, multilateral co-financing packages, and superior credit ratings.
        </p>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 space-y-20">
        
        {/* Investor Relations Mandate Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <span className="typo-eyebrow text-[#cca159]">
              INSTITUTIONAL INVESTOR MANDATE
            </span>
            <h2 className="typo-h2 text-gray-900">
              Driving Sustainable Development with Robust Capital Structure
            </h2>
            <p className="text-base text-gray-700 leading-relaxed">
              Agrotech is Nigeria's foremost Agricultural Development Finance Institution, driving inclusive and sustainable agricultural transformation for over two decades. Through long-term concessionary financing and sovereign partnerships, Agrotech empowers commercial farms, cooperatives, and processing enterprises across all sectors to scale impact and deliver superior economic value.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our Investor Relations platform provides institutional investors with full disclosures on financial performance, risk management frameworks, ESG indicators, and sovereign guarantees across all agricultural focus areas.
            </p>

            {/* Credit Ratings Strip */}
            <div className="grid grid-cols-3 gap-3 pt-3">
              <div className="p-4 bg-[#f8faf9] rounded-2xl border border-gray-200 text-center">
                <div className="text-xl font-bold text-[#005930]">AAA (nga)</div>
                <div className="text-[11px] text-gray-500 font-semibold mt-0.5">Fitch Ratings</div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">Stable Outlook</div>
              </div>

              <div className="p-4 bg-[#f8faf9] rounded-2xl border border-gray-200 text-center">
                <div className="text-xl font-bold text-[#005930]">Aaa</div>
                <div className="text-[11px] text-gray-500 font-semibold mt-0.5">Agusto & Co.</div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">Superior Quality</div>
              </div>

              <div className="p-4 bg-[#f8faf9] rounded-2xl border border-gray-200 text-center">
                <div className="text-xl font-bold text-[#005930]">AAA (NG)</div>
                <div className="text-[11px] text-gray-500 font-semibold mt-0.5">GCR Ratings</div>
                <div className="text-[10px] text-emerald-600 font-bold mt-1">Highest Investment</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-100 group">
              <img
                src="/images/gallery/IMG_0189.jpg"
                alt="De LUKE Ezeiji Agro Palm commercial plantation estate"
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

        </div>

        {/* ₦250 Billion Series 1 Green Bond Section */}
        <div className="bg-[#005930] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block bg-white/20 text-[#f2cb63] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                SEC Approved Capital Instrument
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                ₦250 Billion Series 1 Fixed-Rate Green Agro-Bond
              </h3>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                Registered under the US$1.0 Billion Medium-Term Multi-Currency Programme. Proceeds are dedicated 100% to certified green assets: solar-powered irrigation boreholes, zero-emission cold storage hubs, and soil organic carbon sequestration initiatives.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                <div className="p-3 bg-white/10 rounded-xl">
                  <div className="text-white/70">Coupon Rate</div>
                  <div className="text-base font-bold text-[#f2cb63]">14.50% p.a.</div>
                </div>
                <div className="p-3 bg-white/10 rounded-xl">
                  <div className="text-white/70">Maturity Tenor</div>
                  <div className="text-base font-bold text-white">7 Years</div>
                </div>
                <div className="p-3 bg-white/10 rounded-xl">
                  <div className="text-white/70">Tax Treatment</div>
                  <div className="text-base font-bold text-emerald-300">100% Tax Exempt</div>
                </div>
                <div className="p-3 bg-white/10 rounded-xl">
                  <div className="text-white/70">Guarantor</div>
                  <div className="text-base font-bold text-white">Sovereign DFI</div>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => setProspectusOpen(true)}
                  className="px-6 py-3 bg-[#cca159] hover:bg-[#b88f47] text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Bond Prospectus</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-white text-gray-900 rounded-2xl shadow-xl">
              <div className="w-36 h-36 p-2 bg-gray-50 border border-gray-200 rounded-xl mb-3 flex items-center justify-center">
                <QrCode className="w-28 h-28 text-[#005930]" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#005930]">
                Scan for Term Sheet
              </span>
              <span className="text-[11px] text-gray-500 text-center mt-1">
                SEC Direct Issuer Filing & Trustee Agreement
              </span>
            </div>

          </div>
        </div>

        {/* Multilateral Partnerships & Senior Loan Signing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-gray-100 group">
              <img
                src="/images/gallery/IMG_0195.jpg"
                alt="De LUKE Ezeiji Agro Palm germinated hybrid seedling trays inspection"
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cca159]">
              MULTILATERAL CO-FINANCING
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#005930] leading-tight">
              Agrotech and IFC Sign US$50 Million Senior Loan Package
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Agrotech and the International Finance Corporation (IFC) have concluded a US$50 million, seven-year senior loan agreement as part of up to US$100 million total investment package.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              The facility empowers Nigerian agribusinesses to acquire precision irrigation fleets, construct climate-resilient cold chain hubs, and obtain international food safety certifications to access European and Gulf food export corridors.
            </p>
            
            <div className="p-4 bg-[#f8faf9] rounded-2xl border border-gray-200 text-xs text-gray-600">
              <strong>Participating Partners:</strong> Bank of Industry, International Finance Corporation, African Development Bank, Central Bank of Nigeria.
            </div>
          </div>
        </div>

        {/* Concessionary Financing Calculator */}
        <div className="bg-[#f8faf9] rounded-3xl p-8 sm:p-12 border border-gray-200">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cca159] block mb-1">
              FINANCIAL MODELING
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#005930]">
              Agri-Credit & Lease Repayment Estimator
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mt-2">
              Calculate quarterly or monthly repayment structures supported by sovereign concessionary interest subsidies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-gray-700 mb-2">
                  <span>Financing Amount (₦ Naira)</span>
                  <span className="text-[#005930] font-bold text-sm">₦{loanAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="5000000"
                  max="250000000"
                  step="2500000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full accent-[#005930] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>₦5 Million</span>
                  <span>₦250 Million Max Commercial Line</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-semibold text-gray-700 mb-2">
                  <span>Repayment Term</span>
                  <span className="text-[#005930] font-bold text-sm">{loanDurationYears} Years ({loanDurationYears * 12} Months)</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  step="1"
                  value={loanDurationYears}
                  onChange={(e) => setLoanDurationYears(Number(e.target.value))}
                  className="w-full accent-[#005930] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-1">
                  <span>1 Year</span>
                  <span>7 Years Sovereign Max</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between text-xs">
                <span className="text-gray-600 font-medium">Subsidized Concessionary APR</span>
                <span className="font-bold text-[#005930]">8.5% Fixed p.a.</span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
              <span className="text-xs uppercase font-semibold text-gray-400 tracking-wider">
                Indicative Repayment Schedule
              </span>
              <div>
                <div className="text-xs text-gray-500">Estimated Monthly Installment</div>
                <div className="text-3xl font-extrabold text-[#005930]">
                  ₦{monthlyPayment.toLocaleString()}
                  <span className="text-xs text-gray-400 font-normal"> / month</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100 text-xs">
                <div>
                  <div className="text-gray-400 text-[11px]">Total Repayment</div>
                  <div className="font-bold text-gray-900">₦{totalRepayment.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-[11px]">Guarantor Coverage</div>
                  <div className="font-bold text-[#005930]">Sovereign Supported</div>
                </div>
              </div>

              <button
                onClick={() => setCurrentPage('products')}
                className="w-full py-3 bg-[#005930] hover:bg-[#004726] text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Proceed to Explore Financing Products</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Prospectus Download Modal */}
      {prospectusOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-200">
            <button
              onClick={() => setProspectusOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <span className="text-[11px] font-bold text-[#cca159] uppercase tracking-widest block mb-1">
                SEC REGULATORY DOCUMENT
              </span>
              <h3 className="text-xl font-bold text-[#005930]">
                ₦250 Billion Green Agro-Bond Prospectus
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Series 1 Offering Memorandum, Covenants & ESG Verification
              </p>
            </div>

            <div className="space-y-3 bg-[#f8faf9] p-5 rounded-2xl border border-gray-200 text-xs mb-6">
              <div className="flex justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">Issuer:</span>
                <span className="font-bold text-gray-900">Agrotech Development Finance Bank PLC</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">Instrument:</span>
                <span className="font-bold text-gray-900">Senior Secured Fixed Rate Green Note</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-medium">Coupon:</span>
                <span className="font-bold text-[#005930]">14.50% Semi-Annual</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 font-medium">Ratings:</span>
                <span className="font-bold text-gray-900">Fitch AAA(nga) · Agusto Aaa</span>
              </div>
            </div>

            <button
              onClick={() => {
                setProspectusOpen(false);
                setActiveDocument({
                  id: 'prospectus-2026',
                  title: '₦250B Series 1 Green Agro-Bond Prospectus & Information Memorandum',
                  category: 'Capital Markets Prospectus',
                  date: 'November 2026',
                  pages: 184,
                  fileSize: '16.4 MB',
                  abstract: 'Official SEC-approved offering memorandum, covenant structure, asset-backing schedule, and green taxonomy verification.'
                });
              }}
              className="w-full py-3.5 bg-[#005930] hover:bg-[#004726] text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Full Prospectus (PDF)</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
