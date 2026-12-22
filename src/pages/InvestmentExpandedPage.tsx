import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InvestmentOpportunity } from '../types';
import { PageHero } from '../components/PageHero';
import { TrendingUp, DollarSign, CheckCircle, Shield, Building2, Send, X, Clock } from 'lucide-react';

export const InvestmentExpandedPage: React.FC = () => {
  const { investments, submitInvestmentApplication } = useApp();
  const [selectedOpportunity, setSelectedOpportunity] = useState<any | null>(null);

  const [investorName, setInvestorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [investorType, setInvestorType] = useState('Institutional Fund');
  const [amount, setAmount] = useState('$50,000 USD');
  const [message, setMessage] = useState('');

  const [trackingResult, setTrackingResult] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!investorName || !email || !selectedOpportunity) return;

    const res = submitInvestmentApplication({
      opportunityId: selectedOpportunity.id,
      opportunityTitle: selectedOpportunity.title,
      investorName,
      email,
      phone,
      investorType,
      amount,
      message
    });

    setTrackingResult(res.trackingId);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <PageHero
        badge="Partnerships & Enterprise Expansion"
        title="Connecting Businesses Across Borders"
        description="Luke Chukwunta International is built with a global vision: developing business relationships and serving customers in Nigeria, India, United States, United Kingdom, Canada, and other international markets through writing, publishing, website development, and agricultural investment."
        image="/assets/clean/ifc-signing.jpg"
        icon={<TrendingUp className="w-3.5 h-3.5 text-[#cca159]" />}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Markets Banner */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-100 text-[#005930] typo-caption font-semibold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#005930]" />
            <span>Target Global Regions</span>
          </div>
          <h2 className="typo-h2 text-slate-900">
            Our Key International & Domestic Markets
          </h2>
          <p className="typo-secondary text-slate-600 max-w-3xl">
            We believe business opportunities should not be limited by geographical boundaries. Our objective is to make professional writing, publishing, website development, creative branding, and agricultural investment accessible to customers regardless of location.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-3">
            {[
              { country: 'Nigeria', flag: '🇳🇬', role: 'Headquarters & Nursery Base in Enugu State' },
              { country: 'India', flag: '🇮🇳', role: 'Publishing & Digital Commerce Expansion' },
              { country: 'United States', flag: '🇺🇸', role: 'Ebook, Biography & Corporate Content' },
              { country: 'United Kingdom', flag: '🇬🇧', role: 'Creative Writing & Brand Development' },
              { country: 'Canada', flag: '🇨🇦', role: 'Digital Services & International Partners' }
            ].map((m, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center space-y-1">
                <div className="text-2xl">{m.flag}</div>
                <div className="font-bold text-slate-900 text-sm">{m.country}</div>
                <div className="text-[11px] text-slate-500 leading-tight">{m.role}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Investment Opportunities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {investments.map((opp: InvestmentOpportunity) => (
            <div
              key={opp.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-[#005930] uppercase">
                    {opp.sector}
                  </span>
                  <span className={`px-2 py-0.5 text-[10px] font-semibold rounded border ${
                    opp.status === 'Open' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}>
                    {opp.status}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900">{opp.title}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{opp.description}</p>

                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Expected Yield:</span>
                    <span className="font-bold text-[#005930]">{opp.expectedReturn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Min. Ticket:</span>
                    <span className="font-semibold text-slate-800">{opp.minTicket}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Facility Structure:</span>
                    <span className="text-slate-700">{opp.timeline}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedOpportunity(opp)}
                className="w-full py-2.5 bg-[#005930] text-white font-semibold text-xs rounded-lg hover:bg-emerald-900 transition-colors flex items-center justify-center space-x-1"
              >
                <DollarSign className="w-4 h-4" />
                <span>Express Co-Investment Interest</span>
              </button>
            </div>
          ))}
        </div>

        {/* Application Modal */}
        {selectedOpportunity && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white max-w-lg w-full p-6 sm:p-8 rounded-xl shadow-2xl border border-slate-200 space-y-6 relative">
              <button
                onClick={() => {
                  setSelectedOpportunity(null);
                  setTrackingResult(null);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#005930] uppercase tracking-wider">Facility Subscription</span>
                <h3 className="text-xl font-bold text-slate-900">{selectedOpportunity.title}</h3>
              </div>

              {trackingResult ? (
                <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-lg text-center space-y-3">
                  <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-emerald-900 text-lg">Subscription Dispatched</h4>
                  <p className="text-xs text-emerald-800">Your co-financing proposal has been registered on the institutional ledger.</p>
                  <div className="p-3 bg-white border border-emerald-300 rounded font-mono text-sm text-[#005930] font-bold">
                    Tracking ID: {trackingResult}
                  </div>
                  <p className="text-[11px] text-slate-500">You can track this facility status on your User Dashboard.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Investor / Entity Name *</label>
                    <input
                      type="text"
                      required
                      value={investorName}
                      onChange={(e) => setInvestorName(e.target.value)}
                      placeholder="e.g. Horizon Ag Capital LLC"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="invest@horizon.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 415 889 0011"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Investor Category</label>
                      <select
                        value={investorType}
                        onChange={(e) => setInvestorType(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Institutional Fund">Institutional Fund</option>
                        <option value="Development Finance Inst.">Development Finance Inst.</option>
                        <option value="High Net Worth Individual">High Net Worth Individual</option>
                        <option value="Cooperative Treasury">Cooperative Treasury</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">Proposed Commitment</label>
                      <input
                        type="text"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="$50,000 USD"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Additional Guidance / Notes</label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify preferred debt note maturity or equity structure..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#005930] text-white font-semibold rounded-lg hover:bg-emerald-900 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Co-Investment Proposal</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
