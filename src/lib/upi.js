import { useCallback, useEffect, useState } from 'react'
import { supabase } from './supabase'
/* UPI settings saved in admin -> Payments. undefined = still loading */
export function useUpi() {
  const [u, setU] = useState(supabase ? undefined : null)
  const load = useCallback(() => supabase && supabase.rpc('payment_options').then(({ data }) => setU(data?.upi ? data : null), () => setU(null)), [])
  useEffect(() => { load() }, [load])
  return u
}
