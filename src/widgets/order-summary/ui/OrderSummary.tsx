import {
  PAYMENT_STATUS_NAMES,
  getOrderTotals,
  getPaymentStatus,
  type Order,
} from '@/entities/order'
import { DownloadInvoice } from '@/features/download-invoice'
import { formatMoney, plural } from '@/shared/lib'
import { Card } from '@/shared/ui'
import styles from './OrderSummary.module.scss'

export function OrderSummary({ order }: { order: Order }) {
  const { invoice } = order
  const { matchedKopecks, matchedCount, totalCount, canChange } = getOrderTotals(order)
  const unpriced = order.items.filter(
    (item) => item.status === 'pending' || item.status === 'unavailable',
  )
  const payment = getPaymentStatus(order)

  return (
    <Card labelledBy="summary-title">
      <div className={styles.summary}>
        <div>
          <h2 id="summary-title" className={styles.title}>
            {matchedCount > 0
              ? `Итого за ${matchedCount} из ${totalCount} ${plural(totalCount, 'позиции', 'позиций', 'позиций')}`
              : 'Сумма заявки'}
          </h2>
          <p className={matchedCount > 0 ? styles.total : styles.noTotal}>
            {matchedCount > 0 ? formatMoney(matchedKopecks) : 'Появится после подбора'}
          </p>
          {matchedCount > 0 && !canChange && <p className={styles.hint}>Сумма окончательная</p>}
        </div>

        {matchedCount > 0 && canChange && (
          <div className={styles.note}>
            <p className={styles.noteTitle}>Сумма ещё может измениться</p>
            <p>В неё пока не входит:</p>
            <ul>
              {unpriced.map((item) => (
                <li key={item.id}>
                  {item.clientName}, {item.quantity} {item.unit}
                </li>
              ))}
            </ul>
          </div>
        )}

        <dl className={styles.facts}>
          {invoice && (
            <div className={styles.fact}>
              <dt>Счёт</dt>
              <dd>{invoice.number}</dd>
            </div>
          )}
          <div className={styles.fact}>
            <dt>Оплата</dt>
            <dd className={styles.payment} data-payment={payment}>
              {PAYMENT_STATUS_NAMES[payment]}
            </dd>
          </div>
        </dl>

        {invoice && (
          <div className={styles.invoice}>
            <DownloadInvoice invoice={invoice} isPaid={payment === 'paid'} />
            <p className={styles.hint}>
              В счёте {matchedCount}{' '}
              {plural(
                matchedCount,
                'подобранная позиция',
                'подобранные позиции',
                'подобранных позиций',
              )}
              . {invoice.note}
            </p>
          </div>
        )}
      </div>
    </Card>
  )
}
