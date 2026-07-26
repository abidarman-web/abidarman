import React from 'react';
import { motion } from 'motion/react';
import { AppItem, UserAccount } from '../types';
import {
  ExternalLink,
  Eye,
  Zap,
  Briefcase,
  Cpu,
  Database,
  Calculator,
  Sparkles,
  Calendar,
  Gamepad2,
  Code,
  Shield,
  Star,
  Globe,
  Settings,
  Trash2,
  Lock,
  Layers
} from 'lucide-react';

interface AppCardProps {
  app: AppItem;
  currentUser: UserAccount;
  onPreview: (app: AppItem) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onLaunch: (app: AppItem) => void;
}

export const AppCard: React.FC<AppCardProps> = ({
  app,
  currentUser,
  onPreview,
  onDelete,
  onToggleStatus,
  onLaunch,
}) => {
  // Select icon dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-blue-400" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-emerald-400" />;
      case 'Database': return <Database className="w-5 h-5 text-purple-400" />;
      case 'Calculator': return <Calculator className="w-5 h-5 text-cyan-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-pink-400" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-indigo-400" />;
      case 'Gamepad2': return <Gamepad2 className="w-5 h-5 text-red-400" />;
      default: return <Code className="w-5 h-5 text-indigo-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
          </span>
        );
      case 'staging':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> Staging
          </span>
        );
      case 'maintenance':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/20 text-orange-300 border border-orange-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" /> Maintenance
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-500/20 text-slate-300 border border-slate-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" /> Offline
          </span>
        );
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'School & STEM': return 'bg-cyan-500/15 text-cyan-300 border-cyan-400/30';
      case "Father's Digoff": return 'bg-blue-500/15 text-blue-300 border-blue-400/30';
      case 'AI & Innovation': return 'bg-purple-500/15 text-purple-300 border-purple-400/30';
      case 'Games & Interactive': return 'bg-pink-500/15 text-pink-300 border-pink-400/30';
      default: return 'bg-slate-500/15 text-slate-300 border-slate-400/30';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card rounded-2xl p-5 flex flex-col justify-between relative group border border-white/15 text-white overflow-hidden shadow-xl"
    >
      {/* Background Accent Mesh Gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all pointer-events-none" />

      <div>
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white/10 border border-white/20 shadow-inner shrink-0">
              {getIcon(app.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${getCategoryBadgeClass(app.category)}`}>
                  {app.category}
                </span>
                {app.isPrivate && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/20 text-red-300 border border-red-500/30 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> Digoff Only
                  </span>
                )}
              </div>
              <h3 className="font-bold text-base text-white mt-1 group-hover:text-indigo-300 transition-colors line-clamp-1">
                {app.title}
              </h3>
            </div>
          </div>
          <div className="shrink-0">
            {getStatusBadge(app.status)}
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {app.description}
        </p>

        {/* Features List */}
        <div className="mb-4 space-y-1">
          {app.features.slice(0, 2).map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-300">
              <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
              <span className="truncate">{feat}</span>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-1.5 flex-wrap mb-4">
          {app.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 border border-white/10 text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Info & Actions */}
      <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-1 text-slate-300 font-medium">
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{app.platform}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 text-amber-300">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {app.rating}
            </span>
            <span>•</span>
            <span>{app.launches} launches</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Live Preview Button */}
          <button
            onClick={() => onPreview(app)}
            className="flex-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-all"
            title="Open In-App Glassmorphism Live Preview Modal"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-300" />
            <span>In-App Preview</span>
          </button>

          {/* Launch Direct */}
          <button
            onClick={() => onLaunch(app)}
            className="flex-1 py-2 px-3 rounded-xl glass-button text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-all shadow-md"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Launch Web App</span>
          </button>

          {/* Admin Controls */}
          {(currentUser.role === 'admin' || currentUser.role === 'father') && (
            <button
              onClick={() => onDelete(app.id)}
              className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 transition-all"
              title="Remove App Entry"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
