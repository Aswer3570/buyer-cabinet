import type { ReactNode } from 'react'
import type { Order } from '@/entities/order'
import { Icon } from '@/shared/ui'
import styles from './CabinetSidebar.module.scss'

interface CabinetSidebarProps {
  payer: Order['payer']
  children: ReactNode
}

export function CabinetSidebar({ payer, children }: CabinetSidebarProps) {
  return (
    <div className={styles.sidebar}>
      <p className={styles.brand}>
        <span className={styles.logo}>
          <Icon name="box" />
        </span>
        Кабинет покупателя
      </p>
      <div className={styles.company}>
        <p className={styles.name}>{payer.name}</p>
        <p className={styles.inn}>ИНН {payer.inn}</p>
      </div>
      {children}
    </div>
  )
}
