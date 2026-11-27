import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEMO_PROFILES } from '../data/demoProfiles';
import { isSupabaseConfigured } from '../lib/supabase';
import { fetchProfiles, subscribeToProfiles } from '../services/profileService';
import { Profile } from '../types/profile';

interface ProfilesContextValue {
  profiles: Profile[];
  realProfiles: Profile[];
  isDemoMode: boolean;
  loading: boolean;
  error: string | null;
  refreshProfiles: () => Promise<void>;
}

const ProfilesContext = createContext<ProfilesContextValue | undefined>(undefined);

const demoEnabled = import.meta.env.VITE_ENABLE_DEMO_DATA !== 'false';

export const ProfilesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [realProfiles, setRealProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const refreshProfiles = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    try {
      const data = await fetchProfiles();
      setRealProfiles(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to refresh profiles');
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToProfiles(
      (data) => {
        setRealProfiles(data);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const isDemoMode = useMemo(() => {
    if (!demoEnabled) return false;
    return !isSupabaseConfigured || (!loading && realProfiles.length === 0);
  }, [loading, realProfiles.length]);

  const profiles = useMemo(() => {
    if (realProfiles.length > 0) {
      return realProfiles;
    }
    if (isDemoMode) {
      return [...DEMO_PROFILES].sort((a, b) => b.createdAt - a.createdAt);
    }
    return [];
  }, [realProfiles, isDemoMode]);

  return (
    <ProfilesContext.Provider
      value={{
        profiles,
        realProfiles,
        isDemoMode,
        loading,
        error,
        refreshProfiles,
      }}
    >
      {children}
    </ProfilesContext.Provider>
  );
};

export function useProfiles(): ProfilesContextValue {
  const ctx = useContext(ProfilesContext);
  if (!ctx) {
    throw new Error('useProfiles must be used within a ProfilesProvider');
  }
  return ctx;
}
