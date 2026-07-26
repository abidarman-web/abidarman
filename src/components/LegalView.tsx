import React, { useState } from 'react';
import { LEGAL_DOCUMENTS } from '../data/initialData';
import {
  Shield,
  FileText,
  Cookie,
  Scale,
  Users,
  Code,
  Info,
  CheckCircle2
} from 'lucide-react';

export const LegalView: React.FC = () => {
  const [activeDocId, setActiveDocId] = useState(LEGAL_DOCUMENTS[0].id);

  const iconsMap: Record<string, any> = {
    Shield,
    FileText,
    Cookie,
    Scale,
    Users,
    Code,
  };

  const currentDoc =
    LEGAL_DOCUMENTS.find((d) => d.id === activeDocId) || LEGAL_DOCUMENTS[0];

  return (
    <div className="space-y-6 max-w-5xl mx-auto text-xs text-[var(--text-primary)]">
      {/* Header */}
      <div className="p-6 rounded-2xl mp-card bg-gradient-to-r from-stone-900 to-stone-800 text-white space-y-2 border-stone-800">
        <div className="flex items-center gap-2 text-orange-400 font-bold text-xs">
          <Shield className="w-4 h-4" />
          <span>MegaPlay Legal & Policy Hub</span>
        </div>
        <h2 className="text-2xl font-black">Platform Terms, Security & Compliance</h2>
        <p className="text-stone-400 text-xs">
          Transparent policies ensuring isolated IFrame sandboxing, developer intellectual property rights, DMCA compliance, and AdSense privacy guidelines.
        </p>
      </div>

      {/* Main Grid: Left Tabs Sidebar, Right Document Viewer */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Document Tabs */}
        <div className="md:col-span-1 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Legal Pages
          </div>

          {LEGAL_DOCUMENTS.map((doc) => {
            const IconComponent = iconsMap[doc.icon] || FileText;
            const isActive = activeDocId === doc.id;
            return (
              <button
                key={doc.id}
                onClick={() => setActiveDocId(doc.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-medium text-left transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white font-bold shadow-sm'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--hover-orange)] border border-[var(--border-color)]'
                }`}
              >
                <IconComponent className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-orange-500'}`} />
                <span className="truncate">{doc.title}</span>
              </button>
            );
          })}
        </div>

        {/* Content Box */}
        <div className="md:col-span-3 mp-card p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              {currentDoc.title}
            </h3>
            <span className="text-[10px] font-mono text-stone-400">
              Last Updated: {currentDoc.lastUpdated}
            </span>
          </div>

          <div className="prose dark:prose-invert max-w-none text-xs text-[var(--text-primary)] leading-relaxed whitespace-pre-line space-y-3">
            {currentDoc.content}
          </div>

          <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-[11px] text-stone-400">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>Compliant with Google AdSense & HTML5 Sandboxing Specs</span>
            </div>
            <span>Contact: legal@megaplay.io</span>
          </div>
        </div>
      </div>
    </div>
  );
};
