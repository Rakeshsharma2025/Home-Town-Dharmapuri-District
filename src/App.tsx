import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthModal } from './components/AuthModal';
import { GuideSection } from './components/GuideSection';
import { HeroSection } from './components/HeroSection';
import { InstallModal } from './components/InstallModal';
import { MapSection } from './components/MapSection';
import { Navbar } from './components/Navbar';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { PlacesSection } from './components/PlacesSection';
import { ProfileSection } from './components/ProfileSection';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useAudioGuide } from './hooks/useAudioGuide';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { useTheme } from './hooks/useTheme';
import { NavTab, Place } from './types';

function getInitialTab(): NavTab {
  if (typeof window === 'undefined') return 'explore';
  const param = new URLSearchParams(window.location.search).get('tab');
  if (param === 'guide' || param === 'map' || param === 'saved' || param === 'profile') {
    return param;
  }
  return 'explore';
}

function AppShell() {
  const [activeTab, setActiveTab] = useState<NavTab>(getInitialTab);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [installOpen, setInstallOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'login' | 'signup'>('login');

  const { tripData } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const {
    canPromptInstall,
    isInstalled,
    isIOS,
    isAndroid,
    isInsecureHttpLan,
    currentUrl,
    promptInstall,
  } = useInstallPrompt();
  const { supported: audioSupported, isSpeaking, toggleSpeak, stop } = useAudioGuide();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Stop speech when closing detail modal if desired? Keep playing seamlessly so tourists can browse!
  const handleToggleAudio = (place: Place) => {
    toggleSpeak(place.id, place.audioScript);
  };

  const openAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthInitialMode(mode);
    setAuthModalOpen(true);
  };

  const handleLogoutComplete = () => {
    stop();
    setSelectedPlace(null);
    setActiveTab('explore');
    setAuthInitialMode('login');
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenInstall={() => setInstallOpen(true)}
        onOpenAuth={() => openAuth('login')}
        isInstalled={isInstalled}
        savedCount={tripData.favorites.length}
        itineraryCount={tripData.itinerary.length}
      />

      <main className="flex-1 pb-24 lg:pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
          >
            {activeTab === 'explore' && (
              <>
                <HeroSection
                  isDark={isDark}
                  onExplorePlaces={() => {
                    const el = document.getElementById('places');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  onOpenGuide={() => setActiveTab('guide')}
                  onOpenInstall={() => setInstallOpen(true)}
                  onOpenMap={() => setActiveTab('map')}
                  isInstalled={isInstalled}
                />
                <PlacesSection
                  onSelectPlace={setSelectedPlace}
                  audioSupported={audioSupported}
                  isSpeaking={isSpeaking}
                  onToggleAudio={handleToggleAudio}
                />
                <MapSection onSelectPlace={setSelectedPlace} />
              </>
            )}

            {activeTab === 'guide' && (
              <GuideSection
                onSelectPlace={setSelectedPlace}
                onOpenAuth={() => openAuth('login')}
                audioSupported={audioSupported}
                isSpeaking={isSpeaking}
                onToggleAudio={handleToggleAudio}
              />
            )}

            {activeTab === 'map' && (
              <MapSection compactHeader onSelectPlace={setSelectedPlace} />
            )}

            {activeTab === 'saved' && (
              <PlacesSection
                compactHeader
                onlySavedMode
                onSelectPlace={setSelectedPlace}
                audioSupported={audioSupported}
                isSpeaking={isSpeaking}
                onToggleAudio={handleToggleAudio}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileSection
                onSelectPlace={setSelectedPlace}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onOpenInstall={() => setInstallOpen(true)}
                onOpenAuth={openAuth}
                onLogoutComplete={handleLogoutComplete}
                isInstalled={isInstalled}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="hidden lg:block border-t border-slate-200/70 dark:border-white/10 py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} Discover Dharmapuri • 3D Tourist Guide &amp; Heritage
            Explorer
          </p>
          <p className="font-tamil text-saffron-600 dark:text-saffron-400">
            தர்மபுரி, தமிழ்நாடு — 636 701
          </p>
        </div>
      </footer>

      <PlaceDetailModal
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
        audioSupported={audioSupported}
        isSpeaking={selectedPlace ? isSpeaking(selectedPlace.id) : false}
        onToggleAudio={handleToggleAudio}
      />

      <InstallModal
        open={installOpen}
        onClose={() => setInstallOpen(false)}
        canPromptInstall={canPromptInstall}
        isInstalled={isInstalled}
        isIOS={isIOS}
        isAndroid={isAndroid}
        isInsecureHttpLan={isInsecureHttpLan}
        currentUrl={currentUrl}
        onPromptInstall={promptInstall}
      />

      <AuthModal
        open={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authInitialMode}
      />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
