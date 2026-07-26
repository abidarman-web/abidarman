import React, { useState } from 'react';
import { motion } from 'motion/react';
import { UserAccount, AppItem, SharedTask } from '../types';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Plus,
  ShieldAlert,
  DollarSign,
  TrendingUp,
  Server,
  User,
  Check,
  Zap,
  Lock,
  Layers
} from 'lucide-react';

interface DigoffCenterProps {
  currentUser: UserAccount;
  apps: AppItem[];
  tasks: SharedTask[];
  onAddTask: (task: Omit<SharedTask, 'id'>) => void;
  onToggleTaskStatus: (taskId: string) => void;
  onPreviewApp: (app: AppItem) => void;
}

export const DigoffCenter: React.FC<DigoffCenterProps> = ({
  currentUser,
  apps,
  tasks,
  onAddTask,
  onToggleTaskStatus,
  onPreviewApp,
}) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [assignedTo, setAssignedTo] = useState<'Abidarman' | 'Father' | 'Both'>('Both');
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('High');

  // Filter digoff specific apps
  const digoffApps = apps.filter((a) => a.category === "Father's Digoff" || a.isPrivate);

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;

    onAddTask({
      title: taskTitle.trim(),
      assignedTo,
      status: 'pending',
      category: 'Digoff Office',
      dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      createdBy: currentUser.name,
      priority,
    });

    setTaskTitle('');
  };

  return (
    <div className="space-y-6 text-white">
      {/* Father's Digoff Hero Banner */}
      <div className="relative p-6 md:p-8 rounded-3xl glass-panel border border-white/20 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Father's Digital Office ("Digoff") Portal</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
              Office Utilities, Deployments & Shared Tasks
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Supervising digital business tools, invoice generators, store inventory apps, and collaborative father-son tasks built by Grade 10 developer Abidarman.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="text-xl font-bold text-blue-300">{digoffApps.length}</span>
              <span className="block text-[10px] text-slate-400 font-medium mt-0.5">Digoff Apps</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="text-xl font-bold text-emerald-300">
                {tasks.filter((t) => t.status === 'completed').length} / {tasks.length}
              </span>
              <span className="block text-[10px] text-slate-400 font-medium mt-0.5">Tasks Done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Father-Son Shared Tasks & Office App Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Manager Box */}
        <div className="p-6 rounded-3xl glass-panel border border-white/15 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-base text-white">Father-Son Shared Tasks</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              Active Roadmap
            </span>
          </div>

          {/* Create Task Form */}
          <form onSubmit={handleCreateTask} className="flex flex-col sm:flex-row gap-2 text-xs">
            <input
              type="text"
              placeholder="Add new task (e.g. Review Invoice PDF print format)..."
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl glass-input"
            />
            <select
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl glass-input bg-slate-900"
            >
              <option value="Both">Both</option>
              <option value="Abidarman">Abidarman</option>
              <option value="Father">Father</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl glass-button text-xs font-bold text-white shrink-0 flex items-center justify-center gap-1 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-2 pt-2 max-h-72 overflow-y-auto pr-1 text-xs">
            {tasks.map((t) => {
              const isDone = t.status === 'completed';
              return (
                <div
                  key={t.id}
                  className={`p-3 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-400 line-through'
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onToggleTaskStatus(t.id)}
                      className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                        isDone
                          ? 'bg-emerald-500 text-slate-950'
                          : 'border border-white/30 hover:border-indigo-400'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                    <div>
                      <span className="font-semibold">{t.title}</span>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                        <span>Assigned: <strong className="text-slate-300">{t.assignedTo}</strong></span>
                        <span>•</span>
                        <span>Due: {t.dueDate}</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      t.priority === 'High'
                        ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {t.priority}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Digoff Web Apps Showcase */}
        <div className="p-6 rounded-3xl glass-panel border border-white/15 space-y-4 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-400" />
              <h3 className="font-bold text-base text-white">Office Apps Catalog</h3>
            </div>
            <span className="text-xs text-slate-400">{digoffApps.length} Deployed</span>
          </div>

          <div className="space-y-3 max-h-80 overflow-y-auto pr-1 text-xs">
            {digoffApps.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all flex items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{app.title}</span>
                    {app.isPrivate && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] bg-red-500/20 text-red-300 border border-red-500/30 flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> Digoff Private
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-1">{app.description}</p>
                  <div className="text-[10px] text-indigo-300 font-mono">
                    Host: {app.platform} • Est. Cost: {app.serverCostEstimate || '$0.00'}
                  </div>
                </div>

                <button
                  onClick={() => onPreviewApp(app)}
                  className="px-3 py-2 rounded-xl glass-button text-xs font-semibold text-white shrink-0"
                >
                  Test App
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
