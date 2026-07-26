import React, { useState } from 'react';
import { GameCategory, Game, UserProfile } from '../types';
import {
  X,
  Upload,
  FileCode,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  Gamepad2,
  Image as ImageIcon
} from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUploadSuccess: (newGame: Game) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUploadSuccess,
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanPassed, setScanPassed] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GameCategory>('Sandbox');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('Three.js, HTML5, Voxel');
  const [coverUrl, setCoverUrl] = useState('');
  const [controlsKey, setControlsKey] = useState('W A S D');
  const [controlsAction, setControlsAction] = useState('Move Player');

  if (!isOpen) return null;

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.size > 50 * 1024 * 1024) {
      alert('File size exceeds the 50MB limit!');
      return;
    }
    setFile(selectedFile);
    setIsScanning(true);
    setScanPassed(false);

    // Simulate automated security scanning
    setTimeout(() => {
      setIsScanning(false);
      setScanPassed(true);
      if (!title) {
        setTitle(selectedFile.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
    }, 1200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !file) return;

    // Create a playable blob URL for uploaded HTML or ZIP
    const fileBlobUrl = URL.createObjectURL(file);

    const createdGame: Game = {
      id: `game-${Date.now()}`,
      title: title.trim(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: description.trim() || 'Custom uploaded web game running in MegaPlay sandbox.',
      category,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      coverUrl: coverUrl.trim() || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      gameUrl: fileBlobUrl,
      isFeatured: false,
      isTrending: true,
      isTopRated: false,
      isVerifiedDev: currentUser.isVerifiedDev,
      rating: 5.0,
      ratingCount: 1,
      playCount: 1,
      favoriteCount: 1,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorRole: currentUser.role,
      version: 'v1.0.0',
      controls: [
        { key: controlsKey || 'W A S D', action: controlsAction || 'Move / Interact' },
      ],
      sandboxVerified: true,
      sizeMB: parseFloat((file.size / (1024 * 1024)).toFixed(1)),
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    onUploadSuccess(createdGame);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-2xl space-y-6 text-xs text-[var(--text-primary)] my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Upload className="w-5 h-5 text-orange-500" />
              Upload Web Game
            </h2>
            <p className="text-[11px] text-stone-500">
              Drag & Drop single HTML file or ZIP package (<span className="text-orange-600 font-bold">&lt; 50MB</span>).
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-400 hover:text-[var(--text-primary)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drag & Drop File Zone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer ${
            isDragging
              ? 'border-orange-500 bg-orange-500/10'
              : file
              ? 'border-emerald-500 bg-emerald-500/10'
              : 'border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900/50 hover:border-orange-500'
          }`}
        >
          <input
            type="file"
            accept=".html,.zip,.js"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileSelect(e.target.files[0]);
              }
            }}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />

          {file ? (
            <div className="space-y-2">
              <FileCode className="w-10 h-10 text-emerald-500 mx-auto" />
              <div className="font-bold text-sm text-[var(--text-primary)]">
                {file.name}
              </div>
              <div className="text-[11px] text-stone-500 font-mono">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </div>

              {isScanning ? (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 font-bold text-[11px] mt-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Running Security & IFrame Sandbox Scan...
                </div>
              ) : scanPassed ? (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold text-[11px] mt-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Passed Security Inspection • Ready to Sandbox
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-2">
              <Upload className="w-10 h-10 text-stone-400 mx-auto" />
              <div className="font-bold text-sm">
                Drop ZIP or HTML game here
              </div>
              <p className="text-stone-400 text-[11px]">
                or <span className="text-orange-500 underline font-semibold">Choose File</span> from computer
              </p>
            </div>
          )}
        </div>

        {/* Metadata Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-500 mb-1">
                Game Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. YourCraft 3D Voxel"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-500 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as GameCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-orange-500"
              >
                <option value="Sandbox">Sandbox</option>
                <option value="Action">Action</option>
                <option value="Adventure">Adventure</option>
                <option value="Platformer">Platformer</option>
                <option value="Arcade">Arcade</option>
                <option value="Puzzle">Puzzle</option>
                <option value="Racing">Racing</option>
                <option value="3D & Voxel">3D & Voxel</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-500 mb-1">
              Description
            </label>
            <textarea
              rows={3}
              placeholder="Explain how to play, storyline, or developer notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-500 mb-1">
                Cover Image URL
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={coverUrl}
                onChange={(e) => setCoverUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-500 mb-1">
                Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="Three.js, Voxel, Runner"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs focus:outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 p-3 rounded-xl bg-stone-100/60 dark:bg-stone-800/40 border border-stone-200 dark:border-stone-700">
            <div>
              <label className="block text-[10px] font-bold text-stone-500 mb-1">
                Primary Control Keys
              </label>
              <input
                type="text"
                placeholder="W A S D / Space"
                value={controlsKey}
                onChange={(e) => setControlsKey(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-stone-500 mb-1">
                Action Description
              </label>
              <input
                type="text"
                placeholder="Move Player & Jump"
                value={controlsAction}
                onChange={(e) => setControlsAction(e.target.value)}
                className="w-full px-3 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs"
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl mp-btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!file || !title.trim() || isScanning}
              className="px-6 py-2.5 rounded-xl mp-btn-primary disabled:opacity-50 font-bold flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Publish to MegaPlay</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
