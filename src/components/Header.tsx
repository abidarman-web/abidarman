import React from 'react';
import { UserAccount } from '../types';
import {
  Search,
  Plus,
  Bot,
  ShieldCheck,
  User,
  Sparkles,
  Layers,
  Globe,
  Bell,
  Cpu
} from 'lucide-react';

interface HeaderProps {
  currentUser: UserAccount;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenNewAppModal: () => void;
  onOpenLoginModal: () => void;
  onToggleAiDrawer: () => void;
  liveAppsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  searchQuery,
  onSearchChange,
  onOpenNewAppModal,
  onOpenLoginModal,
  onToggleAiDrawer,
  liveAppsCount,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/10 px-4 md:px-8 py-3 transition-all">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        {/* Brand Title */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Layers className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-200 bg-clip-text text-transparent">
                  Abidarman App Hub
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                  Glassmorphism
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Grade 10 STEM Projects & Father's Digoff Web App Portal
              </p>
            </div>
          </div>

          {/* Mobile Profile Trigger */}
          <button
            onClick={onOpenLoginModal}
            className="md:hidden flex items-center gap-1.5 p-1.5 rounded-xl bg-white/5 border border-white/10"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-indigo-400"
            />
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search web apps, STEM tools, digoff..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl glass-input placeholder:text-slate-500 border border-white/15 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/40 transition-all"
          />
        </div>

        {/* Quick Actions & User Switcher */}
        <div className="flex items-center gap-2.5 w-full md:w-auto justify-end">
          {/* Status Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{liveAppsCount} Apps Active</span>
          </div>

          {/* AI Co-Pilot Button */}
          <button
            onClick={onToggleAiDrawer}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 text-purple-200 text-xs font-medium transition-all shadow-sm"
            title="Open Gemini AI Co-Pilot Assistant"
          >
            <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            <span className="hidden sm:inline">AI Co-Pilot</span>
          </button>

          {/* Deploy App Button */}
          <button
            onClick={onOpenNewAppModal}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl glass-button text-xs font-semibold text-white shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Deploy Web App</span>
          </button>

          {/* User Account Button */}
          <button
            onClick={onOpenLoginModal}
            className="hidden md:flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 transition-all text-left"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-indigo-400"
            />
            <div className="leading-none">
              <span className="block font-semibold text-xs text-white">{currentUser.name}</span>
              <span className="text-[10px] text-indigo-300 font-medium">
                {currentUser.role === 'admin' ? 'Grade 10 Creator' : currentUser.role === 'father' ? 'Father (Digoff)' : 'Guest'}
              </span>
            </div>
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400 ml-1" />
          </button>
        </div>
      </div>
    </header>
  );
};
