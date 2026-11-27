import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { verifySuperAdmin } from '../services/profileService';

interface AdminAuthContextValue {
  adminUser: User | null;
  isSuperAdmin: boolean;
  authChecking: boolean;
  signInAdmin: (email: string, password: string) => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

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
        setAdminUser(null);
        setIsSuperAdmin(false);
        setAuthChecking(false);
        return;
      }

      const verified = await verifySuperAdmin(user.id);
      if (!active) return;
      if (!verified) {
        await client.auth.signOut();
        setAdminUser(null);
        setIsSuperAdmin(false);
        setAuthChecking(false);
        return;
      }

      setAdminUser(user);
      setIsSuperAdmin(true);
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

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInAdmin = async (email: string, password: string) => {
    if (!supabase) {
      throw new Error('Supabase is not configured.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      throw new Error(error.message);
    }
    if (!data.user) {
      throw new Error('Authentication failed.');
    }

    const verified = await verifySuperAdmin(data.user.id);
    if (!verified) {
      await supabase.auth.signOut();
      throw new Error('UNAUTHORIZED_ADMIN');
    }
  };

  const signOutAdmin = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setAdminUser(null);
    setIsSuperAdmin(false);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isSuperAdmin,
        authChecking,
        signInAdmin,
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
