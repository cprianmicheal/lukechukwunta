import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Award, Briefcase, Mail } from 'lucide-react';

export const LeaderModal: React.FC = () => {
  const { activeLeaderModal, setActiveLeaderModal } = useApp();

  if (!activeLeaderModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#0d1712]/95 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setActiveLeaderModal(null)}
          className="absolute top-5 right-5 text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start mb-6">
          <img
            src={activeLeaderModal.photo}
            alt={activeLeaderModal.name}
            className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-emerald-500/30 shadow-lg shrink-0"
          />
          <div className="text-center sm:text-left">
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              {activeLeaderModal.category.toUpperCase()} LEADERSHIP
            </span>
            <h3 className="typo-h4 text-white mt-1">
              {activeLeaderModal.name}
            </h3>
            <p className="text-sm text-emerald-300/90 font-medium mt-0.5">
              {activeLeaderModal.position}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-white/80 leading-relaxed mb-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
              <span>Executive Profile & Sector Experience</span>
            </h4>
            <p>{activeLeaderModal.bio}</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h4 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Academic & Professional Credentials</span>
            </h4>
            <p className="text-white/90 font-medium">{activeLeaderModal.qualifications}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href="mailto:executive.secretariat@granoo.ag"
            className="flex-1 py-3 bg-[#1a5b4f] hover:bg-[#154c42] text-white text-xs sm:text-sm font-medium rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Contact via Executive Secretariat</span>
          </a>
          <button
            onClick={() => setActiveLeaderModal(null)}
            className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-medium rounded-xl transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
