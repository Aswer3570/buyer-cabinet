import { isMatched, type OrderItem } from '@/entities/order'
import { formatMoney } from '@/shared/lib'
import { Pill } from '@/shared/ui'
import { UNMATCHED_TEXTS } from '../config/unmatched-texts'
import { formatEta, keepUnits } from '../lib/format-item-text'
import styles from './OrderItemRow.module.scss'

function getCells(item: OrderItem) {
  if (!isMatched(item)) {
    const { tone, badge, eta, price, total } = UNMATCHED_TEXTS[item.status]
    return { title: 'Предложение', offer: <Pill tone={tone}>{badge}</Pill>, eta, price, total }
  }
  return {
    title: 'Мы подобрали',
    offer: (
      <>
        <p className={styles.supplierName}>{keepUnits(item.supplierName)}</p>
        <p className={styles.sku}>Артикул {item.supplierSku}</p>
      </>
    ),
    eta: item.shippingEta ? formatEta(item.shippingEta) : 'Уточняется',
    price: formatMoney(item.unitPriceKopecks),
    total: formatMoney(item.lineTotalKopecks),
  }
}

export function OrderItemRow({ item }: { item: OrderItem }) {
  const { title, offer, eta, price, total } = getCells(item)

  return (
    <li className={styles.row} data-matched={isMatched(item)}>
      <span className={styles.number} aria-hidden="true">
        {item.id}
      </span>
      <dl className={styles.cells}>
        <div className={styles.wide}>
          <dt>Вы просили</dt>
          <dd>{keepUnits(item.clientName)}</dd>
        </div>
        <div className={styles.wide}>
          <dt>{title}</dt>
          <dd>{offer}</dd>
        </div>
        <div className={styles.eta}>
          <dt>Срок отгрузки</dt>
          <dd>{eta}</dd>
        </div>
        <div className={styles.figure}>
          <dt>Количество</dt>
          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div className={styles.figure}>
          <dt>Цена</dt>
          <dd className={styles.price}>{price}</dd>
        </div>
        <div className={styles.figure}>
          <dt>Сумма</dt>
          <dd className={styles.total}>{total}</dd>
        </div>
      </dl>
    </li>
  )
}
