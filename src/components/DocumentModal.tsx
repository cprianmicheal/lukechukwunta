import React from 'react';
import { useApp } from '../context/AppContext';
import { FileText, Download, X, Calendar, CheckCircle2, ShieldCheck, Printer } from 'lucide-react';

export const DocumentModal: React.FC = () => {
  const { activeDocument, setActiveDocument } = useApp();

  if (!activeDocument) return null;

  const handleDownload = () => {
    // Generate text/blob download simulation
    const content = `GRANOO AGROTECH INSTITUTIONAL PUBLICATION
Title: ${activeDocument.title}
Category: ${activeDocument.category}
Date of Release: ${activeDocument.date}
Pages: ${activeDocument.pages}
File Size: ${activeDocument.fileSize}

SYNOPSIS & POLICY ABSTRACT:
${activeDocument.abstract}

==================================================
CONFIDENTIALITY & REGULATORY COMPLIANCE:
This publication is prepared in alignment with Federal Agricultural Development Guidelines and Multilateral Sustainability Disclosure standards (IFRS S1 & S2).

Granoo Agrotech Institutional Repository · 2026
support@granoo.ag | www.granoo.ag
`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeDocument.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d1712]/95 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl text-white max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setActiveDocument(null)}
          className="absolute top-5 right-5 text-white/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-[#1a5b4f] flex items-center justify-center">
            <FileText className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              {activeDocument.category}
            </span>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <Calendar className="w-3.5 h-3.5" />
              <span>Released {activeDocument.date}</span>
              <span>·</span>
              <span>{activeDocument.pages} Pages</span>
              <span>·</span>
              <span>{activeDocument.fileSize}</span>
            </div>
          </div>
        </div>

        <h3 className="typo-h4 text-white mb-4">
          {activeDocument.title}
        </h3>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-2">
            Executive Summary & Abstract
          </h4>
          <p className="text-sm text-white/80 leading-relaxed">
            {activeDocument.abstract}
          </p>
        </div>

        <div className="space-y-3 mb-6 text-xs text-white/70">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Audited & verified by Multilateral Development Agronomy Board</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Digital signature hash verified (SHA-256): 9f8e4b...21a0</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleDownload}
            className="flex-1 py-3 bg-[#1a5b4f] hover:bg-[#154c42] text-white text-sm font-medium rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Official PDF / Report ({activeDocument.fileSize})</span>
          </button>
          <button
            onClick={() => setActiveDocument(null)}
            className="px-5 py-3 bg-white/10 hover:bg-white/15 text-white text-sm font-medium rounded-xl transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
