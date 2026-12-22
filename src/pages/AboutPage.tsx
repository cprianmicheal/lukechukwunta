import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Building, ShieldCheck, Target, Award, ArrowLeft, ArrowRight, Users, CheckCircle2, Compass, Layers, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentPage, leaders, setActiveLeaderModal } = useApp();
  const [activeLeaderTab, setActiveLeaderTab] = useState<'all' | 'executive' | 'board' | 'management'>('all');

  const filteredLeaders = leaders.filter(l => activeLeaderTab === 'all' || l.category === activeLeaderTab);

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen pt-24 pb-20">
      
      {/* Page Header / Breadcrumb */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-14">
        <div className="flex items-center gap-2 typo-caption text-gray-500 mb-3">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#005930] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#005930] font-semibold">About Luke Chukwunta International</span>
        </div>
        <span className="typo-eyebrow text-[#cca159] block mb-2">
          WHO WE ARE & INSTITUTIONAL GOVERNANCE
        </span>
        <h1 className="typo-h1 text-[#005930]">
          Transforming Nigeria's Agricultural & Publishing Sectors
        </h1>
        <p className="typo-hero-desc text-gray-600 mt-2 max-w-2xl">
          Dedicated to agricultural innovation, oil palm nursery excellence, publishing, and custom digital development.
        </p>
      </div>

      {/* Main Grid: Mandate & Strategic Purpose */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 space-y-20">
        
        {/* Mandate Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#cca159]">
              INSTITUTIONAL MANDATE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Bridging Structured Concessional Capital and Field Agrotech
            </h2>
            <p className="text-base text-gray-700 leading-relaxed">
              Established under a sovereign developmental mandate, Granoo Agrotech resolves the core bottlenecks facing African agriculture: high commercial lending interest rates, prohibitive machinery capital expenditure, lack of ground truth agronomic data, and catastrophic post-harvest loss.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              By deploying shared-service tractor hubs, solar-powered sensor nodes, and blended-finance loan facilities, Granoo ensures that smallholders, commercial estates, and rural cooperatives achieve global commodity export standards with guaranteed off-take pricing.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="p-4 rounded-2xl bg-[#f8faf9] border border-gray-200">
                <div className="text-2xl font-bold text-[#005930]">₦480 Billion</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">Disbursed to over 2.4M registered smallholder farm enterprises</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#f8faf9] border border-gray-200">
                <div className="text-2xl font-bold text-[#005930]">AAA (nga)</div>
                <div className="text-xs text-gray-500 mt-1 font-medium">Sovereign Agri-Credit Rating affirmed by Fitch Ratings & Agusto & Co.</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-gray-100 group">
              <img
                src="/images/gallery/IMG_0188.jpg"
                alt="De LUKE Ezeiji Agro Palm nursery beds and plantation"
                className="w-full h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Mission, Vision, Objectives */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl bg-[#f8faf9] border border-gray-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#005930]/10 text-[#005930] flex items-center justify-center mb-5">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              To empower farmers and agro-industrialists with innovative tools, subsidized finance, and precision telemetry that enables productivity, sustainability, and continental food sovereignty.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#f8faf9] border border-gray-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#005930]/10 text-[#005930] flex items-center justify-center mb-5">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              To be the leading pan-African agricultural development catalyst, doubling grain self-sufficiency while halving water waste and chemical runoff through regenerative smart systems.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#f8faf9] border border-gray-200/90 shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#005930]/10 text-[#005930] flex items-center justify-center mb-5">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Commitment</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Deploying 100% transparent, ESG-compliant financing and low-emission machinery across all 6 geopolitical agricultural corridors with strict anti-corruption safeguards.
            </p>
          </div>
        </div>

        {/* Leadership & Management Team */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#cca159] block mb-2">
              EXECUTIVE GOVERNANCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#005930]">
              Leadership & Management Team
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Guided by distinguished leaders in development banking, precision agronomy, and sovereign capital markets.
            </p>

            {/* Filter Tabs */}
            <div className="flex items-center justify-center gap-2 mt-6 p-1 bg-[#f8faf9] rounded-2xl border border-gray-200 inline-flex">
              <button
                onClick={() => setActiveLeaderTab('all')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeLeaderTab === 'all'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                All Leadership
              </button>
              <button
                onClick={() => setActiveLeaderTab('executive')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeLeaderTab === 'executive'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Executive Directors
              </button>
              <button
                onClick={() => setActiveLeaderTab('board')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeLeaderTab === 'board'
                    ? 'bg-[#005930] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Board of Directors
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredLeaders.map((leader) => (
              <div
                key={leader.id}
                onClick={() => setActiveLeaderModal(leader)}
                className="bg-[#f8faf9] rounded-3xl overflow-hidden border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={leader.photo || (leader.id === 'ceo' ? '/luke_chukwunta_ceo.png' : '/luke_chukwunta_logo.jpg')}
                    alt={leader.name}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#005930] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase">
                    {leader.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#005930] transition-colors leading-snug">
                      {leader.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#cca159] mt-0.5 mb-3">
                      {leader.position}
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-gray-200 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 font-medium">Profile & Bio</span>
                    <span className="text-xs font-bold text-[#005930] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Bio <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
