import React from 'react';
import { Achievement } from '../types';
import {
  X,
  Trophy,
  Play,
  Flame,
  Star,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Lock
} from 'lucide-react';

interface AchievementsModalProps {
  isOpen: boolean;
  onClose: () => void;
  achievements: Achievement[];
}

export const AchievementsModal: React.FC<AchievementsModalProps> = ({
  isOpen,
  onClose,
  achievements,
}) => {
  if (!isOpen) return null;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Play':
        return Play;
      case 'Flame':
        return Flame;
      case 'Trophy':
        return Trophy;
      case 'Star':
        return Star;
      case 'TrendingUp':
        return TrendingUp;
      case 'ShieldCheck':
        return ShieldCheck;
      default:
        return Trophy;
    }
  };

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-6 text-xs text-[var(--text-primary)] my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                MegaPlay Achievements & Badges
              </h2>
              <p className="text-[11px] text-stone-400">
                Earn recognition for play milestones and developer craftsmanship.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 hover:text-[var(--text-primary)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-[var(--text-primary)]">Badges Unlocked</span>
            <span className="font-extrabold text-orange-600 dark:text-orange-400">
              {unlockedCount} / {achievements.length}
            </span>
          </div>
          <div className="w-full bg-stone-200 dark:bg-stone-700 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-orange-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Badges List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
          {achievements.map((ach) => {
            const Icon = getIcon(ach.iconName);
            return (
              <div
                key={ach.id}
                className={`p-3.5 rounded-xl border flex items-start gap-3 transition-all ${
                  ach.unlocked
                    ? 'bg-amber-500/10 border-amber-500/40 text-[var(--text-primary)] shadow-sm'
                    : 'bg-stone-100/40 dark:bg-stone-900/40 border-stone-200 dark:border-stone-800 opacity-60'
                }`}
              >
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    ach.unlocked
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-stone-200 dark:bg-stone-800 text-stone-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs truncate">{ach.title}</h4>
                    {ach.unlocked ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                    )}
                  </div>
                  <p className="text-[11px] text-stone-500 dark:text-stone-400 leading-snug line-clamp-2">
                    {ach.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
