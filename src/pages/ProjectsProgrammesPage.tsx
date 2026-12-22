import React from 'react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/PageHero';
import { FolderGit2, PlusCircle, ArrowRight, ShieldCheck, MapPin, Users } from 'lucide-react';

export const ProjectsProgrammesPage: React.FC = () => {
  const { programmes, setCurrentPage } = useApp();

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Clean Unobstructed Hero Banner */}
      <PageHero
        badge="Initiatives & Agricultural Operations"
        title="Projects & Programmes Portfolio"
        description="All ongoing field initiatives, agro-processing hubs, seedling nursery distributions, and special operations are managed and published dynamically from the Admin Panel."
        image="/agrotech_processing.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {programmes.length === 0 ? (
          <div className="bg-white p-10 sm:p-14 rounded-3xl border border-slate-200 text-center space-y-5 shadow-sm max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#005930] flex items-center justify-center mx-auto">
              <FolderGit2 className="w-8 h-8 text-[#cca159]" />
            </div>
            <h2 className="typo-h3 text-[#005930]">Projects Portfolio Ready for Upload</h2>
            <p className="typo-secondary text-slate-600 leading-relaxed">
              This page is completely free and ready for your content. You can add, edit, or upload all your agricultural projects, infrastructure expansions, budgets, and beneficiary milestones directly from your Admin CMS dashboard.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setCurrentPage('admin')}
                className="inline-flex items-center gap-2 bg-[#005930] hover:bg-emerald-900 text-white typo-btn px-6 py-3 rounded-xl shadow-sm transition-all duration-200 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-[#cca159]" />
                <span>Upload Projects in Admin Panel</span>
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage('contact')}
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 typo-btn px-5 py-3 rounded-xl transition-all duration-200 cursor-pointer"
              >
                <span>Contact Project Desk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-200 gap-4">
              <div>
                <h2 className="typo-h2 text-[#005930]">Published Initiatives &amp; Operations</h2>
                <p className="typo-secondary text-slate-600 mt-1">
                  Active programs, agricultural expansions, and community empowerment ventures.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCurrentPage('admin')}
                className="inline-flex items-center gap-1.5 typo-btn text-xs text-[#005930] hover:underline cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-[#cca159]" />
                <span>Manage in Admin Panel</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programmes.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  {p.image && (
                    <div className="h-48 overflow-hidden bg-slate-100 border-b border-slate-100">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = '/agrotech_processing.jpg';
                        }}
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-[#005930] border border-emerald-200 uppercase tracking-wider">
                          {p.category || 'Agricultural Project'}
                        </span>
                      </div>
                      <h3 className="typo-card-title text-slate-900">{p.title}</h3>
                      <p className="typo-secondary text-slate-600 leading-relaxed">{p.description}</p>
                    </div>

                    {(p.targetBeneficiaries || p.impactSummary) && (
                      <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 typo-caption space-y-1.5">
                        {p.targetBeneficiaries && (
                          <div className="flex items-center gap-1.5 text-slate-700">
                            <Users className="w-3.5 h-3.5 text-[#cca159] shrink-0" />
                            <span>Target: <strong className="text-slate-900">{p.targetBeneficiaries}</strong></span>
                          </div>
                        )}
                        {p.impactSummary && (
                          <div className="flex items-center gap-1.5 text-[#005930] font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{p.impactSummary}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
