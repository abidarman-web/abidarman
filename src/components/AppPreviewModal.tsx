import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppItem } from '../types';
import {
  X,
  ExternalLink,
  Maximize2,
  Minimize2,
  RefreshCw,
  Monitor,
  Tablet,
  Smartphone,
  Shield,
  Zap,
  Briefcase,
  Play,
  RotateCcw,
  Sparkles,
  Calculator,
  Cpu,
  CheckCircle2,
  Globe
} from 'lucide-react';

interface AppPreviewModalProps {
  app: AppItem | null;
  onClose: () => void;
  onLaunchExternal: (app: AppItem) => void;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export const AppPreviewModal: React.FC<AppPreviewModalProps> = ({
  app,
  onClose,
  onLaunchExternal,
}) => {
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'info' | 'features'>('preview');

  // Interactive state for preview simulation
  const [velocity, setVelocity] = useState<number>(25);
  const [angle, setAngle] = useState<number>(45);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Invoice simulator state
  const [invClient, setInvClient] = useState<string>('Digoff Enterprise Inc.');
  const [invAmount, setInvAmount] = useState<number>(1250);
  const [invStatus, setInvStatus] = useState<string>('Paid');

  if (!app) return null;

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const getViewportWidth = () => {
    switch (viewport) {
      case 'mobile': return 'max-w-sm';
      case 'tablet': return 'max-w-2xl';
      default: return 'max-w-5xl';
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-950/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 15 }}
          className={`relative w-full ${getViewportWidth()} h-[85vh] flex flex-col rounded-3xl glass-panel border border-white/20 shadow-2xl text-white overflow-hidden transition-all duration-300`}
        >
          {/* Simulated Browser Bar Header */}
          <div className="px-4 py-3 bg-slate-900/80 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
            {/* Window Controls Dot */}
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors flex items-center justify-center text-[8px] text-red-950 font-bold"
              >
                <X className="w-2.5 h-2.5 opacity-0 hover:opacity-100" />
              </button>
              <div className="w-3.5 h-3.5 rounded-full bg-amber-500" />
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-500" />
            </div>

            {/* Address Bar */}
            <div className="flex-1 max-w-xl mx-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/40 border border-white/10 text-xs font-mono text-slate-300">
              <Shield className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-emerald-400 font-semibold">https://</span>
              <span className="truncate">{app.url.replace('https://', '')}</span>
              <button
                onClick={handleRefresh}
                className={`ml-auto p-1 rounded-lg hover:bg-white/10 text-slate-400 transition-all ${
                  isRefreshing ? 'animate-spin text-indigo-400' : ''
                }`}
                title="Refresh Preview"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Viewport Sizers & External Launch */}
            <div className="flex items-center gap-1.5">
              <div className="hidden sm:flex items-center p-1 rounded-xl bg-white/5 border border-white/10 mr-2">
                <button
                  onClick={() => setViewport('desktop')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewport === 'desktop' ? 'bg-indigo-600/60 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Desktop View"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewport('tablet')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewport === 'tablet' ? 'bg-indigo-600/60 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Tablet View"
                >
                  <Tablet className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewport('mobile')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewport === 'mobile' ? 'bg-indigo-600/60 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                  title="Mobile View"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => onLaunchExternal(app)}
                className="px-3 py-1.5 rounded-xl glass-button text-xs font-semibold text-white flex items-center gap-1.5 shadow-md"
              >
                <span>Launch Full Tab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* App Info Header Bar */}
          <div className="px-6 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between gap-4 text-xs shrink-0">
            <div className="flex items-center gap-3">
              <span className="font-bold text-white text-sm">{app.title}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
                {app.category}
              </span>
              <span className="text-slate-400 hidden md:inline">• Deployed on {app.platform} ({app.version})</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeTab === 'preview' ? 'bg-indigo-500/30 text-indigo-200 border border-indigo-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                Interactive Playground
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`px-3 py-1 rounded-lg transition-all ${
                  activeTab === 'features' ? 'bg-indigo-500/30 text-indigo-200 border border-indigo-400/40' : 'text-slate-400 hover:text-white'
                }`}
              >
                App Specs & Features
              </button>
            </div>
          </div>

          {/* Main Simulated Interactive Viewport Body */}
          <div className="flex-1 overflow-y-auto p-6 bg-slate-950/60 relative flex flex-col items-center justify-center">
            {activeTab === 'preview' ? (
              <div className="w-full h-full flex flex-col items-center justify-center max-w-4xl mx-auto space-y-6">
                {/* Tailored Interactive Preview Engine based on App Title */}
                {app.id === 'app-physics-sim' ? (
                  <div className="w-full p-6 rounded-2xl glass-panel border border-white/20 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2 text-indigo-300 font-bold">
                        <Zap className="w-5 h-5 text-amber-400" />
                        <span>Interactive Grade 10 Kinematics Simulator</span>
                      </div>
                      <span className="text-xs text-emerald-400 font-mono">Status: 60 FPS Canvas Ready</span>
                    </div>

                    {/* Canvas simulation graphic */}
                    <div className="w-full h-48 bg-slate-900/90 rounded-xl border border-white/10 relative overflow-hidden flex items-end justify-start p-4">
                      {/* Grid lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:20px_20px]" />
                      
                      {/* Trajectory curve */}
                      <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <path
                          d={`M 20 170 Q ${20 + velocity * 3} ${170 - angle * 2}, ${20 + velocity * 7} 170`}
                          fill="none"
                          stroke="#818cf8"
                          strokeWidth="3"
                          strokeDasharray="6 4"
                        />
                      </svg>

                      {/* Projectile ball */}
                      <motion.div
                        animate={isSimulating ? { x: velocity * 7, y: [0, -angle * 2, 0] } : { x: 0, y: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        className="w-5 h-5 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 shadow-lg shadow-amber-500/50 relative z-10"
                      />

                      <div className="absolute top-3 right-3 text-[11px] font-mono text-slate-300 space-y-1 bg-slate-950/80 p-2 rounded-lg border border-white/10">
                        <div>Launch Speed: <strong className="text-indigo-300">{velocity} m/s</strong></div>
                        <div>Angle: <strong className="text-indigo-300">{angle}°</strong></div>
                        <div>Distance: <strong className="text-emerald-300">{((velocity * velocity * Math.sin(2 * angle * Math.PI / 180)) / 9.8).toFixed(1)} m</strong></div>
                      </div>
                    </div>

                    {/* Simulation Controls */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div className="space-y-1">
                        <label className="text-slate-300 font-medium">Initial Velocity (m/s): {velocity}</label>
                        <input
                          type="range"
                          min={5}
                          max={50}
                          value={velocity}
                          onChange={(e) => setVelocity(Number(e.target.value))}
                          className="w-full accent-indigo-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-slate-300 font-medium">Launch Angle (°): {angle}</label>
                        <input
                          type="range"
                          min={10}
                          max={80}
                          value={angle}
                          onChange={(e) => setAngle(Number(e.target.value))}
                          className="w-full accent-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => setIsSimulating(true)}
                        className="px-4 py-2 rounded-xl glass-button text-xs font-bold text-white flex items-center gap-2"
                      >
                        <Play className="w-3.5 h-3.5" />
                        <span>Fire Projectile</span>
                      </button>
                      <button
                        onClick={() => setIsSimulating(false)}
                        className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-slate-200 flex items-center gap-2"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Cannon</span>
                      </button>
                    </div>
                  </div>
                ) : app.id === 'app-digoff-invoicing' ? (
                  /* Invoice Simulator */
                  <div className="w-full p-6 rounded-2xl glass-panel border border-white/20 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2 text-indigo-300 font-bold">
                        <Briefcase className="w-5 h-5 text-blue-400" />
                        <span>Father's Digoff Invoice Simulator</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        {invStatus}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-400 mb-1">Client Name</label>
                        <input
                          type="text"
                          value={invClient}
                          onChange={(e) => setInvClient(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl glass-input text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">Amount ($ USD)</label>
                        <input
                          type="number"
                          value={invAmount}
                          onChange={(e) => setInvAmount(Number(e.target.value))}
                          className="w-full px-3 py-2 rounded-xl glass-input text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-400 mb-1">Status</label>
                        <select
                          value={invStatus}
                          onChange={(e) => setInvStatus(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl glass-input text-white bg-slate-900"
                        >
                          <option value="Paid">Paid 🟢</option>
                          <option value="Pending">Pending 🟡</option>
                          <option value="Overdue">Overdue 🔴</option>
                        </select>
                      </div>
                    </div>

                    {/* Invoice Preview Box */}
                    <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 font-mono text-xs space-y-2">
                      <div className="flex justify-between text-slate-400 border-b border-white/10 pb-2">
                        <span>INVOICE #DIG-2026-089</span>
                        <span>Date: July 2026</span>
                      </div>
                      <div className="flex justify-between text-slate-200">
                        <span>Billed To: {invClient}</span>
                        <span className="font-bold text-emerald-400">${invAmount.toLocaleString()} USD</span>
                      </div>
                      <div className="text-[11px] text-slate-400 pt-2">
                        Includes Father's Digoff tax breakdown, auto QR code payment gateway, and instant PDF header signature.
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard Interactive Preview Frame */
                  <div className="w-full p-8 rounded-2xl glass-panel border border-white/20 text-center space-y-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                      <Globe className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{app.title}</h3>
                    <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                      {app.description}
                    </p>
                    <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 max-w-md mx-auto text-xs text-slate-300 space-y-2 text-left">
                      <div className="font-semibold text-indigo-300">Live Preview Info:</div>
                      <div>• Primary URL: <span className="font-mono text-emerald-300">{app.url}</span></div>
                      <div>• Hosting Platform: {app.platform}</div>
                      <div>• Total Launches: {app.launches} visits</div>
                    </div>
                    <button
                      onClick={() => onLaunchExternal(app)}
                      className="px-6 py-3 rounded-xl glass-button text-xs font-bold text-white inline-flex items-center gap-2 shadow-xl"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Application in New Tab</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Features Specs View */
              <div className="w-full max-w-3xl mx-auto space-y-4 text-xs">
                <div className="p-5 rounded-2xl glass-panel border border-white/20 space-y-3">
                  <h4 className="font-bold text-sm text-indigo-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    Core Features & Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {app.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 rounded-2xl glass-panel border border-white/20 space-y-2">
                  <h4 className="font-bold text-sm text-indigo-300">Technical Specifications</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                      <span className="text-slate-400 block">Category</span>
                      <strong className="text-white">{app.category}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                      <span className="text-slate-400 block">Author</span>
                      <strong className="text-white">{app.author}</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10">
                      <span className="text-slate-400 block">Server Cost Est.</span>
                      <strong className="text-emerald-300">{app.serverCostEstimate || '$0.00'}</strong>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
