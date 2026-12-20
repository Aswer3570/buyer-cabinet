import type { ReactNode } from 'react'
import styles from './Card.module.scss'

interface CardProps {
  labelledBy: string
  children: ReactNode
}

export function Card({ labelledBy, children }: CardProps) {
  return (
    <section className={styles.card} aria-labelledby={labelledBy}>
      {children}
    </section>
  )
}
