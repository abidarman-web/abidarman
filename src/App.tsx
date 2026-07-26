import React, { useState, useEffect } from 'react';
import {
  Game,
  GameCategory,
  GameComment,
  UserProfile,
  AdConfig
} from './types';
import {
  INITIAL_GAMES,
  INITIAL_COMMENTS,
  INITIAL_USER
} from './data/initialData';

import { Header } from './components/Header';
import { Sidebar, NavTab } from './components/Sidebar';
import { GameCard } from './components/GameCard';
import { GameView } from './components/GameView';
import { UploadModal } from './components/UploadModal';
import { Dashboard } from './components/Dashboard';
import { LegalView } from './components/LegalView';
import { AchievementsModal } from './components/AchievementsModal';
import { AdUnit } from './components/AdUnit';

import {
  Flame,
  Sparkles,
  Gamepad2,
  Star,
  Trophy,
  Users,
  Play,
  ShieldCheck,
  ArrowRight,
  Heart,
  Upload,
  Lock,
  Globe
} from 'lucide-react';

export default function App() {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [comments, setComments] = useState<GameComment[]>(INITIAL_COMMENTS);
  const [currentUser, setCurrentUser] = useState<UserProfile>(INITIAL_USER);
  const [activeNavTab, setActiveNavTab] = useState<NavTab>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Theme & Modals State
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);

  // AdSense Config State
  const [adConfig, setAdConfig] = useState<AdConfig>({
    enabled: true,
    pubId: 'ca-pub-9847102938471029',
    slotSidebar: '1234567890',
    slotBetweenLists: '0987654321',
    slotBelowDesc: '1122334455',
    slotFooter: '5544332211',
    showDemoPlaceholders: true,
  });

  // Apply Theme class on root HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Toggle Favorites
  const handleToggleFavorite = (gameId: string) => {
    setCurrentUser((prev) => {
      const exists = prev.favorites.includes(gameId);
      const newFavs = exists
        ? prev.favorites.filter((id) => id !== gameId)
        : [...prev.favorites, gameId];
      return { ...prev, favorites: newFavs };
    });
  };

  // Add Comment
  const handleAddComment = (gameId: string, text: string, rating: number) => {
    const newComment: GameComment = {
      id: `comment-${Date.now()}`,
      gameId,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      isVerifiedDev: currentUser.isVerifiedDev,
      text,
      rating,
      timestamp: 'Just now',
      likesCount: 0,
    };
    setComments((prev) => [newComment, ...prev]);

    // Update game rating
    setGames((prev) =>
      prev.map((g) => {
        if (g.id === gameId) {
          const newRatingCount = g.ratingCount + 1;
          const newRating = (g.rating * g.ratingCount + rating) / newRatingCount;
          return { ...g, rating: parseFloat(newRating.toFixed(1)), ratingCount: newRatingCount };
        }
        return g;
      })
    );
  };

  // Add Uploaded Game
  const handleUploadSuccess = (newGame: Game) => {
    setGames((prev) => [newGame, ...prev]);
    setSelectedGame(newGame);
    setActiveNavTab('home');
  };

  // Filter games based on search and category
  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || game.category === selectedCategory;

    if (activeNavTab === 'trending') return matchesSearch && matchesCategory && game.isTrending;
    if (activeNavTab === 'featured') return matchesSearch && matchesCategory && game.isFeatured;
    if (activeNavTab === 'top_rated') return matchesSearch && matchesCategory && game.rating >= 4.7;
    if (activeNavTab === 'favorites')
      return matchesSearch && matchesCategory && currentUser.favorites.includes(game.id);

    return matchesSearch && matchesCategory;
  });

  const featuredGame = games.find((g) => g.isFeatured) || games[0];
  const categoriesList: GameCategory[] = [
    'Action',
    'Adventure',
    'Sandbox',
    'Horror',
    'Puzzle',
    'Platformer',
    'Racing',
    'Arcade',
    '3D & Voxel',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-primary)] font-sans antialiased selection:bg-orange-500 selection:text-white transition-colors duration-200">
      {/* Top Navbar */}
      <Header
        games={games}
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectGame={(g) => setSelectedGame(g)}
        onOpenUpload={() => setIsUploadModalOpen(true)}
        onOpenProfile={() => setActiveNavTab('profile')}
        onOpenAchievements={() => setIsAchievementsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Container Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeNavTab}
          onTabChange={(tab) => {
            if (tab === 'upload') {
              setIsUploadModalOpen(true);
            } else {
              setActiveNavTab(tab);
              setSelectedGame(null);
            }
          }}
          favoritesCount={currentUser.favorites.length}
          adConfig={adConfig}
        />

        {/* Content Pane */}
        <main className="flex-1 min-w-0 space-y-6">
          {/* If a game is actively selected, render GameView */}
          {selectedGame ? (
            <GameView
              game={selectedGame}
              comments={comments}
              currentUser={currentUser}
              isFavorite={currentUser.favorites.includes(selectedGame.id)}
              onToggleFavorite={handleToggleFavorite}
              onAddComment={handleAddComment}
              onBack={() => setSelectedGame(null)}
              adConfig={adConfig}
            />
          ) : activeNavTab === 'legal' ? (
            <LegalView />
          ) : activeNavTab === 'dashboard' ? (
            <Dashboard
              games={games}
              comments={comments}
              currentUser={currentUser}
              onSelectGame={(g) => setSelectedGame(g)}
              adConfig={adConfig}
              onUpdateAdConfig={setAdConfig}
            />
          ) : activeNavTab === 'profile' ? (
            <div className="space-y-6 text-xs text-[var(--text-primary)]">
              {/* Profile Card */}
              <div className="mp-card p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-orange-500"
                  />
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <span>{currentUser.name}</span>
                      {currentUser.isVerifiedDev && (
                        <ShieldCheck className="w-4 h-4 text-emerald-500" title="Verified Dev" />
                      )}
                    </h2>
                    <p className="text-stone-400 text-xs">{currentUser.email}</p>
                    <p className="text-stone-500 mt-1">{currentUser.bio}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-[var(--border-color)] text-center">
                  <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800">
                    <span className="text-lg font-bold text-orange-500">
                      {currentUser.uploadedGamesCount}
                    </span>
                    <span className="block text-[10px] text-stone-400 font-medium">Uploaded Games</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800">
                    <span className="text-lg font-bold text-emerald-500">
                      {currentUser.totalPlaysCount.toLocaleString()}
                    </span>
                    <span className="block text-[10px] text-stone-400 font-medium">Total Plays</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-800">
                    <span className="text-lg font-bold text-amber-500">
                      {currentUser.favorites.length}
                    </span>
                    <span className="block text-[10px] text-stone-400 font-medium">Favorite Games</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Default Home & Library View */
            <div className="space-y-8">
              {/* Large Featured Game Hero Banner (Home only) */}
              {activeNavTab === 'home' && !searchQuery && featuredGame && (
                <div className="relative rounded-2xl overflow-hidden mp-card border-stone-200/80 dark:border-stone-800 shadow-xl group cursor-pointer"
                     onClick={() => setSelectedGame(featuredGame)}>
                  <img
                    src={featuredGame.coverUrl}
                    alt={featuredGame.title}
                    className="w-full h-80 sm:h-96 object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-orange-500 text-white">
                        ★ Featured Flagship Game
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-900/80 backdrop-blur-md border border-white/20">
                        {featuredGame.category}
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-4xl font-black tracking-tight drop-shadow-md">
                      {featuredGame.title}
                    </h1>

                    <p className="text-xs text-stone-300 max-w-2xl line-clamp-2 leading-relaxed">
                      {featuredGame.description}
                    </p>

                    <div className="pt-2 flex items-center gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedGame(featuredGame);
                        }}
                        className="px-6 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shadow-lg inline-flex items-center gap-2 transform hover:scale-105 transition-all"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>Play Now</span>
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Categories Filter Pills */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-orange-500" />
                    Categories
                  </h3>
                </div>

                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs">
                  <button
                    onClick={() => setSelectedCategory('All')}
                    className={`px-3.5 py-1.5 rounded-xl font-semibold shrink-0 transition-all ${
                      selectedCategory === 'All'
                        ? 'bg-orange-500 text-white shadow-sm'
                        : 'bg-[var(--bg-surface)] border border-[var(--border-color)] hover:bg-[var(--hover-orange)]'
                    }`}
                  >
                    All Games ({games.length})
                  </button>

                  {categoriesList.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
                        selectedCategory === cat
                          ? 'bg-orange-500 text-white font-semibold shadow-sm'
                          : 'bg-[var(--bg-surface)] border border-[var(--border-color)] hover:bg-[var(--hover-orange)] text-[var(--text-primary)]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Games Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-[var(--text-primary)] flex items-center gap-2">
                    {activeNavTab === 'trending' ? (
                      <Flame className="w-5 h-5 text-orange-500" />
                    ) : activeNavTab === 'new' ? (
                      <Sparkles className="w-5 h-5 text-amber-500" />
                    ) : activeNavTab === 'top_rated' ? (
                      <Trophy className="w-5 h-5 text-amber-500" />
                    ) : (
                      <Gamepad2 className="w-5 h-5 text-orange-500" />
                    )}
                    <span className="capitalize">{activeNavTab.replace('_', ' ')} Games</span>
                  </h3>
                </div>

                {filteredGames.length === 0 ? (
                  <div className="p-12 text-center rounded-2xl mp-card space-y-3">
                    <Gamepad2 className="w-10 h-10 text-stone-400 mx-auto" />
                    <div className="font-bold text-sm">No games found in this selection</div>
                    <p className="text-xs text-stone-400">
                      Try resetting your search query or category filter.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredGames.map((game) => (
                      <GameCard
                        key={game.id}
                        game={game}
                        isFavorite={currentUser.favorites.includes(game.id)}
                        onToggleFavorite={(e, id) => handleToggleFavorite(id)}
                        onSelectGame={(g) => setSelectedGame(g)}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Unobtrusive Ad Banner Between Lists */}
              <AdUnit placement="between_lists" adConfig={adConfig} />

              {/* Top Verified Developers Grid */}
              <div className="space-y-3 pt-4 border-t border-[var(--border-color)]">
                <h3 className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                  <Users className="w-4 h-4 text-orange-500" />
                  Top Verified Developers
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  {games.map((g) => g.authorName).filter((v, i, a) => a.indexOf(v) === i).map((devName, i) => {
                    const devGames = games.filter((g) => g.authorName === devName);
                    return (
                      <div
                        key={i}
                        className="mp-card p-3.5 flex items-center gap-3 rounded-xl hover:border-orange-500 transition-all cursor-pointer"
                      >
                        <img
                          src={devGames[0]?.authorAvatar || currentUser.avatar}
                          alt={devName}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-[var(--text-primary)] truncate flex items-center gap-1">
                            <span>{devName}</span>
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          </div>
                          <div className="text-[11px] text-stone-400">
                            {devGames.length} Published Games
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Unobtrusive Footer & Policy Links */}
      <footer className="w-full bg-[var(--bg-surface)] border-t border-[var(--border-color)] py-8 mt-12 text-xs text-stone-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <AdUnit placement="footer" adConfig={adConfig} />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[var(--border-color)]">
            <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
              <span>MegaPlay Browser Gaming Platform</span>
            </div>

            <div className="flex items-center gap-4 flex-wrap justify-center text-[11px]">
              <button onClick={() => { setActiveNavTab('legal'); setSelectedGame(null); }} className="hover:text-orange-500">
                Privacy Policy
              </button>
              <button onClick={() => { setActiveNavTab('legal'); setSelectedGame(null); }} className="hover:text-orange-500">
                Terms of Service
              </button>
              <button onClick={() => { setActiveNavTab('legal'); setSelectedGame(null); }} className="hover:text-orange-500">
                Cookie Policy
              </button>
              <button onClick={() => { setActiveNavTab('legal'); setSelectedGame(null); }} className="hover:text-orange-500">
                DMCA / Copyright
              </button>
              <button onClick={() => { setActiveNavTab('legal'); setSelectedGame(null); }} className="hover:text-orange-500">
                Developer Agreement
              </button>
            </div>

            <div className="text-[10px] text-stone-400">
              © 2026 MegaPlay. All web games run inside isolated sandboxes.
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <UploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        currentUser={currentUser}
        onUploadSuccess={handleUploadSuccess}
      />

      <AchievementsModal
        isOpen={isAchievementsOpen}
        onClose={() => setIsAchievementsOpen(false)}
        achievements={currentUser.achievements}
      />
    </div>
  );
}
