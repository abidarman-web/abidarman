import React from 'react';
import { Game, GameComment, UserProfile, AdConfig } from '../types';
import {
  BarChart2,
  Play,
  Star,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Users,
  MessageSquare,
  Settings,
  Eye,
  Lock,
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  games: Game[];
  comments: GameComment[];
  currentUser: UserProfile;
  onSelectGame: (game: Game) => void;
  adConfig: AdConfig;
  onUpdateAdConfig: (config: AdConfig) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  games,
  comments,
  currentUser,
  onSelectGame,
  adConfig,
  onUpdateAdConfig,
}) => {
  const userGames = games.filter((g) => g.authorName === currentUser.name || g.isVerifiedDev);
  const totalPlays = userGames.reduce((acc, g) => acc + g.playCount, 0);
  const totalFavorites = userGames.reduce((acc, g) => acc + g.favoriteCount, 0);
  const avgRating =
    userGames.reduce((acc, g) => acc + g.rating, 0) / (userGames.length || 1);

  // Estimate revenue based on ad impressions
  const estimatedRevenue = (totalPlays * 0.008).toFixed(2);

  return (
    <div className="space-y-6 text-xs text-[var(--text-primary)]">
      {/* Dashboard Banner */}
      <div className="p-6 rounded-2xl mp-card bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white space-y-2 border-stone-800">
        <div className="flex items-center gap-2 text-orange-400 text-xs font-bold">
          <BarChart2 className="w-4 h-4" />
          <span>Developer Studio & AdSense Portal</span>
        </div>
        <h2 className="text-2xl font-black tracking-tight">
          Welcome back, {currentUser.name}
        </h2>
        <p className="text-stone-400 text-xs max-w-2xl">
          Monitor real-time game play telemetry, Google AdSense monetization metrics, player review trends, and security sandboxing logs.
        </p>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="mp-card p-4 space-y-2">
          <div className="text-stone-400 font-medium">Total Game Plays</div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-[var(--text-primary)]">
              {totalPlays.toLocaleString()}
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-0.5 text-[11px]">
              <TrendingUp className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <div className="text-[10px] text-stone-400">Across {userGames.length} published web games</div>
        </div>

        <div className="mp-card p-4 space-y-2">
          <div className="text-stone-400 font-medium">Estimated AdSense Revenue</div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-orange-600 dark:text-orange-400">
              ${estimatedRevenue}
            </span>
            <span className="text-xs text-stone-400">USD</span>
          </div>
          <div className="text-[10px] text-stone-400">From unobtrusive ad banner impressions</div>
        </div>

        <div className="mp-card p-4 space-y-2">
          <div className="text-stone-400 font-medium">Avg Game Rating</div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-amber-500 flex items-center gap-1">
              <Star className="w-5 h-5 fill-current" />
              {avgRating.toFixed(1)}
            </span>
            <span className="text-xs text-stone-400">/ 5.0</span>
          </div>
          <div className="text-[10px] text-stone-400">Top-rated developer status active</div>
        </div>

        <div className="mp-card p-4 space-y-2">
          <div className="text-stone-400 font-medium">Player Favorites</div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-black text-red-500">
              {totalFavorites.toLocaleString()}
            </span>
            <span className="text-xs text-stone-400">Saves</span>
          </div>
          <div className="text-[10px] text-stone-400">Bookmarked in player libraries</div>
        </div>
      </div>

      {/* AdSense Configuration Settings Box */}
      <div className="mp-card p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div className="flex items-center gap-2 font-bold text-sm">
            <DollarSign className="w-4 h-4 text-orange-500" />
            Google AdSense Configuration & Preview Banners
          </div>
          <label className="flex items-center gap-2 cursor-pointer font-semibold text-xs">
            <span>Show Demo Ad Banners</span>
            <input
              type="checkbox"
              checked={adConfig.showDemoPlaceholders}
              onChange={(e) =>
                onUpdateAdConfig({ ...adConfig, showDemoPlaceholders: e.target.checked })
              }
              className="accent-orange-500 w-4 h-4 rounded"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-stone-500 mb-1">
              AdSense Publisher Client ID (ca-pub-XXXXXXXX)
            </label>
            <input
              type="text"
              value={adConfig.pubId}
              onChange={(e) => onUpdateAdConfig({ ...adConfig, pubId: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 font-mono text-xs focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-500 mb-1">
              Sidebar Ad Slot ID
            </label>
            <input
              type="text"
              value={adConfig.slotSidebar}
              onChange={(e) => onUpdateAdConfig({ ...adConfig, slotSidebar: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 font-mono text-xs focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>
      </div>

      {/* Uploaded Games Table */}
      <div className="mp-card p-5 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-500" />
            Verified Sandboxed Games ({userGames.length})
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-[var(--border-color)] text-[10px] uppercase font-bold text-stone-400">
                <th className="pb-2">Game Title</th>
                <th className="pb-2">Category</th>
                <th className="pb-2">Sandbox Status</th>
                <th className="pb-2">Size</th>
                <th className="pb-2">Plays</th>
                <th className="pb-2">Rating</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)] text-xs">
              {userGames.map((game) => (
                <tr key={game.id} className="hover:bg-[var(--hover-orange)] transition-colors">
                  <td className="py-3 font-bold flex items-center gap-2">
                    <img
                      src={game.coverUrl}
                      alt={game.title}
                      className="w-8 h-8 rounded-lg object-cover"
                    />
                    <span>{game.title}</span>
                  </td>
                  <td className="py-3 text-stone-500">{game.category}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      Isolated Sandbox
                    </span>
                  </td>
                  <td className="py-3 font-mono text-stone-500">{game.sizeMB} MB</td>
                  <td className="py-3 font-bold">{game.playCount.toLocaleString()}</td>
                  <td className="py-3 font-bold text-amber-500">★ {game.rating.toFixed(1)}</td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => onSelectGame(game)}
                      className="px-3 py-1 rounded-lg mp-btn-secondary text-[11px] inline-flex items-center gap-1"
                    >
                      <Eye className="w-3 h-3" /> Test Game
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
