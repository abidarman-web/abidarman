import React from 'react';
import { AppItem } from '../types';
import { BarChart3, TrendingUp, Globe, Server, Activity, ShieldCheck, Zap, Layers } from 'lucide-react';

interface AnalyticsViewProps {
  apps: AppItem[];
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ apps }) => {
  const totalLaunches = apps.reduce((sum, a) => sum + a.launches, 0);
  const liveCount = apps.filter((a) => a.status === 'live').length;
  const stagingCount = apps.filter((a) => a.status === 'staging').length;

  const platformBreakdown = apps.reduce((acc, app) => {
    acc[app.platform] = (acc[app.platform] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs mb-1">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>Abidarman Hub Telemetry & Metrics</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Deployment Analytics</h2>
          <p className="text-xs text-slate-300">Traffic, platform distribution, and app performance stats</p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>System Uptime: 99.98%</span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
          <span className="text-xs text-slate-400 font-medium">Total Web App Launches</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{totalLaunches.toLocaleString()}</span>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> +18.4%
            </span>
          </div>
          <p className="text-[10px] text-slate-400">Total visits across all deployed applications</p>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
          <span className="text-xs text-slate-400 font-medium">Live Production Apps</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-emerald-300">{liveCount}</span>
            <span className="text-xs font-semibold text-slate-400">of {apps.length} total</span>
          </div>
          <p className="text-[10px] text-slate-400">Deployed and accessible on Cloud Run / Vercel</p>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
          <span className="text-xs text-slate-400 font-medium">Staging & Pre-Release</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-amber-300">{stagingCount}</span>
            <span className="text-xs font-semibold text-amber-400">In Test</span>
          </div>
          <p className="text-[10px] text-slate-400">Digoff inventory & testing builds</p>
        </div>

        <div className="p-5 rounded-2xl glass-card border border-white/15 space-y-2">
          <span className="text-xs text-slate-400 font-medium">Avg User Satisfaction</span>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-purple-300">4.9 / 5.0</span>
            <span className="text-xs font-semibold text-purple-400">★ High</span>
          </div>
          <p className="text-[10px] text-slate-400">Based on school evaluator & father's feedback</p>
        </div>
      </div>

      {/* Platform Distribution */}
      <div className="p-6 rounded-3xl glass-panel border border-white/15 space-y-4 shadow-xl">
        <h3 className="font-bold text-base text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-indigo-400" />
          Hosting Platform Distribution
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(platformBreakdown).map(([platform, count], idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-200">{platform}</span>
                <span className="text-indigo-300">{count} Apps</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-white/10">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full"
                  style={{ width: `${(count / apps.length) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
