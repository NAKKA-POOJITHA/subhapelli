import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { verifySuperAdminStatus } from '../services/profileService';

interface AdminAuthContextValue {
  adminUser: User | null;
  isSuperAdmin: boolean;
  authChecking: boolean;
  signInWithCode: (code: string) => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const VERIFIED_ADMIN_UID_KEY = 'shubha_pelli_verified_admin_uid';

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

function getSavedVerifiedUid(): string | null {
  try {
    return localStorage.getItem(VERIFIED_ADMIN_UID_KEY);
  } catch {
    return null;
  }
}

function setSavedVerifiedUid(uid: string | null): void {
  try {
    if (uid) {
      localStorage.setItem(VERIFIED_ADMIN_UID_KEY, uid);
    } else {
      localStorage.removeItem(VERIFIED_ADMIN_UID_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [adminUser, setAdminUser] = useState<User | null>(null);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [authChecking, setAuthChecking] = useState<boolean>(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthChecking(false);
      return;
    }

    const client = supabase;
    let active = true;

    const evaluateSession = async (user: User | null) => {
      if (!active) return;
      if (!user) {
        setSavedVerifiedUid(null);
        setAdminUser(null);
        setIsSuperAdmin(false);
        setAuthChecking(false);
        return;
      }

      // Fast hydration if this exact UID was already verified on this device
      if (getSavedVerifiedUid() === user.id) {
        setAdminUser(user);
        setIsSuperAdmin(true);
        setAuthChecking(false);
      }

      const status = await verifySuperAdminStatus(user.id);
      if (!active) return;

      if (status === 'authorized') {
        setSavedVerifiedUid(user.id);
        setAdminUser(user);
        setIsSuperAdmin(true);
        setAuthChecking(false);
        return;
      }

      if (status === 'unauthorized') {
        // Only clear the session if the server explicitly confirms the user is not an admin.
        // Never sign out on transient network/offline errors so the admin stays logged in always.
        setSavedVerifiedUid(null);
        await client.auth.signOut();
        setAdminUser(null);
        setIsSuperAdmin(false);
        setAuthChecking(false);
        return;
      }

      // Transient network error: preserve previously verified admin state on this device
      if (getSavedVerifiedUid() === user.id) {
        setAdminUser(user);
        setIsSuperAdmin(true);
      }
      setAuthChecking(false);
    };

    void client.auth.getSession().then(({ data }) => {
      void evaluateSession(data.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event, session) => {
      void evaluateSession(session?.user ?? null);
    });

    // Keep session refreshed automatically whenever the user returns to the tab/app
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void client.auth.getSession();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      subscription.unsubscribe();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const signInWithCode = async (code: string) => {
    if (!supabase) {
      throw new Error('Supabase is not configured.');
    }

    const trimmed = code.trim();
    if (!trimmed) {
      throw new Error('INVALID_CODE');
    }

    const { data, error } = await supabase.functions.invoke<{
      session?: { access_token: string; refresh_token: string };
      error?: string;
    }>('admin-login', {
      body: { code: trimmed },
    });

    if (error) {
      let serverError = error.message || '';
      try {
        const ctx = (error as { context?: Response }).context;
        if (ctx && typeof ctx.json === 'function') {
          const payload = (await ctx.json()) as { error?: string };
          if (payload?.error) {
            serverError = payload.error;
          }
        }
      } catch {
        // Keep fallback message if response body is not JSON
      }

      if (serverError === 'INVALID_CODE' || serverError.includes('401')) {
        throw new Error('INVALID_CODE');
      }
      throw new Error(serverError || 'Failed to verify admin code.');
    }

    if (data?.error === 'INVALID_CODE') {
      throw new Error('INVALID_CODE');
    }

    if (!data?.session?.access_token || !data?.session?.refresh_token) {
      throw new Error(data?.error || 'Could not start persistent admin session.');
    }

    const { data: sessionData, error: sessionErr } = await supabase.auth.setSession({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token,
    });

    if (sessionErr || !sessionData.user) {
      throw new Error(sessionErr?.message || 'Failed to save admin session.');
    }

    setSavedVerifiedUid(sessionData.user.id);
    setAdminUser(sessionData.user);
    setIsSuperAdmin(true);
  };

  const signOutAdmin = async () => {
    setSavedVerifiedUid(null);
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAdminUser(null);
    setIsSuperAdmin(false);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isSuperAdmin,
        authChecking,
        signInWithCode,
        signOutAdmin,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return ctx;
}
