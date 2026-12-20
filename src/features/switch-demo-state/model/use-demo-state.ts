import { useEffect, useState } from 'react'
import type { DemoState } from '../lib/demo-order'
import { getDemoUrl, parseDemoState } from '../lib/demo-url'

export function useDemoState() {
  const [state, setState] = useState(() => parseDemoState(window.location.search))

  useEffect(() => {
    const syncWithUrl = () => setState(parseDemoState(window.location.search))
    window.addEventListener('popstate', syncWithUrl)
    return () => window.removeEventListener('popstate', syncWithUrl)
  }, [])

  const changeState = (next: DemoState) => {
    window.history.pushState(null, '', getDemoUrl(window.location.href, next))
    setState(next)
  }

  return { state, changeState }
}
