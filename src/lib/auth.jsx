import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import { supabase } from './supabase'
import { rowToOrder } from './format'


const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [profile, setProfile] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(!!supabase)

  const loadProfile = useCallback(async (uid) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', uid).maybeSingle()
    setProfile(data || null)
  }, [])
  const loadOrders = useCallback(async function loadOrders(uid) {
    const { data } = await supabase.from('orders').select('*, order_items(*), order_events(*), return_requests(*, return_events(*))').eq('user_id', uid).order('created_at', { ascending: false })
    setOrders((data || []).map(rowToOrder))
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(async ({ data }) => {
      setSession(data.session)
      if (data.session) await Promise.all([loadProfile(data.session.user.id), loadOrders(data.session.user.id)])
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s)
      if (s) setTimeout(() => { loadProfile(s.user.id); loadOrders(s.user.id) }, 0)
      else { setProfile(null); setOrders([]) }
    })
    return () => sub.subscription.unsubscribe()
  }, [loadProfile, loadOrders])

  const value = useMemo(() => {
    const p = profile ? { email: profile.email || session?.user?.email || '', name: profile.name || '', phone: profile.phone || '' } : session ? { email: session.user.email, name: '', phone: '' } : null
    return {
      session, profile: p, orders, loading,
      signedIn: !!session, // Google login done
      complete: !!(session && p && p.name && p.phone), // login + name + phone
      signInGoogle: () => supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + '/account' } }),
      signInEmail: (email, password) => supabase.auth.signInWithPassword({ email, password }),
      signUpEmail: (email, password) => supabase.auth.signUp({ email, password }),
      signOut: async () => { await supabase.auth.signOut(); setProfile(null); setOrders([]) },
      saveProfile: async ({ name, phone, consent }) => {
        // saved by a safe server function: the browser cannot touch other profile columns
        const { error } = await supabase.rpc('save_profile', { p_name: name, p_phone: phone, p_consent: !!consent })
        if (error) throw error
        await loadProfile(session.user.id)
      },
      deleteAccount: async () => { const { error } = await supabase.rpc('delete_my_account'); if (error) throw error; await supabase.auth.signOut(); setProfile(null); setOrders([]) },
      refreshOrders: () => session && loadOrders(session.user.id),
    }
  }, [session, profile, orders, loading, loadProfile, loadOrders])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
