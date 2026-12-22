import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Download, Calendar, MapPin, Search, ChevronDown, ChevronUp, HelpCircle, Newspaper, Image as ImageIcon, QrCode } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const { setCurrentPage, publications, news, events, setActiveDocument } = useApp();
  const [activeTab, setActiveTab] = useState<'publications' | 'reports' | 'news' | 'events' | 'faqs'>('reports');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const annualReports = [
    {
      year: '2024',
      title: '2024 Annual Report & Accounts',
      subtitle: 'Catalyzing Sustainable Agricultural Development',
      size: '14.2 MB · PDF',
      summary: 'Audited financial statements, portfolio expansion to ₦480B, ESG metrics, and nationwide harvest yield audits.'
    },
    {
      year: '2023',
      title: '2023 Annual Report & Accounts',
      subtitle: 'Catalyzing Sustainable Development',
      size: '11.8 MB · PDF',
      summary: 'Operational milestones, risk management framework, sovereign credit rating affirmation, and balance sheet growth.'
    },
    {
      year: '2025',
      title: '2025 Sustainability & ESG Disclosures',
      subtitle: 'Green Bond & Climate Adaptation Review',
      size: '8.4 MB · PDF',
      summary: 'Detailed reporting on 4.2M tons CO2 carbon sequestration and renewable solar irrigation water savings.'
    }
  ];

  const faqs = [
    {
      q: 'How does Granoo structure smallholder machinery leasing?',
      a: 'Through our decentralized FarmHub network, verified farmers can book combine harvesters, automated seed drills, and drone sprayers on a pay-per-hectare schedule. Fuel, certified operator, and GPS telemetry monitoring are included in the subsidized fee.'
    },
    {
      q: 'What are the eligibility criteria for the 8.5% concessionary Agri-Credit loan?',
      a: 'Applicants must operate at least 20 hectares of arable land, be registered with a local recognized farming cooperative, and permit our agronomy team to install a minimum of 2 Horizon soil sensor nodes for crop health surveillance.'
    },
    {
      q: 'How does the Horizon™ Sensor Node transmit data without mobile cellular towers?',
      a: 'Each Horizon node utilizes long-range LoRaWAN radio frequencies, transmitting telemetry up to 15 kilometers to a regional solar-powered gateway tower. The gateway uploads packet batches directly to our satellite uplink.'
    },
    {
      q: 'Can international investors participate in the ₦250 Billion Green Agro-Bond?',
      a: 'Yes. Qualified institutional buyers (QIBs), pension fund administrators (PFAs), and accredited climate development funds can subscribe through our designated sovereign trustee bank. The facility offers a 14.50% tax-exempt annual coupon.'
    },
    {
      q: 'How does Granoo ensure data privacy for participating commercial estates?',
      a: 'All field boundary telemetry, soil chemistry results, and yield forecasts belong exclusively to the registered landowner under ISO 27001 encrypted standards. Data is never monetized or shared with third-party commodity speculators.'
    }
  ];

  const filteredPublications = publications.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.abstract.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen pt-24 pb-20">
      
      {/* Page Header */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-10">
        <div className="flex items-center gap-2 typo-caption text-gray-500 mb-3">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#005930] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#005930] font-semibold">Publications & Knowledge Centre</span>
        </div>
        <span className="typo-eyebrow text-[#cca159] block mb-2">
          REPORTS & AGRICULTURAL KNOWLEDGE
        </span>
        <h1 className="typo-h1 text-[#005930]">
          Annual Reports, Publications & Media
        </h1>
        <p className="typo-hero-desc text-gray-600 mt-2 max-w-2xl">
          Access official audited annual accounts, agronomic soil carbon research, press releases, regulatory filings, and upcoming summits.
        </p>
      </div>

      {/* Tabs Bar */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-2 bg-[#f8faf9] rounded-2xl border border-gray-200">
          
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'reports'
                  ? 'bg-[#005930] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Annual Reports & Accounts
            </button>
            <button
              onClick={() => setActiveTab('publications')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'publications'
                  ? 'bg-[#005930] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Policy & Research ({publications.length})
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'news'
                  ? 'bg-[#005930] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              News Releases ({news.length})
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'events'
                  ? 'bg-[#005930] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Events & Summits ({events.length})
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`px-5 py-2.5 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                activeTab === 'faqs'
                  ? 'bg-[#005930] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Institutional FAQs
            </button>
          </div>

          {activeTab === 'publications' && (
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Search research..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-3.5 py-2 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#005930]"
              />
            </div>
          )}

        </div>
      </div>

      {/* Tab Contents */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* TAB 1: Annual Reports & Accounts with Concentric Circle Graphic Book Covers */}
        {activeTab === 'reports' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-[#005930]">
                Official Audited Annual Reports & Financial Accounts
              </h2>
              <p className="text-gray-600 text-sm mt-1">
                Full-year consolidated financial statements affirmed by independent external auditors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {annualReports.map((report, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                >
                  {/* Concentric circle graphical motif cover */}
                  <div className="relative h-64 bg-gradient-to-br from-[#d4edf4] to-[#b8e1ec] p-6 flex flex-col justify-between overflow-hidden">
                    <div className="flex items-center justify-between z-10">
                      <span className="text-xs font-bold text-[#005930] tracking-wider uppercase">
                        AGROTECH DEVELOPMENT BANK
                      </span>
                      <span className="text-xs bg-[#005930] text-white px-2.5 py-0.5 rounded-full font-bold">
                        {report.year}
                      </span>
                    </div>

                    <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 w-48 h-48 rounded-full border-12 border-[#005930]/20 pointer-events-none" />
                    <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 w-36 h-36 rounded-full border-8 border-[#005930]/30 pointer-events-none" />

                    <div className="z-10 mt-auto">
                      <div className="text-3xl font-extrabold text-[#005930] mb-1">
                        {report.year}
                      </div>
                      <div className="text-sm font-bold text-gray-800">
                        Annual Report & Accounts
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-gray-900 mb-1">
                        {report.title}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">{report.subtitle}</p>
                      <p className="text-xs text-gray-600 leading-relaxed mb-4">
                        {report.summary}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[11px] text-gray-400 font-medium">{report.size}</span>
                      <button
                        onClick={() => {
                          setActiveDocument({
                            id: `doc-${report.year}`,
                            title: report.title,
                            category: 'Annual Report',
                            date: report.year,
                            pages: 140,
                            fileSize: report.size,
                            abstract: report.summary
                          });
                        }}
                        className="text-sm font-bold text-gray-900 underline hover:text-[#005930] transition-colors cursor-pointer flex items-center gap-1.5"
                      >
                        <span>Download</span>
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Policy & Research Publications */}
        {activeTab === 'publications' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPublications.map((pub) => (
              <div
                key={pub.id}
                className="p-6 rounded-3xl bg-[#f8faf9] border border-gray-200 flex flex-col justify-between hover:shadow-lg transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#005930] bg-[#005930]/10 px-2.5 py-0.5 rounded-full">
                      {pub.category}
                    </span>
                    <span className="text-[11px] text-gray-500">{pub.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-[#005930] transition-colors">
                    {pub.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed mt-2.5 mb-6">
                    {pub.abstract}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">{pub.pages} Pages · {pub.fileSize}</span>
                  <button
                    onClick={() => setActiveDocument(pub)}
                    className="font-bold text-[#005930] underline hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Download</span>
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: News Releases */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            {news.map((item) => (
              <div
                key={item.id}
                className="p-6 sm:p-8 rounded-3xl bg-[#f8faf9] border border-gray-200 flex flex-col sm:flex-row gap-6 items-center hover:shadow-md transition-shadow"
              >
                <div className="w-full sm:w-64 h-48 sm:h-44 rounded-2xl overflow-hidden border border-gray-200 shrink-0 group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="font-bold text-[#cca159] uppercase">{item.category}</span>
                    <span>·</span>
                    <span>{item.date}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 hover:text-[#005930] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {item.content}
                  </p>
                  <div className="pt-2 text-xs font-semibold text-[#005930]">
                    By {item.author}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Events & Summits */}
        {activeTab === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="rounded-3xl bg-[#f8faf9] border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="p-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#005930] bg-[#005930]/10 px-2.5 py-0.5 rounded-full">
                      {evt.type}
                    </span>
                    <span className="text-xs text-[#cca159] font-bold">{evt.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 leading-snug">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {evt.description}
                  </p>

                  <div className="text-xs text-gray-500 space-y-1 pt-2 border-t border-gray-200">
                    <div><strong>Venue:</strong> {evt.venue}</div>
                    <div><strong>Location:</strong> {evt.location}</div>
                  </div>
                </div>

                <div className="p-7 pt-0">
                  <button
                    onClick={() => alert(`Registration confirmed for ${evt.title}. Delegate pass sent.`)}
                    className="w-full py-2.5 bg-[#005930] hover:bg-[#004726] text-white text-xs font-bold rounded-xl transition-all cursor-pointer text-center"
                  >
                    Reserve Delegate Seat
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: FAQs */}
        {activeTab === 'faqs' && (
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#f8faf9] border border-gray-200 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between font-semibold text-sm text-gray-900 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#005930] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
};
