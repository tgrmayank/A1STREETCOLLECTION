import { useEffect } from 'react'
import { useSite } from './content'

/** page title helper */
export function usePageTitle(prefix, mode) {
  const { c } = useSite()
  const seo = c('seo', {})
  useEffect(() => {
    document.title = !prefix ? seo.title : prefix + (mode === 'short' ? seo.suffix : ' | ' + seo.title)
  }, [prefix, mode, seo.title, seo.suffix])
}
