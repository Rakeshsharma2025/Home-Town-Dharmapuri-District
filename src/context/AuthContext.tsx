import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { UserProfile, UserTripData } from '../types';

/**
 * AuthContext — Clean mock authentication backed by localStorage.
 *
 * Firebase Auth Swap Guide:
 * 1. Replace `USERS_KEY` / `SESSION_KEY` logic with `firebase/auth`
 *    (`signInWithEmailAndPassword`, `createUserWithEmailAndPassword`, `signOut`, `onAuthStateChanged`).
 * 2. Replace `readUserData` / `writeUserData` with Firestore document calls (`users/{uid}/tripData`).
 * 3. Keep the exported `AuthContextValue` shape identical so no UI components need rewriting.
 */

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const USERS_KEY = 'discover-dharmapuri-users-v1';
const SESSION_KEY = 'discover-dharmapuri-session-v1';
const DATA_PREFIX = 'discover-dharmapuri-userdata-v1:';
const LEGACY_FAVORITES_KEY = 'discover-dharmapuri-favorites';

const EMPTY_TRIP_DATA: UserTripData = {
  favorites: [],
  visited: [],
  notes: {},
  generalNote: '',
  itinerary: [],
};

// Lightweight non-cryptographic mock hash for local demo accounts only.
function mockHash(input: string): string {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 33) ^ input.charCodeAt(i);
  }
  return `mock_${(hash >>> 0).toString(16)}`;
}

function readAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function writeAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore quota errors
  }
}

function readUserData(userId: string): UserTripData {
  try {
    const raw = localStorage.getItem(`${DATA_PREFIX}${userId}`);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserTripData>;
      return {
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        visited: Array.isArray(parsed.visited) ? parsed.visited : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        generalNote: typeof parsed.generalNote === 'string' ? parsed.generalNote : '',
        itinerary: Array.isArray(parsed.itinerary) ? parsed.itinerary : [],
      };
    }
    // Migrate legacy favorites into guest on first load
    if (userId === 'guest') {
      const legacy = localStorage.getItem(LEGACY_FAVORITES_KEY);
      if (legacy) {
        const favs = JSON.parse(legacy) as string[];
        if (Array.isArray(favs)) {
          return { ...EMPTY_TRIP_DATA, favorites: favs };
        }
      }
    }
  } catch {
    // Ignore parse errors
  }
  return { ...EMPTY_TRIP_DATA };
}

function writeUserData(userId: string, data: UserTripData) {
  try {
    localStorage.setItem(`${DATA_PREFIX}${userId}`, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isAuthenticated: boolean;
  tripData: UserTripData;
  login: (email: string, password: string) => AuthResult;
  signup: (name: string, email: string, password: string) => AuthResult;
  continueAsGuest: () => void;
  logout: () => void;
  toggleFavorite: (placeId: string) => void;
  isFavorite: (placeId: string) => boolean;
  toggleVisited: (placeId: string) => void;
  isVisited: (placeId: string) => boolean;
  setPlaceNote: (placeId: string, note: string) => void;
  setGeneralNote: (note: string) => void;
  addToItinerary: (placeId: string) => void;
  removeFromItinerary: (placeId: string) => void;
  moveItineraryItem: (placeId: string, direction: 'up' | 'down') => void;
  loadPresetItinerary: (placeIds: string[]) => void;
  clearItinerary: () => void;
  isInItinerary: (placeId: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  const [tripData, setTripData] = useState<UserTripData>(() => {
    if (!user) return readUserData('guest');
    return readUserData(user.id);
  });

  // Sync user session
  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [user]);

  // Persist user trip data whenever it changes for the active user
  useEffect(() => {
    const key = user ? user.id : 'guest';
    writeUserData(key, tripData);
  }, [user, tripData]);

  const login = useCallback((email: string, password: string): AuthResult => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const accounts = readAccounts();
    const match = accounts.find((a) => a.email === normalizedEmail);
    if (!match) {
      return { ok: false, error: 'No account found for this email. Please sign up first.' };
    }
    if (match.passwordHash !== mockHash(password)) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    const profile: UserProfile = {
      id: match.id,
      name: match.name,
      email: match.email,
      isGuest: false,
      createdAt: match.createdAt,
    };
    setUser(profile);
    setTripData(readUserData(profile.id));
    return { ok: true };
  }, []);

  const signup = useCallback((name: string, email: string, password: string): AuthResult => {
    const cleanName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) {
      return { ok: false, error: 'Please enter your full name (at least 2 characters).' };
    }
    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    const accounts = readAccounts();
    if (accounts.some((a) => a.email === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Try logging in.' };
    }
    const id = `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const createdAt = new Date().toISOString();
    const account: StoredAccount = {
      id,
      name: cleanName,
      email: normalizedEmail,
      passwordHash: mockHash(password),
      createdAt,
    };
    writeAccounts([...accounts, account]);
    const profile: UserProfile = {
      id,
      name: cleanName,
      email: normalizedEmail,
      isGuest: false,
      createdAt,
    };
    // Carry over any current guest trip items cleanly into the new user's profile
    const existingGuest = readUserData('guest');
    setUser(profile);
    setTripData({
      favorites: [...existingGuest.favorites],
      visited: [...existingGuest.visited],
      notes: { ...existingGuest.notes },
      generalNote: existingGuest.generalNote,
      itinerary: [...existingGuest.itinerary],
    });
    return { ok: true };
  }, []);

  const continueAsGuest = useCallback(() => {
    const guestProfile: UserProfile = {
      id: 'guest',
      name: 'Guest Explorer',
      email: 'guest@dharmapuri.local',
      isGuest: true,
      createdAt: new Date().toISOString(),
    };
    setUser(guestProfile);
    setTripData(readUserData('guest'));
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setTripData({ ...EMPTY_TRIP_DATA });
  }, []);

  const toggleFavorite = useCallback((placeId: string) => {
    setTripData((prev) => ({
      ...prev,
      favorites: prev.favorites.includes(placeId)
        ? prev.favorites.filter((id) => id !== placeId)
        : [...prev.favorites, placeId],
    }));
  }, []);

  const isFavorite = useCallback(
    (placeId: string) => tripData.favorites.includes(placeId),
    [tripData.favorites],
  );

  const toggleVisited = useCallback((placeId: string) => {
    setTripData((prev) => ({
      ...prev,
      visited: prev.visited.includes(placeId)
        ? prev.visited.filter((id) => id !== placeId)
        : [...prev.visited, placeId],
    }));
  }, []);

  const isVisited = useCallback(
    (placeId: string) => tripData.visited.includes(placeId),
    [tripData.visited],
  );

  const setPlaceNote = useCallback((placeId: string, note: string) => {
    setTripData((prev) => ({
      ...prev,
      notes: { ...prev.notes, [placeId]: note },
    }));
  }, []);

  const setGeneralNote = useCallback((note: string) => {
    setTripData((prev) => ({ ...prev, generalNote: note }));
  }, []);

  const addToItinerary = useCallback((placeId: string) => {
    setTripData((prev) =>
      prev.itinerary.includes(placeId)
        ? prev
        : { ...prev, itinerary: [...prev.itinerary, placeId] },
    );
  }, []);

  const removeFromItinerary = useCallback((placeId: string) => {
    setTripData((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((id) => id !== placeId),
    }));
  }, []);

  const moveItineraryItem = useCallback((placeId: string, direction: 'up' | 'down') => {
    setTripData((prev) => {
      const idx = prev.itinerary.indexOf(placeId);
      if (idx === -1) return prev;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.itinerary.length) return prev;
      const next = [...prev.itinerary];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return { ...prev, itinerary: next };
    });
  }, []);

  const loadPresetItinerary = useCallback((placeIds: string[]) => {
    setTripData((prev) => ({ ...prev, itinerary: [...placeIds] }));
  }, []);

  const clearItinerary = useCallback(() => {
    setTripData((prev) => ({ ...prev, itinerary: [] }));
  }, []);

  const isInItinerary = useCallback(
    (placeId: string) => tripData.itinerary.includes(placeId),
    [tripData.itinerary],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      tripData,
      login,
      signup,
      continueAsGuest,
      logout,
      toggleFavorite,
      isFavorite,
      toggleVisited,
      isVisited,
      setPlaceNote,
      setGeneralNote,
      addToItinerary,
      removeFromItinerary,
      moveItineraryItem,
      loadPresetItinerary,
      clearItinerary,
      isInItinerary,
    }),
    [
      user,
      tripData,
      login,
      signup,
      continueAsGuest,
      logout,
      toggleFavorite,
      isFavorite,
      toggleVisited,
      isVisited,
      setPlaceNote,
      setGeneralNote,
      addToItinerary,
      removeFromItinerary,
      moveItineraryItem,
      loadPresetItinerary,
      clearItinerary,
      isInItinerary,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
