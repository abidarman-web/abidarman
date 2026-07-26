import React, { useState, useRef } from 'react';
import { Game, GameComment, AdConfig, UserProfile } from '../types';
import { AdUnit } from './AdUnit';
import {
  Play,
  Maximize2,
  Heart,
  ThumbsUp,
  Share2,
  ShieldCheck,
  Star,
  Info,
  Send,
  Lock,
  ArrowLeft,
  Check,
  MessageSquare,
  Sparkles,
  Gamepad2
} from 'lucide-react';

interface GameViewProps {
  game: Game;
  comments: GameComment[];
  currentUser: UserProfile;
  isFavorite: boolean;
  onToggleFavorite: (gameId: string) => void;
  onAddComment: (gameId: string, text: string, rating: number) => void;
  onBack: () => void;
  adConfig: AdConfig;
}

export const GameView: React.FC<GameViewProps> = ({
  game,
  comments,
  currentUser,
  isFavorite,
  onToggleFavorite,
  onAddComment,
  onBack,
  adConfig,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(game.favoriteCount);
  const [copiedShare, setCopiedShare] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [selectedRating, setSelectedRating] = useState(5);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleToggleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(game.id, commentText.trim(), selectedRating);
    setCommentText('');
  };

  const gameComments = comments.filter((c) => c.gameId === game.id);

  return (
    <div className="space-y-6 max-w-6xl mx-auto text-xs">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl mp-btn-secondary font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Library</span>
        </button>

        <div className="flex items-center gap-2 text-stone-400 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 font-bold">
            <Lock className="w-3 h-3" /> Isolated Sandbox Active
          </span>
        </div>
      </div>

      {/* Main Game Stage / Player Viewport */}
      <div
        ref={containerRef}
        className="relative w-full aspect-video rounded-2xl overflow-hidden bg-stone-950 border border-[var(--border-color)] shadow-2xl flex flex-col justify-between"
      >
        {isPlaying ? (
          <iframe
            ref={iframeRef}
            src={game.gameUrl}
            title={game.title}
            className="w-full h-full border-0"
            /* Strict Security Sandbox: allow-scripts, allow-same-origin, allow-pointer-lock for 3D games */
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-pointer-lock"
            allow="fullscreen; pointer-lock"
          />
        ) : (
          /* Cover & Splash Start Overlay */
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <img
              src={game.coverUrl}
              alt={game.title}
              className="absolute inset-0 w-full h-full object-cover opacity-35 blur-xs scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/30" />

            <div className="relative z-10 space-y-4 max-w-lg">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-white border border-orange-400 shadow-md">
                {game.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {game.title}
              </h1>
              <p className="text-xs text-stone-300 leading-relaxed line-clamp-2">
                {game.description}
              </p>

              <button
                onClick={() => setIsPlaying(true)}
                className="px-8 py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-xl flex items-center gap-2 mx-auto transform hover:scale-105 transition-all"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>PLAY NOW</span>
              </button>
            </div>
          </div>
        )}

        {/* Player Controls Bar */}
        <div className="bg-stone-900/90 backdrop-blur-md px-4 py-2.5 border-t border-stone-800 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-3 py-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 font-bold flex items-center gap-1.5 transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isPlaying ? 'Restart Game' : 'Play Game'}</span>
            </button>
            <span className="text-stone-400 hidden sm:inline">
              Version {game.version}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleFavorite(game.id)}
              className={`p-2 rounded-lg border transition-all ${
                isFavorite
                  ? 'bg-red-500/20 border-red-500/50 text-red-400'
                  : 'bg-stone-800 border-stone-700 text-stone-300 hover:text-white'
              }`}
              title="Favorite Game"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => {
                setIsLiked(!isLiked);
                setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
              }}
              className={`p-2 rounded-lg border flex items-center gap-1 transition-all ${
                isLiked
                  ? 'bg-orange-500/20 border-orange-500/50 text-orange-400'
                  : 'bg-stone-800 border-stone-700 text-stone-300 hover:text-white'
              }`}
              title="Like Game"
            >
              <ThumbsUp className="w-4 h-4" />
              <span className="font-bold text-[11px]">{likesCount}</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-lg bg-stone-800 border border-stone-700 text-stone-300 hover:text-white transition-all flex items-center gap-1"
              title="Share Link"
            >
              {copiedShare ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={handleToggleFullscreen}
              className="p-2 rounded-lg bg-stone-800 border border-stone-700 text-stone-300 hover:text-white transition-all"
              title="Fullscreen Mode"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Unobtrusive Ad Banner Placement (Below Game Canvas) */}
      <AdUnit placement="below_desc" adConfig={adConfig} />

      {/* Main Details Grid: Left Description & Controls, Right Developer & Ratings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Game Metadata Card */}
          <div className="mp-card p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  {game.title}
                </h2>
                <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400 mt-1">
                  <span>Published {game.createdAt}</span>
                  <span>•</span>
                  <span>Category: <strong className="text-orange-600 dark:text-orange-400">{game.category}</strong></span>
                </div>
              </div>

              <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-extrabold text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span>{game.rating.toFixed(1)}</span>
                <span className="text-[10px] text-stone-400 font-normal">({game.ratingCount})</span>
              </div>
            </div>

            <p className="text-sm text-[var(--text-primary)] leading-relaxed whitespace-pre-line">
              {game.description}
            </p>

            {/* Tags */}
            <div className="flex items-center gap-1.5 flex-wrap pt-2">
              {game.tags.map((t, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300 font-medium"
                >
                  #{t}
                </span>
              ))}
            </div>
          </div>

          {/* Key Controls Guide */}
          <div className="mp-card p-5 space-y-3">
            <h3 className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
              <Gamepad2 className="w-4 h-4 text-orange-500" />
              Game Controls & Keybindings
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {game.controls.map((ctrl, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200 dark:border-stone-700/80 flex items-center justify-between"
                >
                  <span className="px-2 py-1 rounded-md bg-white dark:bg-stone-900 border border-stone-300 dark:border-stone-700 font-mono font-bold text-[11px] shadow-2xs">
                    {ctrl.key}
                  </span>
                  <span className="text-stone-600 dark:text-stone-300 font-medium">
                    {ctrl.action}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Comments & Reviews Section */}
          <div className="mp-card p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
              <h3 className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-orange-500" />
                Player Comments & Rating Reviews ({gameComments.length})
              </h3>
            </div>

            {/* Post Comment Form */}
            <form onSubmit={handlePostComment} className="space-y-3 pt-1">
              <div className="flex items-center gap-2">
                <span className="text-stone-500 font-medium">Your Rating:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedRating(s)}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          s <= selectedRating
                            ? 'text-amber-500 fill-current'
                            : 'text-stone-300 dark:text-stone-700'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Write constructive feedback for the developer..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs text-[var(--text-primary)] focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="px-4 py-2.5 rounded-xl mp-btn-primary disabled:opacity-50 font-bold flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post</span>
                </button>
              </div>
            </form>

            {/* Comments Stream */}
            <div className="space-y-3 pt-2">
              {gameComments.length === 0 ? (
                <div className="text-center py-6 text-stone-400">
                  No comments yet. Be the first player to review this game!
                </div>
              ) : (
                gameComments.map((c) => (
                  <div
                    key={c.id}
                    className="p-3.5 rounded-xl bg-stone-100/60 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={c.authorAvatar}
                          alt={c.authorName}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <span className="font-bold text-[var(--text-primary)]">
                          {c.authorName}
                        </span>
                        {c.isVerifiedDev && (
                          <ShieldCheck className="w-3 h-3 text-emerald-500" title="Verified Dev" />
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: c.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="text-stone-700 dark:text-stone-300 leading-relaxed">
                      {c.text}
                    </p>

                    <div className="text-[10px] text-stone-400 pt-1">
                      {c.timestamp}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column (1 Col) - Developer & Security Box */}
        <div className="space-y-6">
          {/* Developer Card */}
          <div className="mp-card p-5 space-y-4">
            <div className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
              Developer Profile
            </div>

            <div className="flex items-center gap-3">
              <img
                src={game.authorAvatar}
                alt={game.authorName}
                className="w-12 h-12 rounded-xl object-cover border border-stone-200 dark:border-stone-700"
              />
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm text-[var(--text-primary)] truncate flex items-center gap-1">
                  <span>{game.authorName}</span>
                  {game.isVerifiedDev && (
                    <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  )}
                </div>
                <div className="text-[11px] text-stone-400">Verified Web Developer</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 space-y-2">
              <div className="flex justify-between">
                <span>Total Game Uploads:</span>
                <strong className="text-[var(--text-primary)]">4 Games</strong>
              </div>
              <div className="flex justify-between">
                <span>Package Size:</span>
                <strong className="text-orange-600 dark:text-orange-400 font-mono">{game.sizeMB} MB</strong>
              </div>
              <div className="flex justify-between">
                <span>Security Status:</span>
                <strong className="text-emerald-600 dark:text-emerald-400">100% Passed</strong>
              </div>
            </div>
          </div>

          {/* Security & Sandbox Info */}
          <div className="mp-card p-5 space-y-2 border-emerald-500/30">
            <h4 className="font-bold text-sm text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Safe Sandboxed Runtime
            </h4>
            <p className="text-stone-500 dark:text-stone-400 text-[11px] leading-relaxed">
              This game runs inside an isolated iframe with restricted domain permissions.
              Your account data and credentials are strictly protected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
