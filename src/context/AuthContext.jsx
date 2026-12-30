import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  supabase,
  isSupabaseConfigured,
  getSession,
  getUserRolesAndProfile,
  signIn,
  signOut,
} from '../lib/supabase';

const AuthContext = createContext(null);

const STAFF_ROLES = [
  'super_admin',
  'admin',
  'sales_manager',
  'sales_executive',
  'project_manager',
  'developer',
  'designer',
  'marketing_executive',
  'accountant',
  'support_agent',
  'content_editor',
];

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  const hydrateUser = useCallback(async (nextSession) => {
    setSession(nextSession);
    if (!nextSession?.user) {
      setProfile(null);
      setRoles([]);
      setLoading(false);
      return;
    }
    const { profile: p, roles: r } = await getUserRolesAndProfile(nextSession.user.id);
    setProfile(p);
    setRoles(r);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    getSession().then(({ session: s }) => {
      if (active) hydrateUser(s);
    });

    if (!isSupabaseConfigured || !supabase) return undefined;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      hydrateUser(nextSession);
    });
    return () => {
      active = false;
      subscription?.unsubscribe();
    };
  }, [hydrateUser]);

  const isStaff = roles.some((r) => STAFF_ROLES.includes(r));
  const isAdmin = roles.includes('super_admin') || roles.includes('admin');
  const isSuperAdmin = roles.includes('super_admin');

  const hasRole = useCallback((allowed = []) => {
    if (roles.includes('super_admin')) return true;
    return allowed.some((r) => roles.includes(r));
  }, [roles]);

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user || null,
        profile,
        roles,
        loading,
        isConfigured: isSupabaseConfigured,
        isStaff,
        isAdmin,
        isSuperAdmin,
        hasRole,
        signIn,
        signOut,
        refreshProfile: () => hydrateUser(session),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
