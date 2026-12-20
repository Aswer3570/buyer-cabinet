import { getOrderTotals, type Order } from '@/entities/order'
import { Card } from '@/shared/ui'
import { OrderItemRow } from './OrderItemRow'
import styles from './OrderItems.module.scss'

export function OrderItems({ order }: { order: Order }) {
  const { matchedCount, totalCount } = getOrderTotals(order)

  return (
    <Card labelledBy="items-title">
      <div className={styles.items}>
        <header className={styles.header}>
          <h2 id="items-title" className={styles.title}>
            Товары
          </h2>
          <p className={styles.count}>
            Подобрано {matchedCount} из {totalCount}
          </p>
        </header>
        {/* Подписи есть внутри каждой строки, поэтому шапка нужна только зрению. */}
        <div className={styles.columns} aria-hidden="true">
          <span>Вы просили</span>
          <span>Мы подобрали</span>
          <span>Срок отгрузки</span>
          <span>Кол-во</span>
          <span>Цена</span>
          <span>Сумма</span>
        </div>
        <ol>
          {order.items.map((item) => (
            <OrderItemRow key={item.id} item={item} />
          ))}
        </ol>
        <p className={styles.hint}>
          Названия могут отличаться: сначала ваша формулировка, затем название у поставщика. Ду и DN
          обозначают один и тот же условный диаметр.
        </p>
      </div>
    </Card>
  )
}
