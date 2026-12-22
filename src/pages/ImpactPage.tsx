import React from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Users, CheckCircle2, Award, ArrowRight, ShieldCheck, Droplets, Leaf, Sparkles, Building } from 'lucide-react';

export const ImpactPage: React.FC = () => {
  const { setCurrentPage, impactStats, successStories } = useApp();

  const awardsList = [
    {
      title: 'Sustainable Agrotech Institution of the Year 2026',
      org: 'African Banker Awards 2026',
      date: 'May 2026',
      desc: 'Recognised for pioneering sovereign green agro-bonds and climate-smart smallholder irrigation facilities across West Africa.',
      image: '/assets/clean/award-plaque.jpg'
    },
    {
      title: 'Excellence in Digital Agrotech Financing 2026',
      org: 'Global Finance Sustainable Finance Awards',
      date: 'April 2026',
      desc: 'Awarded for deploying instantaneous digital credit assessment, ground telemetry, and input vouchers to 2.4M farmers.',
      image: '/assets/clean/award-globe.jpg'
    },
    {
      title: 'Outstanding Rural Food Security Impact Award',
      org: 'International Food Security Council',
      date: 'November 2025',
      desc: 'Honouring the activation of 42 regional processing hubs and 1.8M hectares of precision-farmed cereal corridors.',
      image: '/assets/clean/award-plaque.jpg'
    }
  ];

  return (
    <div className="w-full bg-white text-gray-900 min-h-screen pt-24 pb-20">
      
      {/* Page Header / Breadcrumb */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-14">
        <div className="flex items-center gap-2 typo-caption text-gray-500 mb-3">
          <button onClick={() => setCurrentPage('home')} className="hover:text-[#005930] transition-colors cursor-pointer">Home</button>
          <span>/</span>
          <span className="text-[#005930] font-semibold">Development Impact & Results</span>
        </div>
        <span className="typo-eyebrow text-[#cca159] block mb-2">
          DEVELOPMENT OUTCOMES & RECOGNITION
        </span>
        <h1 className="typo-h1 text-[#005930]">
          Grassroots Agricultural Transformation
        </h1>
        <p className="typo-hero-desc text-gray-600 mt-2 max-w-2xl">
          Measurable, audited outcomes across 1.8 million cultivated hectares, advancing national food self-reliance, smallholder prosperity, and aquifer conservation.
        </p>
      </div>

      {/* Main Impact Banner: Catalysing Agricultural Growth & Diversification (Inspired by sec-072.jpg) */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-20">
        <div className="bg-[#f8faf9] rounded-3xl p-8 sm:p-12 border border-gray-200/90 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Tech Hub Workstation Image */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-black/10 group">
                <img
                  src="/images/gallery/IMG_0186.jpg"
                  alt="De LUKE Ezeiji Agro Palm modern automated canopy and nursery facility"
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute -bottom-4 right-4 bg-[#005930] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#f2cb63]" />
                <span>6 Regional Tech Hubs</span>
              </div>
            </div>

            {/* Prose */}
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest mb-2">
                STRATEGIC FOOTPRINT
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#005930] leading-tight mb-4">
                Catalysing agricultural growth & diversification
              </h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                We consistently utilise our branch network, field agronomists, and strategic partnerships to catalyse agricultural growth and diversification, economic prosperity, and food security in Nigeria.
              </p>

              {/* 4 Quick Stat Badges */}
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-2xl font-bold text-[#005930]">₦480B+</div>
                  <div className="text-[11px] font-semibold text-gray-500 uppercase mt-0.5">Agro-Financing</div>
                </div>
                <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
                  <div className="text-2xl font-bold text-[#005930]">2.4M+</div>
                  <div className="text-[11px] font-semibold text-gray-500 uppercase mt-0.5">Farmers Reached</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* AWARDS & RECOGNITION SHOWCASE */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-20">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-2">
            GLOBAL ACCLAIM & CREDIBILITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#005930] tracking-tight">
            Awards & Institutional Recognition
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-2">
            Honored by international financial bodies for pioneering sustainable agricultural finance, digital inclusion, and rural food resilience.
          </p>
        </div>

        {/* Trophy Cards on Marble Pedestals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {awardsList.map((award, idx) => (
            <div
              key={idx}
              className="bg-[#f8faf9] rounded-3xl p-8 border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="relative w-56 h-64 mb-6 flex items-center justify-center">
                <img
                  src={award.image}
                  alt={award.title}
                  className="max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="text-xs font-bold text-[#cca159] uppercase tracking-widest mb-2">
                {award.org} · {award.date}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                {award.title}
              </h3>

              <p className="text-xs text-gray-600 leading-relaxed">
                {award.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Institutional KPI Grid */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-20">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#005930] text-white shadow-xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#f2cb63]">
              AUDITED PORTFOLIO RESULTS
            </span>
            <h2 className="text-3xl font-bold text-white mt-1">
              Institutional Scale at a Glance
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {impactStats.map((stat) => (
              <div key={stat.id} className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#f2cb63] tabular-nums">
                  {stat.prefix}{stat.value.toLocaleString()}{stat.suffix}
                </div>
                <div className="text-xs font-bold text-white mt-2">{stat.label}</div>
                <p className="text-[11px] text-white/70 mt-1 leading-tight">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sustainable Development Goals (SDG) Alignment */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14 mb-20">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-2">
            MULTILATERAL COMPLIANCE
          </span>
          <h2 className="text-3xl font-bold text-[#005930]">
            United Nations SDGs Integration
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[#f8faf9] border border-gray-200">
            <div className="text-[#005930] font-extrabold text-2xl mb-1">SDG 2</div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Zero Hunger</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Accelerating staple grain production by 340,000 MT annually, insulating regional grain reserves from foreign supply shocks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#f8faf9] border border-gray-200">
            <div className="text-[#005930] font-extrabold text-2xl mb-1">SDG 6</div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Clean Water & Sanitation</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Conserving 4.8 Billion liters of freshwater annually through soil sensor-actuated variable frequency drip networks.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#f8faf9] border border-gray-200">
            <div className="text-[#005930] font-extrabold text-2xl mb-1">SDG 8</div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Decent Work & Economic Growth</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Creating over 94,000 certified technical agribusiness jobs in combine telematics, drone piloting, and automated milling.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#f8faf9] border border-gray-200">
            <div className="text-[#005930] font-extrabold text-2xl mb-1">SDG 13</div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Climate Action</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Rebuilding soil microbial fungi networks and organic matter (SOM) across 480,000 hectares to sequester verified carbon credits.
            </p>
          </div>
        </div>
      </div>

      {/* Case Studies Spotlight */}
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold text-[#cca159] uppercase tracking-widest block mb-2">
            FIELD IMPACT STORIES
          </span>
          <h2 className="text-3xl font-bold text-[#005930]">
            Audited Farmer Field Case Studies
          </h2>
        </div>

        <div className="space-y-8">
          {successStories.map((story) => (
            <div
              key={story.id}
              className="rounded-3xl bg-[#f8faf9] border border-gray-200 p-6 sm:p-10 flex flex-col lg:flex-row gap-8 items-center"
            >
              <div className="w-full lg:w-96 h-64 sm:h-72 rounded-2xl overflow-hidden border border-gray-200 shrink-0 group">
                <img
                  src={story.image}
                  alt={story.farmerName}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex-1 space-y-4">
                <span className="text-xs uppercase font-bold tracking-wider text-[#cca159]">
                  {story.farmType} · {story.location}
                </span>
                <h3 className="text-2xl font-bold text-gray-900">
                  {story.farmerName}
                </h3>
                <blockquote className="text-sm text-gray-700 italic leading-relaxed border-l-3 border-[#005930] pl-4">
                  "{story.quote}"
                </blockquote>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {story.fullStory}
                </p>
                <div className="p-3 bg-white rounded-xl border border-emerald-200 text-xs text-[#005930] font-bold inline-block shadow-sm">
                  Verified Outcome: {story.metrics}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
