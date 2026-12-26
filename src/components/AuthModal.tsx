import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Compass,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  open: boolean;
  onClose?: () => void;
  initialMode?: 'login' | 'signup';
  allowClose?: boolean;
  subtitle?: string;
}

export function AuthModal({
  open,
  onClose,
  initialMode = 'login',
  allowClose = true,
  subtitle = 'Save favorites, build your day-trip itinerary & keep personal travel notes.',
}: AuthModalProps) {
  const { login, signup, continueAsGuest } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const resetAndSwitch = (nextMode: 'login' | 'signup') => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result =
      mode === 'login' ? login(email, password) : signup(name, email, password);
    if (!result.ok) {
      setError(result.error || 'Something went wrong.');
      return;
    }
    setPassword('');
    onClose?.();
  };

  const handleGuest = () => {
    continueAsGuest();
    onClose?.();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => allowClose && onClose?.()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-lg p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20, rotateX: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-md rounded-3xl p-6 sm:p-7 overflow-hidden shadow-2xl border border-white/15"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
          >
            {/* Ambient decorative glows */}
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-saffron-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-kaveri-500/20 blur-3xl" />

            {allowClose && onClose && (
              <button
                onClick={onClose}
                aria-label="Close sign in dialog"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/20"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            )}

            <div className="relative z-10">
              {/* Brand Header */}
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src="/icons/icon-192.png"
                  alt="Discover Dharmapuri"
                  className="h-12 w-12 rounded-2xl shadow-lg"
                />
                <div>
                  <h2
                    id="auth-modal-title"
                    className="font-display text-2xl font-bold text-slate-900 dark:text-white leading-tight"
                  >
                    {mode === 'login' ? 'Welcome Back' : 'Join the Journey'}
                  </h2>
                  <p className="font-tamil text-xs text-saffron-600 dark:text-saffron-300">
                    வணக்கம் • Discover Dharmapuri
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5 leading-relaxed">
                {subtitle}
              </p>

              {/* Mode Switcher */}
              <div className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-200/70 dark:bg-white/5 p-1 mb-5">
                <button
                  type="button"
                  onClick={() => resetAndSwitch('login')}
                  className={`rounded-xl py-2 text-xs sm:text-sm font-bold transition-all ${
                    mode === 'login'
                      ? 'bg-white dark:bg-twilight-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Log In
                </button>
                <button
                  type="button"
                  onClick={() => resetAndSwitch('signup')}
                  className={`rounded-xl py-2 text-xs sm:text-sm font-bold transition-all ${
                    mode === 'signup'
                      ? 'bg-white dark:bg-twilight-700 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Error Banner */}
              {error && (
                <div className="mb-4 flex items-start gap-2 rounded-xl bg-rose-500/15 border border-rose-500/30 p-3 text-xs font-medium text-rose-700 dark:text-rose-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-500" />
                  <span>{error}</span>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {mode === 'signup' && (
                  <label className="block">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Full Name
                    </span>
                    <div className="relative mt-1">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Karthik Sundaram"
                        autoComplete="name"
                        className="w-full rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/80 dark:bg-white/5 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20"
                      />
                    </div>
                  </label>
                )}

                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Email Address
                  </span>
                  <div className="relative mt-1">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="traveler@example.com"
                      autoComplete="email"
                      className="w-full rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/80 dark:bg-white/5 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Password
                  </span>
                  <div className="relative mt-1">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter password'}
                      autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                      className="w-full rounded-xl border border-slate-300/80 dark:border-white/10 bg-white/80 dark:bg-white/5 pl-10 pr-11 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-saffron-500 focus:outline-none focus:ring-2 focus:ring-saffron-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((s) => !s)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-saffron-500 via-amber-400 to-saffron-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-glow transition-transform hover:scale-[1.01] active:scale-[0.98]"
                >
                  {mode === 'login' ? (
                    <>
                      <Compass className="h-4.5 w-4.5" />
                      <span>Log In &amp; Explore</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4.5 w-4.5" />
                      <span>Create Free Account</span>
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-300/70 dark:bg-white/10" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  or
                </span>
                <div className="h-px flex-1 bg-slate-300/70 dark:bg-white/10" />
              </div>

              {/* Guest Continue */}
              <button
                type="button"
                onClick={handleGuest}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-kaveri-500/35 bg-kaveri-500/10 px-5 py-3 text-sm font-bold text-kaveri-700 dark:text-kaveri-300 transition-colors hover:bg-kaveri-500/20"
              >
                <Compass className="h-4 w-4" />
                <span>Continue as Guest</span>
              </button>

              <p className="mt-4 text-center text-[11px] text-slate-500 dark:text-slate-400">
                Demo auth stored locally on this device — cleanly architected for Firebase Auth drop-in.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
