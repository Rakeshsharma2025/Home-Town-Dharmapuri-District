import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Globe,
  MoreVertical,
  Share,
  Smartphone,
  X,
} from 'lucide-react';

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
  canPromptInstall: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isInsecureHttpLan: boolean;
  currentUrl: string;
  onPromptInstall: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

export function InstallModal({
  open,
  onClose,
  canPromptInstall,
  isInstalled,
  isIOS,
  isAndroid,
  isInsecureHttpLan,
  currentUrl,
  onPromptInstall,
}: InstallModalProps) {
  const handleInstallClick = async () => {
    const result = await onPromptInstall();
    if (result === 'accepted') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 18 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-md rounded-3xl p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-modal-title"
          >
            <button
              onClick={onClose}
              aria-label="Close install dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-200/70 dark:bg-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/20"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-center gap-4 mb-5">
              <img
                src="/icons/icon-192.png"
                alt="Discover Dharmapuri App Icon"
                className="h-16 w-16 rounded-2xl shadow-lg"
              />
              <div>
                <h2
                  id="install-modal-title"
                  className="font-display text-xl font-bold text-slate-900 dark:text-white"
                >
                  Install Dharmapuri App
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Works offline • Play Store–ready PWA
                </p>
              </div>
            </div>

            {isInstalled ? (
              <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    Already Installed!
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                    You are running Discover Dharmapuri in standalone app mode.
                  </p>
                </div>
              </div>
            ) : canPromptInstall ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Add Discover Dharmapuri to your home screen for one-tap access, audio guides,
                  offline caching, and full-screen standalone viewing.
                </p>
                <button
                  onClick={handleInstallClick}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-saffron-500 to-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-saffron-500/25 hover:scale-[1.01] transition-transform"
                >
                  <Download className="h-4.5 w-4.5" />
                  <span>Install App Now</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Explicit Explanation for HTTP LAN URLs */}
                {isInsecureHttpLan && (
                  <div className="rounded-2xl bg-amber-500/15 border border-amber-500/35 p-3.5 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed text-slate-700 dark:text-amber-100">
                      <p className="font-bold text-amber-700 dark:text-amber-300 mb-0.5">
                        Why the native Install popup is blocked here
                      </p>
                      <p>
                        You are viewing{' '}
                        <code className="rounded bg-black/15 dark:bg-white/10 px-1 py-0.5">
                          {currentUrl}
                        </code>{' '}
                        over plain <strong>HTTP</strong>. Android Chrome &amp; iOS Safari block
                        Service Workers and one-tap PWA install prompts on insecure LAN URLs.
                        Deploy to <strong>Vercel or Netlify (free HTTPS)</strong> to unlock native
                        install &amp; Play Store packaging!
                      </p>
                    </div>
                  </div>
                )}

                {/* Android Chrome Manual Steps */}
                <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3.5 space-y-2">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <Smartphone className="h-4 w-4" />
                    <span>Android Chrome {isAndroid ? '(Detected)' : ''}</span>
                  </p>
                  <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <li className="flex items-center gap-1.5">
                      <span>1. Tap</span>
                      <MoreVertical className="h-3.5 w-3.5 text-saffron-500 shrink-0" />
                      <span>in the top-right corner of Chrome.</span>
                    </li>
                    <li>
                      2. Choose <strong>Install app</strong> (on HTTPS) or{' '}
                      <strong>Add to Home screen</strong> (shortcut on HTTP).
                    </li>
                    <li>3. Confirm by tapping <strong>Add</strong>.</li>
                  </ol>
                </div>

                {/* iOS Safari Steps */}
                <div className="rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10 p-3.5 space-y-2">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-kaveri-600 dark:text-kaveri-400">
                    <Share className="h-4 w-4" />
                    <span>iPhone / iPad Safari {isIOS ? '(Detected)' : ''}</span>
                  </p>
                  <ol className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <li>
                      1. Tap the <strong>Share</strong> icon at the bottom of Safari.
                    </li>
                    <li>
                      2. Scroll and tap <strong>Add to Home Screen</strong>.
                    </li>
                    <li>
                      3. Tap <strong>Add</strong> in the top-right corner.
                    </li>
                  </ol>
                </div>

                {/* Play Store / HTTPS Tip */}
                <div className="flex items-start gap-2 rounded-xl bg-kaveri-500/15 border border-kaveri-500/35 p-3 text-[11px] leading-relaxed text-slate-800 dark:text-sky-100">
                  <Globe className="h-4 w-4 text-kaveri-500 dark:text-sky-300 shrink-0 mt-0.5" />
                  <span>
                    See <strong>PLAY_STORE_DEPLOYMENT.md</strong> in the project root for 2-minute
                    Vercel/Netlify HTTPS hosting and signed Android <strong>.aab</strong> packaging.
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
