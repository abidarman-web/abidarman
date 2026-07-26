import React from 'react';
import { Game } from '../types';
import { Star, Heart, Play, ShieldCheck, Flame, Sparkles } from 'lucide-react';

interface GameCardProps {
  game: Game;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent, gameId: string) => void;
  onSelectGame: (game: Game) => void;
}

export const GameCard: React.FC<GameCardProps> = ({
  game,
  isFavorite,
  onToggleFavorite,
  onSelectGame,
}) => {
  return (
    <div
      onClick={() => onSelectGame(game)}
      className="group relative flex flex-col justify-between mp-card rounded-xl overflow-hidden cursor-pointer p-3 space-y-3"
    >
      {/* Cover Image & Overlay Tags */}
      <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-stone-900 border border-stone-200/40 dark:border-stone-800">
        <img
          src={game.coverUrl}
          alt={game.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
        />

        {/* Hover Overlay Play Icon */}
        <div className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center backdrop-blur-[2px]">
          <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 fill-current ml-0.5" />
          </div>
        </div>

        {/* Top Badges Bar */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-900/80 backdrop-blur-md text-white border border-white/20">
              {game.category}
            </span>
            {game.isTrending && (
              <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-orange-500 text-white flex items-center gap-0.5 shadow-sm">
                <Flame className="w-3 h-3 fill-current" /> Hot
              </span>
            )}
          </div>

          {/* Favorite Heart Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(e, game.id);
            }}
            className="pointer-events-auto p-1.5 rounded-lg bg-stone-900/80 hover:bg-stone-900 backdrop-blur-md border border-white/20 text-white transition-all hover:scale-110"
          >
            <Heart
              className={`w-3.5 h-3.5 transition-colors ${
                isFavorite ? 'text-red-500 fill-current' : 'text-stone-300'
              }`}
            />
          </button>
        </div>

        {/* Bottom Play Count */}
        <div className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-md text-[10px] font-medium bg-stone-900/80 backdrop-blur-md text-stone-200 border border-white/10 flex items-center gap-1">
          <Play className="w-2.5 h-2.5 text-orange-400" />
          <span>{game.playCount.toLocaleString()} plays</span>
        </div>
      </div>

      {/* Game Details */}
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-sm text-[var(--text-primary)] line-clamp-1 group-hover:text-orange-500 transition-colors">
            {game.title}
          </h3>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-500 shrink-0">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{game.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
          {game.description}
        </p>

        {/* Author / Dev Row */}
        <div className="pt-2 border-t border-[var(--border-color)] flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-1.5 min-w-0">
            <img
              src={game.authorAvatar}
              alt={game.authorName}
              className="w-4 h-4 rounded-full object-cover shrink-0"
            />
            <span className="truncate font-medium text-[var(--text-primary)]">
              {game.authorName}
            </span>
            {game.isVerifiedDev && (
              <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" title="Verified Developer" />
            )}
          </div>

          <span className="text-[10px] font-mono bg-stone-100 dark:bg-stone-800 px-1.5 py-0.5 rounded border border-stone-200 dark:border-stone-700">
            {game.version}
          </span>
        </div>
      </div>
    </div>
  );
};
