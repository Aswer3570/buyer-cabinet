import type { Order } from '@/entities/order'
import { OrderItems } from '@/widgets/order-items'
import { OrderStatus } from '@/widgets/order-status'
import { OrderSummary } from '@/widgets/order-summary'
import { PayerDetails } from '@/widgets/payer-details'
import styles from './OrderPage.module.scss'

export function OrderPage({ order }: { order: Order }) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.caption}>Кабинет покупателя</p>
        <h1 className={styles.title}>Заявка №{order.number}</h1>
        <p className={styles.caption}>{order.payer.name}</p>
      </header>
      <main className={styles.content}>
        <div className={styles.status}>
          <OrderStatus order={order} />
        </div>
        <div className={styles.summary}>
          <OrderSummary order={order} />
        </div>
        <div className={styles.items}>
          <OrderItems order={order} />
        </div>
        <div className={styles.payer}>
          <PayerDetails payer={order.payer} />
        </div>
      </main>
    </div>
  )
}
