import {
  answerUnavailable,
  getOrderTotals,
  type Order,
  type UnavailableAnswer,
} from '@/entities/order'
import {
  DemoSwitcher,
  buildDemoOrder,
  getDemoState,
  useDemoState,
} from '@/features/switch-demo-state'
import { plural } from '@/shared/lib'
import { CabinetSidebar } from '@/widgets/cabinet-sidebar'
import { NextStep } from '@/widgets/next-step'
import { OrderItems } from '@/widgets/order-items'
import { OrderOverview } from '@/widgets/order-overview'
import { OrderStatus } from '@/widgets/order-status'
import { PayerDetails } from '@/widgets/payer-details'
import styles from './OrderPage.module.scss'

export function OrderPage({ order: sourceOrder }: { order: Order }) {
  const { state, changeState } = useDemoState()
  const order = buildDemoOrder(sourceOrder, state)
  const { totalCount } = getOrderTotals(order)

  // Сервера нет, поэтому ответ покупателя переводит демо в соответствующее состояние.
  const handleAnswer = (itemId: number, answer: UnavailableAnswer) => {
    changeState(getDemoState(answerUnavailable(order, itemId, answer)))
  }

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <CabinetSidebar payer={order.payer}>
          <DemoSwitcher state={state} onChange={changeState} />
        </CabinetSidebar>
      </aside>
      <main className={styles.panel}>
        <header className={styles.header}>
          <h1 className={styles.title}>Заявка №{order.number}</h1>
          <p className={styles.caption}>
            {totalCount} {plural(totalCount, 'позиция', 'позиции', 'позиций')}
          </p>
        </header>
        <OrderOverview order={order} />
        <div className={styles.columns}>
          <OrderStatus order={order} />
          <NextStep order={order} onAnswer={handleAnswer} />
        </div>
        <OrderItems order={order} />
        <PayerDetails payer={order.payer} />
      </main>
    </div>
  )
}
