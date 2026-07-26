import React from 'react';
import { UserAccount } from '../types';
import {
  LayoutGrid,
  Briefcase,
  GraduationCap,
  Sparkles,
  BarChart3,
  Terminal,
  Shield,
  Layers,
  Zap,
  Lock,
  User,
  Plus
} from 'lucide-react';

export type TabType = 'apps' | 'digoff' | 'grade10' | 'ai_studio' | 'analytics' | 'logs';

interface SidebarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  currentUser: UserAccount;
  onOpenNewAppModal: () => void;
  totalAppsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  currentUser,
  onOpenNewAppModal,
  totalAppsCount,
}) => {
  const navItems: { id: TabType; label: string; icon: React.FC<{ className?: string }>; badge?: string; roleReq?: string }[] = [
    {
      id: 'apps',
      label: 'Web App Hub',
      icon: LayoutGrid,
      badge: `${totalAppsCount}`,
    },
    {
      id: 'digoff',
      label: "Father's Digoff Hub",
      icon: Briefcase,
      badge: 'Office',
      roleReq: 'Father Supervisor',
    },
    {
      id: 'grade10',
      label: 'Grade 10 STEM Projects',
      icon: GraduationCap,
      badge: 'G10',
    },
    {
      id: 'ai_studio',
      label: 'AI Blueprint Architect',
      icon: Sparkles,
      badge: 'Gemini',
    },
    {
      id: 'analytics',
      label: 'Deployment Analytics',
      icon: BarChart3,
    },
    {
      id: 'logs',
      label: 'Deployment Logs',
      icon: Terminal,
    },
  ];

  return (
    <aside className="w-full md:w-64 shrink-0 glass-panel border-r border-white/10 p-4 flex flex-col justify-between gap-6">
      <div className="space-y-6">
        {/* User Card Profile Summary */}
        <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-indigo-400 shadow-md"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-slate-900" />
            </div>
            <div className="overflow-hidden">
              <h3 className="text-xs font-bold text-white truncate">{currentUser.name}</h3>
              <p className="text-[11px] text-indigo-300 font-medium truncate">{currentUser.title}</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-white/10">
            <span>Session Access:</span>
            <span className="font-semibold text-emerald-400 capitalize">{currentUser.role} Mode</span>
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="space-y-1">
          <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Workspace Hubs
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all duration-200 border ${
                  isActive
                    ? 'bg-indigo-600/30 border-indigo-400/60 text-white shadow-lg shadow-indigo-500/15'
                    : 'bg-transparent border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] rounded-full font-semibold ${
                      isActive
                        ? 'bg-indigo-400/30 text-indigo-200 border border-indigo-300/40'
                        : 'bg-white/10 text-slate-300 border border-white/10'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Launch & Father Digoff Notice */}
      <div className="space-y-3">
        <button
          onClick={onOpenNewAppModal}
          className="w-full py-2.5 px-4 rounded-xl glass-button text-xs font-bold text-white flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-4 h-4" />
          <span>New Web App Blueprint</span>
        </button>

        <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 text-[11px] text-slate-300 space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-indigo-300">
            <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span>Digoff Multi-App Portal</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Configured for Grade 10 Abidarman & Father's digital office deployment.
          </p>
        </div>
      </div>
    </aside>
  );
};
