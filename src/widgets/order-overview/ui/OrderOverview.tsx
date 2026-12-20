import {
  PAYMENT_STATUS_NAMES,
  getBuyerAction,
  getOrderTotals,
  getPaymentStatus,
  type Order,
  type OrderItem,
  type PaymentStatus,
} from '@/entities/order'
import { DownloadInvoice } from '@/features/download-invoice'
import { formatMoney, plural } from '@/shared/lib'
import { Pill, type PillTone } from '@/shared/ui'
import styles from './OrderOverview.module.scss'

const PAYMENT_TONES: Record<PaymentStatus, PillTone> = {
  'not-issued': 'neutral',
  unpaid: 'warning',
  paid: 'success',
}

const REST_NAMES: Record<Exclude<OrderItem['status'], 'matched'>, string> = {
  pending: 'Ожидает подбора',
  unavailable: 'Нужен ответ',
  excluded: 'Исключено',
}

const REST_STATUSES = ['pending', 'unavailable', 'excluded'] as const

export function OrderOverview({ order }: { order: Order }) {
  const { matchedKopecks, matchedCount, totalCount, canChange } = getOrderTotals(order)
  const { invoice } = order
  const payment = getPaymentStatus(order)
  const hasPrices = matchedCount > 0
  const countByStatus = (status: OrderItem['status']) =>
    order.items.filter((item) => item.status === status).length
  const unpriced = order.items
    .filter((item) => item.status === 'pending' || item.status === 'unavailable')
    .map((item) => `${item.clientName}, ${item.quantity} ${item.unit}`)
    .join('; ')

  return (
    <section className={styles.overview} aria-label="Сводка по заявке">
      <dl className={styles.cells}>
        <div className={styles.cell}>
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
          <dd className={styles.bar} aria-hidden="true">
            <progress value={matchedCount} max={totalCount - countByStatus('excluded')} />
          </dd>
          {REST_STATUSES.filter((status) => countByStatus(status) > 0).map((status) => (
            <dd key={status} className={styles.note}>
              {REST_NAMES[status]}: {countByStatus(status)}
            </dd>
          ))}
        </div>
        <div className={styles.cell}>
          <dt>Счёт и оплата</dt>
          <dd className={styles.payment}>
            <Pill tone={PAYMENT_TONES[payment]}>{PAYMENT_STATUS_NAMES[payment]}</Pill>
            {invoice && <span className={styles.note}>№ {invoice.number}</span>}
          </dd>
          {invoice && (
            <dd className={styles.download}>
              <DownloadInvoice
                invoice={invoice}
                isMainAction={payment === 'unpaid' && getBuyerAction(order) !== 'answer'}
              />
            </dd>
          )}
        </div>
      </dl>
    </section>
  )
}
