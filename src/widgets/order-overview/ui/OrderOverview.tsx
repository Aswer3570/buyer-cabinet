import {
  PAYMENT_STATUS_NAMES,
  getOrderTotals,
  getPaymentStatus,
  type Order,
  type PaymentStatus,
} from '@/entities/order'
import { formatMoney, plural } from '@/shared/lib'
import { Pill, type PillTone } from '@/shared/ui'
import styles from './OrderOverview.module.scss'

const PAYMENT_TONES: Record<PaymentStatus, PillTone> = {
  'not-issued': 'neutral',
  unpaid: 'warning',
  paid: 'success',
}

export function OrderOverview({ order }: { order: Order }) {
  const { matchedKopecks, matchedCount, totalCount, canChange } = getOrderTotals(order)
  const payment = getPaymentStatus(order)
  const excludedCount = order.items.filter((item) => item.status === 'excluded').length
  const hasPrices = matchedCount > 0
  const unpriced = order.items
    .filter((item) => item.status === 'pending' || item.status === 'unavailable')
    .map((item) => `${item.clientName}, ${item.quantity} ${item.unit}`)
    .join('; ')

  return (
    <section className={styles.overview} aria-label="Сводка по заявке">
      <dl className={styles.cells}>
        <div className={styles.sum}>
          <dt>
            {hasPrices
              ? `Итого за ${matchedCount} из ${totalCount} ${plural(totalCount, 'позиции', 'позиций', 'позиций')}`
              : 'Сумма заявки'}
          </dt>
          <dd className={hasPrices ? styles.total : styles.value}>
            {hasPrices ? formatMoney(matchedKopecks) : 'Появится после подбора'}
          </dd>
          {hasPrices && (
            <dd className={styles.note}>
              {canChange ? (
                <>
                  <strong>Сумма ещё может измениться.</strong> Не входит: {unpriced}
                </>
              ) : (
                'Сумма окончательная'
              )}
            </dd>
          )}
        </div>
        <div className={styles.cell}>
          <dt>Подобрано</dt>
          <dd className={styles.value}>
            {matchedCount} <span className={styles.muted}>из {totalCount}</span>
          </dd>
          {canChange ? (
            <dd className={styles.bar} aria-hidden="true">
              <progress value={matchedCount} max={totalCount} />
            </dd>
          ) : (
            excludedCount > 0 && <dd className={styles.note}>Исключено: {excludedCount}</dd>
          )}
        </div>
        <div className={styles.cell}>
          <dt>Оплата</dt>
          <dd className={styles.payment}>
            <Pill tone={PAYMENT_TONES[payment]}>{PAYMENT_STATUS_NAMES[payment]}</Pill>
          </dd>
          {order.invoice && <dd className={styles.note}>Счёт {order.invoice.number}</dd>}
        </div>
      </dl>
    </section>
  )
}
