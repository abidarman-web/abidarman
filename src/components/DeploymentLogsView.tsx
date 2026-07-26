import React from 'react';
import { DeploymentLog } from '../types';
import { Terminal, CheckCircle2, AlertCircle, Clock, GitCommit, Server, User } from 'lucide-react';

interface DeploymentLogsViewProps {
  logs: DeploymentLog[];
}

export const DeploymentLogsView: React.FC<DeploymentLogsViewProps> = ({ logs }) => {
  return (
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="p-6 rounded-3xl glass-panel border border-white/20 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-300 font-semibold text-xs mb-1">
            <Terminal className="w-4 h-4 text-indigo-400" />
            <span>CI/CD Build & Release Terminal</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Deployment Audit Logs</h2>
          <p className="text-xs text-slate-300">Live build statuses, commit hashes, and host environments</p>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
          {logs.length} Recent Deployments Recorded
        </div>
      </div>

      {/* Logs Table / List */}
      <div className="p-6 rounded-3xl glass-panel border border-white/15 space-y-3 shadow-xl overflow-x-auto">
        <div className="min-w-[600px] space-y-3">
          <div className="grid grid-cols-12 text-[11px] font-bold uppercase text-slate-400 pb-2 border-b border-white/10 px-2">
            <div className="col-span-3">Application</div>
            <div className="col-span-2">Environment</div>
            <div className="col-span-2">Platform</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Author</div>
            <div className="col-span-1 text-right">Commit</div>
          </div>

          {logs.map((log) => (
            <div
              key={log.id}
              className="grid grid-cols-12 items-center text-xs p-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-mono"
            >
              <div className="col-span-3 font-semibold text-white truncate font-sans">
                {log.appTitle}
                <span className="block text-[10px] text-slate-400 font-normal">{log.timestamp}</span>
              </div>

              <div className="col-span-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/10 text-slate-300 border border-white/10">
                  {log.environment}
                </span>
              </div>

              <div className="col-span-2 text-indigo-300 font-semibold">
                {log.platform}
              </div>

              <div className="col-span-2">
                {log.status === 'Success' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Success
                  </span>
                ) : log.status === 'Building' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    <Clock className="w-3 h-3 text-amber-400 animate-spin" /> Building
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/20 text-red-300 border border-red-500/30">
                    <AlertCircle className="w-3 h-3 text-red-400" /> Failed
                  </span>
                )}
              </div>

              <div className="col-span-2 text-slate-300 font-sans">
                {log.deployedBy}
              </div>

              <div className="col-span-1 text-right text-slate-400 flex items-center justify-end gap-1">
                <GitCommit className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>{log.commitHash}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
