import { answerUnavailable, type Order, type UnavailableAnswer } from '@/entities/order'
import {
  DemoSwitcher,
  buildDemoOrder,
  getDemoState,
  useDemoState,
} from '@/features/switch-demo-state'
import { OrderItems } from '@/widgets/order-items'
import { OrderStatus } from '@/widgets/order-status'
import { OrderSummary } from '@/widgets/order-summary'
import { PayerDetails } from '@/widgets/payer-details'
import styles from './OrderPage.module.scss'

export function OrderPage({ order: sourceOrder }: { order: Order }) {
  const { state, changeState } = useDemoState()
  const order = buildDemoOrder(sourceOrder, state)

  // Сервера нет, поэтому ответ покупателя переводит демо в соответствующее состояние.
  const handleAnswer = (itemId: number, answer: UnavailableAnswer) => {
    changeState(getDemoState(answerUnavailable(order, itemId, answer)))
  }

  return (
    <>
      <div className={styles.demo}>
        <div className={styles.demoContent}>
          <DemoSwitcher state={state} onChange={changeState} />
        </div>
      </div>
      <div className={styles.page}>
        <header className={styles.header}>
          <p className={styles.caption}>Кабинет покупателя</p>
          <h1 className={styles.title}>Заявка №{order.number}</h1>
          <p className={styles.caption}>{order.payer.name}</p>
        </header>
        <main className={styles.content}>
          <div className={styles.status}>
            <OrderStatus order={order} onAnswer={handleAnswer} />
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
    </>
  )
}
