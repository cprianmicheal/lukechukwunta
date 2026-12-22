import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { initialPartners } from '../data/initialData';
import { Partner } from '../types';
import { PageHero } from '../components/PageHero';
import { Building2, Target, Eye, ShieldCheck, Users, Award, TrendingUp, ChevronRight } from 'lucide-react';

interface Props {
  subSection?: 'overview' | 'mission-vision' | 'leadership' | 'board' | 'partners' | 'impact';
}

export const AboutExpandedPage: React.FC<Props> = ({ subSection }) => {
  const { leaders, impactStats, setActiveLeaderModal, activeSiteContent } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'mission-vision' | 'board' | 'impact'>(
    subSection === 'leadership' || subSection === 'partners' ? 'overview' : (subSection as any) || 'overview'
  );

  const boardLeaders = leaders.filter((l) => l.category === 'board' || l.id.includes('board') || l.id === 'agropalm-dir');

  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      {/* Hero Banner */}
      <PageHero
        badge={`About ${activeSiteContent.ceoName}`}
        title={`About ${activeSiteContent.ceoName}`}
        description={activeSiteContent.aboutOverview}
        image="/images/gallery/IMG_0188.jpg"
      >
        {/* Sub Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-2">
          {[
            { id: 'overview', label: 'Founder & Overview' },
            { id: 'mission-vision', label: 'Mission & Vision' },
            { id: 'board', label: 'Agricultural Operations' },
            { id: 'impact', label: 'Core Philosophy' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg typo-btn transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#005930] text-white shadow-sm border border-[#005930]'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Tab Content: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden border-4 border-[#cca159] shadow-lg shrink-0 group">
                  <img
                    src="/luke_chukwunta_ceo.png"
                    alt={activeSiteContent.ceoName}
                    data-protected="true"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2 flex-1">
                  <div className="inline-block px-3 py-1 bg-emerald-50 text-[#005930] typo-caption font-bold uppercase tracking-wider rounded-md border border-emerald-200">
                    Executive Profile
                  </div>
                  <h2 className="typo-h2 text-slate-900">
                    {activeSiteContent.ceoName}
                  </h2>
                  <p className="typo-secondary font-semibold text-[#cca159]">
                    {activeSiteContent.ceoTitle}
                  </p>
                  <p className="typo-body text-slate-600 pt-2">
                    {activeSiteContent.aboutOverview}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-700 typo-secondary pt-4 border-t border-slate-100">
                <div className="space-y-4">
                  <h3 className="typo-h4 text-[#005930]">
                    Agricultural Business & Enterprise
                  </h3>
                  <p>
                    As the owner of De LUKE Ezeiji Agro Palm Nigeria Limited, {activeSiteContent.ceoName} is focused on supplying quality F1 Hybrid Tenera oil palm seedlings to farmers, plantation investors, agricultural entrepreneurs, and individuals interested in oil palm cultivation.
                  </p>
                  <p>
                    The business provides Tenera seedlings at different growth stages (1-month, 3-month, 8-month, and 1-year) and emphasizes the importance of appropriate planting practices, seedling establishment, plantation maintenance, and long-term agricultural planning.
                  </p>
                </div>

                <div className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h3 className="typo-h4 text-slate-900 flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-[#005930]" />
                    <span>Educational Background</span>
                  </h3>
                  <p className="typo-caption text-slate-600">
                    {activeSiteContent.ceoName} completed his primary and secondary schooling in Aninri Local Government Area of Enugu State, Nigeria:
                  </p>
                  <ul className="space-y-2 typo-caption font-medium text-slate-700">
                    <li className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-[#cca159] shrink-0 mt-0.5 mr-1" />
                      <span><strong>Primary Education:</strong> Community School 1, Ezinesi, Oduma, Aninri, Enugu State.</span>
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-[#cca159] shrink-0 mt-0.5 mr-1" />
                      <span><strong>Secondary Education:</strong> Community Secondary School, Amankanu, Ohofia Oduma, Aninri, Enugu State.</span>
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="w-4 h-4 text-[#cca159] shrink-0 mt-0.5 mr-1" />
                      <span><strong>Business Location:</strong> {activeSiteContent.contactAddress}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center mb-3">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="typo-card-title text-slate-900">124,500+ Farmers</h3>
                <p className="typo-caption text-slate-600 mt-1">Integrated into precision soil IoT grids and guaranteed off-take contracts.</p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center mb-3">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="typo-card-title text-slate-900">480,000 Hectares</h3>
                <p className="typo-caption text-slate-600 mt-1">Cultivated with multi-spectral satellite surveillance & precision drip hydrology.</p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-[#005930] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="typo-card-title text-slate-900">78 Institutional Partners</h3>
                <p className="typo-caption text-slate-600 mt-1">Multilateral finance institutions, central banks, and agronomics research institutes.</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: Mission & Vision */}
        {activeTab === 'mission-vision' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-900 text-[#cca159] flex items-center justify-center font-bold">
                <Target className="w-6 h-6 text-[#cca159]" />
              </div>
              <h2 className="typo-h3 text-slate-900">Our Institutional Mission</h2>
              <p className="typo-body text-slate-700">
                {activeSiteContent.aboutMission}
              </p>
              <ul className="space-y-2 typo-caption font-medium text-slate-600 pt-2">
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Expand quality F1 Hybrid Tenera oil palm distribution nationwide</li>
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Deliver creative writing, publishing & digital design globally</li>
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Guarantee transparent service and agricultural advisory</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-900 text-[#cca159] flex items-center justify-center font-bold">
                <Eye className="w-6 h-6 text-[#cca159]" />
              </div>
              <h2 className="typo-h3 text-slate-900">Our Strategic Vision</h2>
              <p className="typo-body text-slate-700">
                {activeSiteContent.aboutVision}
              </p>
              <ul className="space-y-2 typo-caption font-medium text-slate-600 pt-2">
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Pioneer high-yielding hybrid agro-nursery excellence in Nigeria</li>
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Foster entrepreneurship across publishing, tech & agriculture</li>
                <li className="flex items-center"><ChevronRight className="w-4 h-4 text-[#005930] mr-1" /> Deliver reliable, timely services to domestic & global clients</li>
              </ul>
            </div>
          </div>
        )}

        {/* Tab Content: Board of Directors / Agricultural Operations */}
        {activeTab === 'board' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Agricultural Operations & Leadership
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Distinguished agronomy research fellows and operational leadership providing direction for F1 Hybrid Tenera seedling production.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {boardLeaders.map((leader) => (
                <div
                  key={leader.id}
                  onClick={() => setActiveLeaderModal(leader)}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex space-x-4 items-start"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-800 text-[#cca159] flex items-center justify-center font-bold text-xl shrink-0">
                    {leader.name.charAt(0)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-base">{leader.name}</h3>
                    <p className="text-xs font-semibold text-[#005930]">{leader.position}</p>
                    <p className="text-xs text-slate-500">{leader.qualifications}</p>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-2">{leader.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Content: Impact Index */}
        {activeTab === 'impact' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                National Impact Audit & Key Metrics
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Audited operational indicators across rural farming cooperatives, equipment hubs, and job creation.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {impactStats.map((stat) => (
                <div key={stat.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.label}</span>
                  <div className="text-3xl font-extrabold text-[#005930]">
                    {stat.prefix}{stat.value.toLocaleString()}{stat.suffix}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
