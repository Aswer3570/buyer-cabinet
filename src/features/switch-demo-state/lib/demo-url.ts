import { DEMO_STATES, type DemoState } from './demo-order'

const PARAM = 'state'
const DEFAULT_STATE: DemoState = 'matching'

export function parseDemoState(search: string): DemoState {
  const value = new URLSearchParams(search).get(PARAM)
  return DEMO_STATES.find((state) => state === value) ?? DEFAULT_STATE
}

export function getDemoUrl(href: string, state: DemoState): string {
  const url = new URL(href)
  url.searchParams.set(PARAM, state)
  return url.href
}
