import { useRef } from 'react'
import {
  describeStatus,
  getProcessingStatus,
  type Order,
  type UnavailableAnswer,
} from '@/entities/order'
import { ResolveItem } from '@/features/resolve-item'
import { Card } from '@/shared/ui'
import { StageTrack } from './StageTrack'
import styles from './OrderStatus.module.scss'

interface OrderStatusProps {
  order: Order
  onAnswer: (itemId: number, answer: UnavailableAnswer) => void
}

export function OrderStatus({ order, onAnswer }: OrderStatusProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { title, now, action, next } = describeStatus(order)
  const unavailable = order.items.filter((item) => item.status === 'unavailable')

  // Кнопки ответа исчезают, поэтому фокус переводим на новый статус.
  const handleAnswer = (itemId: number, answer: UnavailableAnswer) => {
    onAnswer(itemId, answer)
    titleRef.current?.focus()
  }

  return (
    <Card labelledBy="status-title">
      <div className={styles.status}>
        <div className={styles.lead} aria-live="polite">
          <p className={styles.caption}>Сейчас</p>
          <h2 ref={titleRef} id="status-title" tabIndex={-1} className={styles.title}>
            <span key={title} className={styles.message}>
              {title}
            </span>
          </h2>
          <p key={now} className={styles.message}>
            {now}
          </p>
        </div>
        {unavailable.map((item) => (
          <ResolveItem
            key={item.id}
            item={item}
            onAnswer={(answer) => handleAnswer(item.id, answer)}
          />
        ))}
        {action && <p className={styles.action}>{action}</p>}
        <StageTrack status={getProcessingStatus(order)} />
        <div className={styles.next}>
          <h3 className={styles.caption}>Что дальше</h3>
          <p key={next} className={styles.message}>
            {next}
          </p>
        </div>
      </div>
    </Card>
  )
}
