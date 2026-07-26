import React, { useState, useRef, useEffect } from 'react';
import { Logo } from './Logo';
import { Game, UserProfile } from '../types';
import {
  Search,
  Upload,
  User,
  Sun,
  Moon,
  Trophy,
  ShieldCheck,
  Sparkles,
  Gamepad2,
  X
} from 'lucide-react';

interface HeaderProps {
  games: Game[];
  currentUser: UserProfile;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectGame: (game: Game) => void;
  onOpenUpload: () => void;
  onOpenProfile: () => void;
  onOpenAchievements: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  games,
  currentUser,
  searchQuery,
  onSearchChange,
  onSelectGame,
  onOpenUpload,
  onOpenProfile,
  onOpenAchievements,
  isDarkMode,
  onToggleTheme,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Filter autocomplete suggestions
  const suggestions = searchQuery.trim()
    ? games.filter(
        (g) =>
          g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          g.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--bg-surface)] border-b border-[var(--border-color)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-6 shrink-0">
          <Logo size="md" />
        </div>

        {/* Search Bar with Autocomplete */}
        <div ref={searchRef} className="relative flex-1 max-w-xl">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-stone-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search games, categories, developers..."
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setIsSearchFocused(true);
              }}
              onFocus={() => setIsSearchFocused(true)}
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-stone-100 dark:bg-stone-800/80 border border-stone-200 dark:border-stone-700 text-xs sm:text-sm text-[var(--text-primary)] placeholder-stone-400 focus:outline-none focus:border-orange-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 p-0.5 rounded-full hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Autocomplete Suggestions Dropdown */}
          {isSearchFocused && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl shadow-xl overflow-hidden z-50 text-xs">
              <div className="px-3 py-1.5 bg-stone-100 dark:bg-stone-800 text-[10px] font-bold uppercase tracking-wider text-stone-500">
                Matching Games
              </div>
              <div className="divide-y divide-stone-100 dark:divide-stone-800">
                {suggestions.map((game) => (
                  <button
                    key={game.id}
                    onClick={() => {
                      onSelectGame(game);
                      setIsSearchFocused(false);
                    }}
                    className="w-full p-2.5 flex items-center gap-3 hover:bg-[var(--hover-orange)] text-left transition-colors"
                  >
                    <img
                      src={game.coverUrl}
                      alt={game.title}
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[var(--text-primary)] truncate flex items-center gap-1.5">
                        <span>{game.title}</span>
                        {game.isVerifiedDev && (
                          <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <div className="text-[11px] text-stone-400 flex items-center gap-2 mt-0.5">
                        <span>{game.category}</span>
                        <span>•</span>
                        <span>By {game.authorName}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Achievements Icon */}
          <button
            onClick={onOpenAchievements}
            title="View Achievements & Badges"
            className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-orange-500 transition-all relative"
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-orange-500" />
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 hover:border-orange-500 transition-all"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Upload Game Button */}
          <button
            onClick={onOpenUpload}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl mp-btn-primary text-xs font-bold shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </button>

          {/* User Profile Avatar / Login */}
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 p-1.5 rounded-xl border border-stone-200 dark:border-stone-700 hover:border-orange-500 transition-all"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="hidden md:inline text-xs font-semibold text-[var(--text-primary)]">
              {currentUser.name}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
