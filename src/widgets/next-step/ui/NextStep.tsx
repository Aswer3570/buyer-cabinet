import { useRef } from 'react'
import {
  describeStatus,
  getBuyerAction,
  getOrderTotals,
  type BuyerAction,
  type Order,
  type UnavailableAnswer,
} from '@/entities/order'
import { DownloadInvoice } from '@/features/download-invoice'
import { ResolveItem } from '@/features/resolve-item'
import { formatMoney, plural } from '@/shared/lib'
import styles from './NextStep.module.scss'

const TITLES: Record<BuyerAction, string> = {
  none: 'Счёт',
  answer: 'Нужно ваше решение',
  pay: 'Счёт к оплате',
}

interface NextStepProps {
  order: Order
  onAnswer: (itemId: number, answer: UnavailableAnswer) => void
}

export function NextStep({ order, onAnswer }: NextStepProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { invoice } = order
  const action = getBuyerAction(order)
  const { action: actionText } = describeStatus(order)
  const { matchedKopecks, matchedCount } = getOrderTotals(order)

  // Кнопки ответа исчезают, поэтому фокус переводим на заголовок блока.
  const handleAnswer = (itemId: number, answer: UnavailableAnswer) => {
    onAnswer(itemId, answer)
    titleRef.current?.focus()
  }

  if (!invoice && !actionText) return null

  return (
    <section className={styles.panel} aria-labelledby="next-step-title">
      <header className={styles.header}>
        <h2 ref={titleRef} id="next-step-title" tabIndex={-1} className={styles.title}>
          {TITLES[action]}
        </h2>
      </header>
      <div key={action} className={styles.body}>
        {actionText && <p>{actionText}</p>}
        {order.items
          .filter((item) => item.status === 'unavailable')
          .map((item) => (
            <ResolveItem
              key={item.id}
              item={item}
              onAnswer={(answer) => handleAnswer(item.id, answer)}
            />
          ))}
        {invoice && (
          <div className={styles.invoice}>
            {action !== 'answer' && (
              <div className={styles.receipt}>
                <p className={styles.hint}>№ {invoice.number}</p>

                <p className={styles.amount}>{formatMoney(matchedKopecks)}</p>
                <p className={styles.hint}>
                  {matchedCount}{' '}
                  {plural(
                    matchedCount,
                    'подобранная позиция',
                    'подобранные позиции',
                    'подобранных позиций',
                  )}
                </p>
              </div>
            )}
            <DownloadInvoice
              invoice={invoice}
              isMainAction={action !== 'answer' && order.paymentStatus === 'unpaid'}
            />
          </div>
        )}
      </div>
    </section>
  )
}
