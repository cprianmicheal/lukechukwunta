import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { Users, CheckCircle, Upload, Send } from 'lucide-react';

export const FarmersPage: React.FC = () => {
  const { submitFarmerRegistration, submitApplication, seedlingPrices, activeSiteContent } = useApp();
  const currency = activeSiteContent.currencySymbol || '₦';

  const [activeTab, setActiveTab] = useState<'register' | 'credit' | 'training' | 'youth-women'>('register');

  // Official Farmer Registration state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('Nigeria');
  const [state, setState] = useState('');
  const [address, setAddress] = useState('');
  const [farmLocation, setFarmLocation] = useState('');
  const [farmSize, setFarmSize] = useState('250 Hectares');
  const [farmType, setFarmType] = useState('Grain & Cereal Cultivation');
  const [cooperativeName, setCooperativeName] = useState('');
  const [uploadedDocs, setUploadedDocs] = useState<string[]>(['Land_Ownership_Title.pdf', 'Cooperative_Charter.pdf']);
  const [newDocName, setNewDocName] = useState('');

  const [regTrackingId, setRegTrackingId] = useState<string | null>(null);

  // Credit Application state
  const [creditCategory, setCreditCategory] = useState<'Equipment Financing' | 'Agri-Credit Loan' | 'Precision Grant' | 'Regenerative Subsidy'>('Equipment Financing');
  const [creditAmount, setCreditAmount] = useState('$50,000');
  const [creditFarmName, setCreditFarmName] = useState('');
  const [creditSubmitted, setCreditSubmitted] = useState(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !farmLocation) return;

    const res = submitFarmerRegistration({
      fullName,
      email,
      phone,
      country,
      state,
      address,
      farmLocation,
      farmSize,
      farmType,
      cooperativeName,
      documentsCount: uploadedDocs.length
    });

    setRegTrackingId(res.trackingId);
  };

  const handleCreditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !creditFarmName) return;

    submitApplication({
      fullName,
      email,
      phone,
      farmName: creditFarmName,
      location: state || 'Regional Farm Hub',
      acreage: farmSize,
      farmType,
      category: creditCategory,
      amountRequested: creditAmount
    });

    setCreditSubmitted(true);
  };

  const handleAddDoc = () => {
    if (newDocName.trim()) {
      setUploadedDocs([...uploadedDocs, newDocName.trim()]);
      setNewDocName('');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <PageHero
        badge="Planter Support & Nursery Advisory"
        title="Farmers & Plantation Support Center"
        description={`Supplying farmers, plantation investors, and agricultural projects with certified F1 Hybrid Tenera oil palm seedlings (1-mo, 3-mo at ${currency}${seedlingPrices.threeMonth.toLocaleString()}, 8-mo at ${currency}${seedlingPrices.eightMonth.toLocaleString()}, 1-yr at ${currency}${seedlingPrices.oneYear.toLocaleString()}), practical nursery management, and field establishment guidance.`}
        image="/images/gallery/IMG_0186.jpg"
        icon={<Users className="w-3.5 h-3.5 text-[#cca159]" />}
      >
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            onClick={() => setActiveTab('register')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'register'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Official Farm Registration
          </button>
          <button
            onClick={() => setActiveTab('credit')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'credit'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Apply for Credit & Subsidies
          </button>
          <button
            onClick={() => setActiveTab('training')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'training'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Training Bootcamps
          </button>
          <button
            onClick={() => setActiveTab('youth-women')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'youth-women'
                ? 'bg-[#005930] text-white shadow-sm'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
            }`}
          >
            Youth & Women in Ag
          </button>
        </div>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Tab 1: Official Farm Registration */}
        {activeTab === 'register' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="typo-h3 text-slate-900">National Farmer Registry Onboarding</h2>
              <p className="typo-caption text-slate-600 mt-1">
                Complete this form to generate your official registration Tracking ID and register on our network.
              </p>
            </div>

            {regTrackingId ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-center space-y-4">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-2xl font-bold text-emerald-900">Farm Holding Registered Successfully!</h3>
                <p className="text-sm text-emerald-800 max-w-xl mx-auto">
                  Your registration dossier has been logged into our regional verification pipeline. You can use this Tracking ID to verify verification status at any time.
                </p>
                <div className="inline-block p-4 bg-white border border-emerald-300 rounded-lg text-xl font-mono text-[#005930] font-bold shadow-xs">
                  Tracking ID: {regTrackingId}
                </div>
                <div className="pt-2">
                  <button
                    onClick={() => setRegTrackingId(null)}
                    className="px-6 py-2.5 bg-[#005930] text-white font-semibold text-sm rounded-lg hover:bg-emerald-900"
                  >
                    Register Another Holding
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-6 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alhaji Musa Danladi"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="musa.danladi@kanofarms.ng"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 802 334 5566"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Country</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">State / Province *</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Kano State"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Farm Location Corridor *</label>
                    <input
                      type="text"
                      required
                      value={farmLocation}
                      onChange={(e) => setFarmLocation(e.target.value)}
                      placeholder="e.g. Kano River Project Sector B"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Farm Size / Hectareage</label>
                    <select
                      value={farmSize}
                      onChange={(e) => setFarmSize(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Smallholder (<10 Ha)">Smallholder (&lt;10 Ha)</option>
                      <option value="Medium Scale (10 - 100 Ha)">Medium Scale (10 - 100 Ha)</option>
                      <option value="Commercial (100 - 500 Ha)">Commercial (100 - 500 Ha)</option>
                      <option value="Enterprise Consortium (>500 Ha)">Enterprise Consortium (&gt;500 Ha)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Primary Farming Category</label>
                    <select
                      value={farmType}
                      onChange={(e) => setFarmType(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Grain & Cereal Cultivation">Grain & Cereal Cultivation</option>
                      <option value="Cassava & Tuber Production">Cassava & Tuber Production</option>
                      <option value="Livestock & Dairy Farming">Livestock & Dairy Farming</option>
                      <option value="Aquaculture & Fish Hatchery">Aquaculture & Fish Hatchery</option>
                      <option value="Horticulture & Greenhouse Veg">Horticulture & Greenhouse Veg</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Affiliated Cooperative Name</label>
                    <input
                      type="text"
                      value={cooperativeName}
                      onChange={(e) => setCooperativeName(e.target.value)}
                      placeholder="e.g. Kano Valley Farmers Cooperative"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Residential / Headquarters Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Full physical address"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:ring-2 focus:ring-[#005930] outline-none"
                  />
                </div>

                {/* Document Attachment Simulator */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800 text-xs flex items-center">
                      <Upload className="w-4 h-4 text-[#005930] mr-1.5" />
                      Land Ownership Certificates & ID Attachments ({uploadedDocs.length} attached)
                    </span>
                  </div>

                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={newDocName}
                      onChange={(e) => setNewDocName(e.target.value)}
                      placeholder="e.g. Certificate_of_Occupancy_2026.pdf"
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleAddDoc}
                      className="px-4 py-1.5 bg-slate-800 text-white rounded text-xs font-semibold hover:bg-slate-900"
                    >
                      Attach File
                    </button>
                  </div>

                  <ul className="text-xs text-slate-600 space-y-1 font-mono">
                    {uploadedDocs.map((doc, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#005930] text-white font-bold rounded-lg hover:bg-emerald-900 transition-colors shadow-sm"
                >
                  Submit Official Registration & Generate Tracking ID
                </button>
              </form>
            )}
          </div>
        )}

        {/* Tab 2: Apply for Credit & Subsidies */}
        {activeTab === 'credit' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-2xl font-bold text-slate-900">Subsidized Agri-Credit & Equipment Application</h2>
              <p className="text-xs text-slate-600 mt-1">
                Apply for zero-interest machinery leases, precision IoT grants, and fertilizer subsidies.
              </p>
            </div>

            {creditSubmitted ? (
              <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                <h3 className="font-bold text-emerald-900 text-lg">Credit Application Received</h3>
                <p className="text-xs text-emerald-800">
                  Your request for {creditCategory} ({creditAmount}) has been submitted to the risk underwriting team.
                </p>
                <button
                  onClick={() => setCreditSubmitted(false)}
                  className="px-4 py-2 bg-[#005930] text-white font-semibold text-xs rounded-lg"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreditSubmit} className="space-y-4 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alhaji Musa Danladi"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="musa.danladi@kanofarms.ng"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Farm Name *</label>
                    <input
                      type="text"
                      required
                      value={creditFarmName}
                      onChange={(e) => setCreditFarmName(e.target.value)}
                      placeholder="Kano Integrated Seed Farm"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Credit Category *</label>
                    <select
                      value={creditCategory}
                      onChange={(e) => setCreditCategory(e.target.value as any)}
                      className="w-full p-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Equipment Financing">Equipment Financing (Combines / Tractors)</option>
                      <option value="Agri-Credit Loan">Agri-Credit Loan (Input Working Capital)</option>
                      <option value="Precision Grant">Precision Grant (IoT Sensors & Drones)</option>
                      <option value="Regenerative Subsidy">Regenerative Carbon Biochar Subsidy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Amount / Lease Value Requested</label>
                  <input
                    type="text"
                    value={creditAmount}
                    onChange={(e) => setCreditAmount(e.target.value)}
                    placeholder="$50,000"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#005930] text-white font-bold rounded-lg hover:bg-emerald-900 transition-colors"
                >
                  Submit Credit Application
                </button>
              </form>
            )}
          </div>
        )}

        {/* Tab 3: Training */}
        {activeTab === 'training' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              Agronomy Training & Certification Academies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 border border-slate-200 rounded-lg space-y-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-[#005930] uppercase">Technical Certification</span>
                <h3 className="font-bold text-slate-900 text-lg">Drone Flight & Remote Sensing Certification</h3>
                <p className="text-xs text-slate-600">3-week hands-on RTK flight training, multi-spectral thermal calibration, and autonomous bio-spray mission programming.</p>
                <div className="text-xs font-semibold text-[#005930] pt-2">Next Cohort: May 04, 2026 (Ibadan Hub)</div>
              </div>

              <div className="p-5 border border-slate-200 rounded-lg space-y-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-[#005930] uppercase">Soil Management</span>
                <h3 className="font-bold text-slate-900 text-lg">Precision Soil Moisture & Fertigation Masterclass</h3>
                <p className="text-xs text-slate-600">2-day intensive workshop for cooperative leads on reading ground sensor telemetry and optimizing drip fertigation.</p>
                <div className="text-xs font-semibold text-[#005930] pt-2">Next Cohort: May 18, 2026 (Kaduna Hub)</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Youth & Women */}
        {activeTab === 'youth-women' && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              Youth & Women in Agribusiness Empowerment Initiative
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Agrotech allocates 35% of all subsidized equipment leases and precision soil hardware grants specifically to female-led farming unions and young tech-enabled agripreneurs under the age of 35.
            </p>
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 space-y-1">
              <div className="font-bold">Over $14M disbursed to 18,500 women and youth smallholders in 2025.</div>
              <div>Priority processing applied automatically for female-headed farming cooperatives.</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
