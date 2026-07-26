import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UserAccount,
  AppItem,
  DeploymentLog,
  SharedTask,
  AppCategory,
  DeploymentPlatform
} from './types';
import {
  INITIAL_USERS,
  INITIAL_APPS,
  INITIAL_LOGS,
  INITIAL_SHARED_TASKS
} from './data/initialData';

import { Header } from './components/Header';
import { Sidebar, TabType } from './components/Sidebar';
import { AppCard } from './components/AppCard';
import { AppPreviewModal } from './components/AppPreviewModal';
import { NewAppModal } from './components/NewAppModal';
import { LoginModal } from './components/LoginModal';
import { AiAssistantDrawer } from './components/AiAssistantDrawer';
import { DigoffCenter } from './components/DigoffCenter';
import { Grade10Hub } from './components/Grade10Hub';
import { AnalyticsView } from './components/AnalyticsView';
import { DeploymentLogsView } from './components/DeploymentLogsView';

import {
  LayoutGrid,
  Filter,
  Sparkles,
  Zap,
  Plus,
  ShieldCheck,
  Briefcase,
  GraduationCap,
  Layers,
  Search,
  Globe,
  Star
} from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserAccount>(INITIAL_USERS[0]);
  const [users] = useState<UserAccount[]>(INITIAL_USERS);
  const [apps, setApps] = useState<AppItem[]>(INITIAL_APPS);
  const [logs, setLogs] = useState<DeploymentLog[]>(INITIAL_LOGS);
  const [tasks, setTasks] = useState<SharedTask[]>(INITIAL_SHARED_TASKS);

  const [activeTab, setActiveTab] = useState<TabType>('apps');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');

  // Modals state
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNewAppModalOpen, setIsNewAppModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [previewingApp, setPreviewingApp] = useState<AppItem | null>(null);

  // Filter Apps
  const filteredApps = apps.filter((app) => {
    const matchesSearch =
      app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || app.category === selectedCategory;

    const matchesPlatform =
      selectedPlatform === 'All' || app.platform === selectedPlatform;

    // Guest users cannot see private digoff apps unless logged in as Father/Abidarman
    const isVisibleToUser =
      !app.isPrivate || currentUser.role === 'admin' || currentUser.role === 'father';

    return matchesSearch && matchesCategory && matchesPlatform && isVisibleToUser;
  });

  const handleAddApp = (newApp: Omit<AppItem, 'id' | 'launches' | 'rating' | 'lastUpdated'>) => {
    const createdApp: AppItem = {
      ...newApp,
      id: `app-${Date.now()}`,
      launches: 1,
      rating: 5.0,
      lastUpdated: 'Just now',
    };

    setApps((prev) => [createdApp, ...prev]);

    // Add deployment log
    const newLog: DeploymentLog = {
      id: `log-${Date.now()}`,
      appId: createdApp.id,
      appTitle: createdApp.title,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'Success',
      environment: 'Production',
      deployedBy: currentUser.name,
      notes: `Registered and launched ${createdApp.title} on ${createdApp.platform}`,
      commitHash: Math.random().toString(16).substring(2, 9),
      platform: createdApp.platform,
    };

    setLogs((prev) => [newLog, ...prev]);
  };

  const handleDeleteApp = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id));
  };

  const handleToggleStatus = (id: string) => {
    setApps((prev) =>
      prev.map((a) => {
        if (a.id === id) {
          const nextStatus = a.status === 'live' ? 'staging' : 'live';
          return { ...a, status: nextStatus };
        }
        return a;
      })
    );
  };

  const handleLaunchApp = (app: AppItem) => {
    // Increment launches count
    setApps((prev) =>
      prev.map((a) => (a.id === app.id ? { ...a, launches: a.launches + 1 } : a))
    );
    window.open(app.url, '_blank');
  };

  const handleAddTask = (task: Omit<SharedTask, 'id'>) => {
    const newTask: SharedTask = {
      ...task,
      id: `task-${Date.now()}`,
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggleTaskStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          return {
            ...t,
            status: t.status === 'completed' ? 'pending' : 'completed',
          };
        }
        return t;
      })
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">
      {/* Background Mesh Gradient & Glowing Flares */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] animate-glow" />
        <div className="absolute bottom-1/3 right-10 w-[450px] h-[450px] bg-purple-600/15 rounded-full blur-[140px] animate-glow" />
        <div className="absolute top-2/3 left-10 w-[350px] h-[350px] bg-pink-600/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <Header
          currentUser={currentUser}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onOpenNewAppModal={() => setIsNewAppModalOpen(true)}
          onOpenLoginModal={() => setIsLoginModalOpen(true)}
          onToggleAiDrawer={() => setIsAiDrawerOpen(!isAiDrawerOpen)}
          liveAppsCount={apps.filter((a) => a.status === 'live').length}
        />

        {/* Main Body */}
        <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto p-4 md:p-6 gap-6">
          {/* Sidebar */}
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            currentUser={currentUser}
            onOpenNewAppModal={() => setIsNewAppModalOpen(true)}
            totalAppsCount={apps.length}
          />

          {/* Main Content Pane */}
          <main className="flex-1 min-w-0 space-y-6">
            {activeTab === 'apps' && (
              <div className="space-y-6">
                {/* Hero Banner */}
                <div className="relative p-6 md:p-8 rounded-3xl glass-panel border border-white/20 overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
                  <div className="relative z-10 space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Glassmorphism Multi-App Workspace</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
                      Abidarman Web Applications Portal
                    </h2>
                    <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                      Deploy, organize, launch, and test multiple web applications built for Grade 10 STEM, high school projects, and my father's digital office ("digoff").
                    </p>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        onClick={() => setIsNewAppModalOpen(true)}
                        className="px-4 py-2.5 rounded-xl glass-button text-xs font-bold text-white flex items-center gap-2 shadow-lg"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Deploy New App</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('ai_studio')}
                        className="px-4 py-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/30 text-xs font-semibold text-purple-200 flex items-center gap-2 transition-all"
                      >
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span>Gemini App Architect</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Filters Row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl glass-panel border border-white/10 text-xs">
                  <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
                    <span className="text-slate-400 font-semibold uppercase tracking-wider text-[10px] shrink-0 mr-1">
                      Categories:
                    </span>
                    {['All', 'School & STEM', "Father's Digoff", 'AI & Innovation', 'Utilities & Tools', 'Games & Interactive'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 rounded-xl font-medium shrink-0 transition-all ${
                          selectedCategory === cat
                            ? 'bg-indigo-600/40 text-white border border-indigo-400/60 shadow-sm'
                            : 'bg-white/5 text-slate-300 hover:bg-white/10 border border-transparent'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={selectedPlatform}
                      onChange={(e) => setSelectedPlatform(e.target.value)}
                      className="px-3 py-1.5 rounded-xl glass-input bg-slate-900 border border-white/15 text-slate-200 text-xs"
                    >
                      <option value="All">All Platforms</option>
                      <option value="Cloud Run">Cloud Run</option>
                      <option value="Vercel">Vercel</option>
                      <option value="Netlify">Netlify</option>
                      <option value="AI Studio">AI Studio</option>
                      <option value="GitHub Pages">GitHub Pages</option>
                    </select>
                  </div>
                </div>

                {/* Web Apps Cards Grid */}
                {filteredApps.length === 0 ? (
                  <div className="p-12 text-center rounded-3xl glass-panel border border-white/10 space-y-3">
                    <Search className="w-10 h-10 text-slate-500 mx-auto" />
                    <h3 className="text-base font-bold text-white">No applications match your filter</h3>
                    <p className="text-xs text-slate-400">Try adjusting your category search or deploy a new web app blueprint.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredApps.map((app) => (
                      <AppCard
                        key={app.id}
                        app={app}
                        currentUser={currentUser}
                        onPreview={setPreviewingApp}
                        onDelete={handleDeleteApp}
                        onToggleStatus={handleToggleStatus}
                        onLaunch={handleLaunchApp}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'digoff' && (
              <DigoffCenter
                currentUser={currentUser}
                apps={apps}
                tasks={tasks}
                onAddTask={handleAddTask}
                onToggleTaskStatus={handleToggleTaskStatus}
                onPreviewApp={setPreviewingApp}
              />
            )}

            {activeTab === 'grade10' && (
              <Grade10Hub
                apps={apps}
                onPreviewApp={setPreviewingApp}
                onLaunchExternal={handleLaunchApp}
              />
            )}

            {activeTab === 'ai_studio' && (
              <div className="space-y-6 text-white">
                <div className="p-6 md:p-8 rounded-3xl glass-panel border border-white/20 shadow-2xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold">
                    <Sparkles className="w-4 h-4 text-purple-400" />
                    <span>Gemini AI Architect Studio</span>
                  </div>
                  <h2 className="text-2xl font-bold">App Blueprint Engine & Code Generator</h2>
                  <p className="text-xs text-slate-300">
                    Type any web app concept for Grade 10 school projects or father's digital office. Gemini will auto-generate tech specifications and add it directly to your launcher!
                  </p>

                  <button
                    onClick={() => setIsNewAppModalOpen(true)}
                    className="px-5 py-3 rounded-xl glass-button text-xs font-bold text-white inline-flex items-center gap-2 shadow-xl"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Launch AI Blueprint Generator Modal</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && <AnalyticsView apps={apps} />}

            {activeTab === 'logs' && <DeploymentLogsView logs={logs} />}
          </main>
        </div>
      </div>

      {/* Modals & Slide-outs */}
      <LoginModal
        isOpen={isLoginModalOpen}
        users={users}
        currentUser={currentUser}
        onSelectUser={setCurrentUser}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <NewAppModal
        isOpen={isNewAppModalOpen}
        onClose={() => setIsNewAppModalOpen(false)}
        onAddApp={handleAddApp}
      />

      <AppPreviewModal
        app={previewingApp}
        onClose={() => setPreviewingApp(null)}
        onLaunchExternal={handleLaunchApp}
      />

      <AiAssistantDrawer
        isOpen={isAiDrawerOpen}
        onClose={() => setIsAiDrawerOpen(false)}
        currentUser={currentUser}
      />
    </div>
  );
}
