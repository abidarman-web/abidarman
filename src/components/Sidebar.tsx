import React from 'react';
import { AdConfig } from '../types';
import { AdUnit } from './AdUnit';
import {
  Home,
  Flame,
  Sparkles,
  Gamepad2,
  Star,
  Trophy,
  Users,
  Upload,
  User,
  Settings,
  ShieldAlert,
  FileText,
  Heart,
  BarChart2
} from 'lucide-react';

export type NavTab =
  | 'home'
  | 'trending'
  | 'new'
  | 'categories'
  | 'featured'
  | 'top_rated'
  | 'favorites'
  | 'developers'
  | 'upload'
  | 'profile'
  | 'dashboard'
  | 'legal';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  favoritesCount: number;
  adConfig: AdConfig;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  favoritesCount,
  adConfig,
}) => {
  const primaryNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'trending', label: 'Trending', icon: Flame, badge: 'HOT' },
    { id: 'new', label: 'New Releases', icon: Sparkles },
    { id: 'categories', label: 'Categories', icon: Gamepad2 },
    { id: 'featured', label: 'Featured', icon: Star },
    { id: 'top_rated', label: 'Top Rated', icon: Trophy },
    { id: 'favorites', label: 'Favorites', icon: Heart, count: favoritesCount },
  ];

  const creatorNav = [
    { id: 'developers', label: 'Developers', icon: Users },
    { id: 'upload', label: 'Upload Game', icon: Upload, highlight: true },
    { id: 'dashboard', label: 'Dev Analytics', icon: BarChart2 },
  ];

  const userNav = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'legal', label: 'Terms & Policies', icon: FileText },
  ];

  return (
    <aside className="w-full md:w-60 shrink-0 space-y-6 text-xs select-none">
      <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl p-3 space-y-4 shadow-sm">
        {/* Main Discovery Section */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Discover
          </div>
          {primaryNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id as NavTab)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm font-semibold'
                    : 'text-[var(--text-primary)] hover:bg-[var(--hover-orange)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-stone-500 dark:text-stone-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-orange-500/10 text-orange-600 dark:text-orange-400 border border-orange-500/20'
                  }`}>
                    {item.badge}
                  </span>
                )}

                {item.count !== undefined && item.count > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-stone-200 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                  }`}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="h-px bg-[var(--border-color)]" />

        {/* Developer & Creator Section */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
            Creator Hub
          </div>
          {creatorNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id as NavTab)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm font-semibold'
                    : item.highlight
                    ? 'text-orange-600 dark:text-orange-400 hover:bg-orange-500/10 border border-orange-500/30'
                    : 'text-[var(--text-primary)] hover:bg-[var(--hover-orange)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-orange-500' : 'text-stone-500 dark:text-stone-400'}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="h-px bg-[var(--border-color)]" />

        {/* Account & Policies Section */}
        <div className="space-y-1">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
            System & Policies
          </div>
          {userNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id as NavTab)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-all ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-sm font-semibold'
                    : 'text-[var(--text-primary)] hover:bg-[var(--hover-orange)]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-stone-500 dark:text-stone-400'}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unobtrusive Sidebar Ad Unit */}
      <AdUnit placement="sidebar" adConfig={adConfig} />
    </aside>
  );
};
