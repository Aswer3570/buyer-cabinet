import { isMatched, type OrderItem } from '@/entities/order'
import { formatMoney } from '@/shared/lib'
import { UNMATCHED_TEXTS } from '../config/unmatched-texts'
import { formatEta, keepUnits } from '../lib/format-item-text'
import styles from './OrderItemRow.module.scss'

export function OrderItemRow({ item }: { item: OrderItem }) {
  const unmatched = isMatched(item) ? null : UNMATCHED_TEXTS[item.status]

  return (
    <li className={styles.row} data-status={item.status}>
      <span className={styles.number} aria-hidden="true">
        {item.id}
      </span>
      <dl className={styles.cells}>
        <div className={styles.requested}>
          <dt>Вы просили</dt>
          <dd>{keepUnits(item.clientName)}</dd>
        </div>
        <div className={styles.offered}>
          <dt>{unmatched ? 'Предложение' : 'Мы подобрали'}</dt>
          {isMatched(item) ? (
            <dd>
              <p className={styles.supplierName}>{keepUnits(item.supplierName)}</p>
              <p className={styles.details}>Артикул {item.supplierSku}</p>
              <p className={styles.details}>
                {item.shippingEta
                  ? `Отгрузка: ${formatEta(item.shippingEta)}`
                  : 'Срок отгрузки уточняется'}
              </p>
            </dd>
          ) : (
            <dd>
              <p className={styles.badge}>{unmatched?.badge}</p>
              <p className={styles.details}>{unmatched?.note}</p>
            </dd>
          )}
        </div>
        <div className={styles.figure}>
          <dt>Количество</dt>
          <dd>
            {item.quantity} {item.unit}
          </dd>
        </div>
        <div className={styles.figure}>
          <dt>Цена</dt>
          <dd className={unmatched ? styles.noPrice : undefined}>
            {isMatched(item) ? formatMoney(item.unitPriceKopecks) : unmatched?.price}
          </dd>
        </div>
        <div className={styles.figure}>
          <dt>Сумма</dt>
          <dd className={unmatched ? styles.noPrice : styles.lineTotal}>
            {isMatched(item) ? formatMoney(item.lineTotalKopecks) : unmatched?.total}
          </dd>
        </div>
      </dl>
    </li>
  )
}
