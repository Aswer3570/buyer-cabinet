import { useRef } from 'react'
import {
  getBuyerAction,
  getProcessingStatus,
  type Order,
  type UnavailableAnswer,
} from '@/entities/order'
import { ResolveItem } from '@/features/resolve-item'
import { Card } from '@/shared/ui'
import { describeStatus } from '../lib/describe-status'
import { StageTrack } from './StageTrack'
import styles from './OrderStatus.module.scss'

interface OrderStatusProps {
  order: Order
  onAnswer: (itemId: number, answer: UnavailableAnswer) => void
}

export function OrderStatus({ order, onAnswer }: OrderStatusProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { title, now, action, next } = describeStatus(order)

  // Кнопки ответа исчезают, поэтому фокус переводим на новый статус.
  const handleAnswer = (itemId: number, answer: UnavailableAnswer) => {
    onAnswer(itemId, answer)
    titleRef.current?.focus()
  }

  return (
    <Card labelledBy="status-title">
      <div className={styles.status}>
        <div className={styles.lead} aria-live="polite">
          <h2 ref={titleRef} id="status-title" tabIndex={-1} className={styles.title}>
            {title}
          </h2>
          <p>{now}</p>
        </div>
        <StageTrack status={getProcessingStatus(order)} />
        <dl className={styles.steps}>
          <div className={styles.step} data-action={getBuyerAction(order)}>
            <dt className={styles.term}>Что нужно от вас</dt>
            <dd>{action}</dd>
          </div>
          <div className={styles.step}>
            <dt className={styles.term}>Что дальше</dt>
            <dd>{next}</dd>
          </div>
        </dl>
        {order.items
          .filter((item) => item.status === 'unavailable')
          .map((item) => (
            <ResolveItem
              key={item.id}
              item={item}
              onAnswer={(answer) => handleAnswer(item.id, answer)}
            />
          ))}
      </div>
    </Card>
  )
}
