import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppItem, AppCategory, DeploymentPlatform } from '../types';
import {
  X,
  Plus,
  Sparkles,
  Zap,
  Globe,
  Github,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Code,
  Briefcase,
  Cpu,
  Database,
  Calculator,
  Calendar
} from 'lucide-react';

interface NewAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddApp: (app: Omit<AppItem, 'id' | 'launches' | 'rating' | 'lastUpdated'>) => void;
}

export const NewAppModal: React.FC<NewAppModalProps> = ({
  isOpen,
  onClose,
  onAddApp,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<AppCategory>('School & STEM');
  const [platform, setPlatform] = useState<DeploymentPlatform>('Cloud Run');
  const [url, setUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [tagsInput, setTagsInput] = useState('React, TypeScript, Tailwind');
  const [featuresInput, setFeaturesInput] = useState('Interactive Dashboard, Real-time updates');
  const [isPrivate, setIsPrivate] = useState(false);
  const [iconName, setIconName] = useState('Code');

  // AI Generation State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState('');

  if (!isOpen) return null;

  const handleAiGenerateBlueprint = async () => {
    if (!aiPrompt.trim()) return;
    setIsGeneratingAi(true);
    setAiError('');

    try {
      const res = await fetch('/api/ai/app-idea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (!res.ok) {
        throw new Error('Failed to generate blueprint');
      }

      const data = await res.json();
      if (data.title) setTitle(data.title);
      if (data.description) setDescription(data.description);
      if (data.category) setCategory(data.category as AppCategory);
      if (data.tags) setTagsInput(data.tags.join(', '));
      if (data.features) setFeaturesInput(data.features.join(', '));
      if (data.deploymentPlatform) setPlatform(data.deploymentPlatform as DeploymentPlatform);
      if (data.suggestedIcon) setIconName(data.suggestedIcon);

      if (!url) setUrl(`https://${(data.title || 'new-app').toLowerCase().replace(/[^a-z0-0]/g, '-')}.run.app`);
    } catch (err: any) {
      setAiError(err.message || 'Error generating blueprint');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const tags = tagsInput.split(',').map((t) => t.trim()).filter(Boolean);
    const features = featuresInput.split(',').map((f) => f.trim()).filter(Boolean);

    onAddApp({
      title: title.trim(),
      description: description.trim(),
      category,
      tags: tags.length ? tags : ['React', 'TypeScript'],
      url: url.trim() || 'https://my-deployed-app.run.app',
      repoUrl: repoUrl.trim() || 'https://github.com/abidarman/my-app',
      status: 'live',
      platform,
      iconName,
      author: 'Abidarman',
      isPrivate,
      version: 'v1.0.0',
      serverCostEstimate: '$0.00 / mo',
      features: features.length ? features : ['Interactive UI', 'Responsive Design'],
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setUrl('');
    setAiPrompt('');
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 rounded-3xl glass-panel border border-white/20 shadow-2xl text-white"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                <Plus className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Deploy & Register Web App</h2>
                <p className="text-xs text-slate-300">
                  Add a new web application to Abidarman's glassmorphism launcher
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* AI Blueprint Quick Generator Box */}
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 space-y-3 mb-6">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Gemini AI App Blueprint Generator</span>
            </div>
            <p className="text-[11px] text-slate-300">
              Describe an app concept (e.g., "Grade 10 Biology DNA Replication Simulator" or "Father's Warehouse Receipt Tracker"), and Gemini will pre-fill all fields!
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your web app idea..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAiGenerateBlueprint())}
                className="flex-1 px-3 py-2 text-xs rounded-xl glass-input border border-purple-400/30"
              />
              <button
                type="button"
                onClick={handleAiGenerateBlueprint}
                disabled={isGeneratingAi || !aiPrompt.trim()}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white flex items-center gap-1.5 disabled:opacity-50 transition-all shadow-md"
              >
                {isGeneratingAi ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Designing...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-amber-300" />
                    <span>Auto-Fill</span>
                  </>
                )}
              </button>
            </div>
            {aiError && <p className="text-[11px] text-red-300">{aiError}</p>}
          </div>

          {/* Manual Entry Form */}
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">App Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grade 10 Physics Lab"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as AppCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input bg-slate-900"
                >
                  <option value="School & STEM">School & STEM</option>
                  <option value="Father's Digoff">Father's Digoff</option>
                  <option value="Utilities & Tools">Utilities & Tools</option>
                  <option value="AI & Innovation">AI & Innovation</option>
                  <option value="Games & Interactive">Games & Interactive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Description *</label>
              <textarea
                required
                rows={2}
                placeholder="Brief summary of what this application does..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Target Deployed URL</label>
                <input
                  type="url"
                  placeholder="https://my-app.run.app"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Hosting Platform</label>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as DeploymentPlatform)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input bg-slate-900"
                >
                  <option value="Cloud Run">Cloud Run</option>
                  <option value="Vercel">Vercel</option>
                  <option value="Netlify">Netlify</option>
                  <option value="AI Studio">AI Studio</option>
                  <option value="GitHub Pages">GitHub Pages</option>
                  <option value="Custom Server">Custom Server</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Tech Tags (comma separated)</label>
                <input
                  type="text"
                  placeholder="React, TypeScript, Tailwind"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Icon Style</label>
                <select
                  value={iconName}
                  onChange={(e) => setIconName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input bg-slate-900"
                >
                  <option value="Zap">Zap (Energy / Physics)</option>
                  <option value="Briefcase">Briefcase (Business / Office)</option>
                  <option value="Cpu">Cpu (AI / Tech)</option>
                  <option value="Database">Database (Data / Records)</option>
                  <option value="Calculator">Calculator (Math / Trig)</option>
                  <option value="Sparkles">Sparkles (Neural / Smart)</option>
                  <option value="Calendar">Calendar (Schedule / Planner)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Key Features (comma separated)</label>
              <input
                type="text"
                placeholder="Interactive Graphs, PDF Export, Real-Time Sync"
                value={featuresInput}
                onChange={(e) => setFeaturesInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl glass-input"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="isPrivateCheck"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="w-4 h-4 accent-indigo-500 rounded"
              />
              <label htmlFor="isPrivateCheck" className="text-slate-300 font-medium">
                Restrict access to Father's Digoff Only (Private)
              </label>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 font-medium transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl glass-button text-white font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Register & Launch Web App</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
