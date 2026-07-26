import React from 'react';
import { motion } from 'motion/react';
import { AppItem } from '../types';
import {
  GraduationCap,
  Zap,
  Calculator,
  Cpu,
  BookOpen,
  Sparkles,
  ExternalLink,
  Award,
  CheckCircle2,
  Atom,
  Eye
} from 'lucide-react';

interface Grade10HubProps {
  apps: AppItem[];
  onPreviewApp: (app: AppItem) => void;
  onLaunchExternal: (app: AppItem) => void;
}

export const Grade10Hub: React.FC<Grade10HubProps> = ({
  apps,
  onPreviewApp,
  onLaunchExternal,
}) => {
  const stemApps = apps.filter(
    (a) => a.category === 'School & STEM' || a.category === 'AI & Innovation'
  );

  const subjects = [
    { title: 'Grade 10 Physics', icon: Zap, color: 'text-amber-400', count: '2 Projects' },
    { title: 'Grade 10 Mathematics & Trig', icon: Calculator, color: 'text-cyan-400', count: '1 Project' },
    { title: 'Grade 10 Chemistry & AI', icon: Atom, color: 'text-emerald-400', count: '1 Project' },
    { title: 'High School Essay & Literature AI', icon: Sparkles, color: 'text-purple-400', count: '1 Project' },
  ];

  return (
    <div className="space-y-6 text-white">
      {/* Banner */}
      <div className="relative p-6 md:p-8 rounded-3xl glass-panel border border-white/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Abidarman Grade 10 High School Showcase</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-slate-100 to-emerald-200 bg-clip-text text-transparent">
              STEM Lab & Science Fair Portfolio
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Grade 10 web applications designed and programmed by Abidarman for physics labs, math proofs, chemistry study guides, and AI writing assistants.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center shrink-0">
            <Award className="w-8 h-8 text-amber-400 mx-auto mb-1" />
            <span className="text-sm font-bold text-white">Grade 10 STEM Honors</span>
            <span className="block text-[10px] text-emerald-300 font-medium">100% Deployed Live</span>
          </div>
        </div>
      </div>

      {/* Subject Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {subjects.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div key={idx} className="p-4 rounded-2xl glass-card border border-white/15 space-y-2 text-center">
              <div className={`p-3 rounded-xl bg-white/10 w-fit mx-auto ${s.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-xs text-white">{s.title}</h3>
              <span className="text-[10px] text-slate-400 block">{s.count}</span>
            </div>
          );
        })}
      </div>

      {/* STEM Apps Grid */}
      <div className="space-y-4">
        <h3 className="font-bold text-lg text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          Published Grade 10 STEM Web Apps
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stemApps.map((app) => (
            <div
              key={app.id}
              className="glass-card rounded-2xl p-5 border border-white/15 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    {app.category}
                  </span>
                  <span className="text-[11px] text-slate-400">{app.version}</span>
                </div>
                <h4 className="font-bold text-base text-white mt-2">{app.title}</h4>
                <p className="text-xs text-slate-300 mt-1 line-clamp-2">{app.description}</p>
              </div>

              <div className="space-y-2 pt-2 border-t border-white/10">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {app.tags.map((t, i) => (
                    <span key={i} className="px-2 py-0.5 rounded text-[9px] bg-white/5 border border-white/10 text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => onPreviewApp(app)}
                    className="flex-1 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white flex items-center justify-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-300" />
                    <span>In-App Preview</span>
                  </button>
                  <button
                    onClick={() => onLaunchExternal(app)}
                    className="flex-1 py-2 rounded-xl glass-button text-xs font-bold text-white flex items-center justify-center gap-1 shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Launch</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
