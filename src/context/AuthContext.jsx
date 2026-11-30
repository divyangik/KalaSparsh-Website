import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, BACKEND_ON } from '../lib/supabase.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export const profileComplete = (p) =>
  !!(p && p.full_name?.trim() && /^[6-9]\d{9}$/.test((p.mobile || '').replace(/\D/g, '').slice(-10)) &&
     p.address_line?.trim() && p.city?.trim() && /^\d{6}$/.test((p.pincode || '').trim()));

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [ready, setReady] = useState(!BACKEND_ON);

  const loadProfile = useCallback(async (uid) => {
    if (!uid) { setProfile(null); return null; }
    const { data } = await supabase.from('profiles').select('*').eq('id', uid).maybeSingle();
    setProfile(data || null);
    return data || null;
  }, []);

  useEffect(() => {
    if (!BACKEND_ON) return;
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session);
      await loadProfile(data.session?.user.id);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      // defer: don't call supabase inside the auth callback
      setTimeout(() => loadProfile(s?.user.id), 0);
    });
    return () => sub.subscription.unsubscribe();
  }, [loadProfile]);

  const signIn = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return loadProfile(data.user.id);
  };
  const signUp = async ({ email, password, full_name, mobile }) => {
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name, mobile } } });
    if (error) throw error;
    // if email-confirmation is ON in Supabase there is no session yet
    if (!data.session) return { needsConfirm: true };
    const p = await loadProfile(data.user.id);
    return { profile: p };
  };
  const signOut = async () => { await supabase.auth.signOut(); setProfile(null); };
  const saveProfile = async (fields) => {
    const { data, error } = await supabase.from('profiles').update(fields).eq('id', session.user.id).select().single();
    if (error) throw error;
    setProfile(data);
    return data;
  };

  const value = useMemo(() => ({
    session, user: session?.user || null, profile, ready,
    isAdmin: profile?.role === 'admin', complete: profileComplete(profile),
    signIn, signUp, signOut, saveProfile, reloadProfile: () => loadProfile(session?.user.id),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [session, profile, ready]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
