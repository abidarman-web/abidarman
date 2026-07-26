import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserAccount } from '../types';
import { Shield, Lock, CheckCircle2, UserCheck, KeyRound, Sparkles, AlertCircle } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  users: UserAccount[];
  currentUser: UserAccount;
  onSelectUser: (user: UserAccount) => void;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  users,
  currentUser,
  onSelectUser,
  onClose,
}) => {
  const [selectedUser, setSelectedUser] = useState<UserAccount>(currentUser);
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleVerifyAndLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedUser.role === 'guest') {
      // Guest login freely
      onSelectUser(selectedUser);
      setSuccessMsg(`Welcome, Guest User!`);
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 700);
      return;
    }

    if (pin.trim() === selectedUser.pinCode) {
      onSelectUser(selectedUser);
      setSuccessMsg(`Access Granted as ${selectedUser.name}`);
      setTimeout(() => {
        setSuccessMsg('');
        setPin('');
        onClose();
      }, 700);
    } else {
      setError(`Invalid PIN code. Hint: Abidarman PIN is '1010', Father PIN is '2026'.`);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl p-8 overflow-hidden rounded-3xl glass-panel border border-white/20 shadow-2xl text-white"
        >
          {/* Ambient Background Glows */}
          <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-60 h-60 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 mb-3 shadow-lg shadow-indigo-500/10">
              <Shield className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-indigo-100 to-indigo-300 bg-clip-text text-transparent">
              Access & Authentication
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Select your profile to enter the Abidarman Glassmorphism Web App Portal
            </p>
          </div>

          {/* User Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            {users.map((u) => {
              const isSelected = selectedUser.id === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setSelectedUser(u);
                    setPin('');
                    setError('');
                  }}
                  className={`relative flex flex-col items-center p-4 rounded-2xl text-left transition-all duration-300 border ${
                    isSelected
                      ? 'bg-white/15 border-indigo-400/80 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-400/50'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 text-indigo-400">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  )}
                  <img
                    src={u.avatar}
                    alt={u.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-white/30 shadow-md mb-2"
                  />
                  <span className="font-semibold text-sm text-center line-clamp-1">{u.name}</span>
                  <span className="text-[11px] text-indigo-300 font-medium px-2 py-0.5 mt-1 rounded-full bg-indigo-500/20 border border-indigo-400/30">
                    {u.role === 'admin' ? 'Grade 10 Creator' : u.role === 'father' ? "Father (Digoff)" : 'Guest Visitor'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* User Details & PIN Input */}
          <form onSubmit={handleVerifyAndLogin} className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-white/10 text-xs text-slate-300 space-y-1">
              <div className="flex items-center gap-2 font-medium text-indigo-200">
                <UserCheck className="w-4 h-4 text-indigo-400" />
                <span>Selected Profile: <strong className="text-white">{selectedUser.name}</strong></span>
              </div>
              <p className="text-slate-400 pl-6">{selectedUser.bio}</p>
            </div>

            {selectedUser.role !== 'guest' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-indigo-400" /> Security PIN
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Hint: {selectedUser.role === 'admin' ? '1010' : '2026'}
                  </span>
                </label>
                <input
                  type="password"
                  maxLength={6}
                  placeholder="Enter PIN (e.g. 1010 or 2026)"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl glass-input text-center text-lg tracking-widest font-mono border border-white/20 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 transition-all"
                />
              </div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-xs text-red-300 bg-red-500/20 border border-red-500/30 p-3 rounded-xl"
              >
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 text-xs text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 p-3 rounded-xl font-medium"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>{successMsg}</span>
              </motion.div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 rounded-xl glass-button text-sm font-semibold text-white transition-all flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Authenticate & Access</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
