import type { ReactNode } from 'react'
import styles from './Pill.module.scss'

export type PillTone = 'neutral' | 'accent' | 'warning' | 'success'

export function Pill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  return (
    <span className={styles.pill} data-tone={tone}>
      {children}
    </span>
  )
}
