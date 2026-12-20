import { describeStatus, getProcessingStatus, type Order } from '@/entities/order'
import { Card } from '@/shared/ui'
import { StageTrack } from './StageTrack'
import styles from './OrderStatus.module.scss'

export function OrderStatus({ order }: { order: Order }) {
  const { title, now, next } = describeStatus(order)

  return (
    <Card labelledBy="status-title">
      <div className={styles.status}>
        <div className={styles.lead} aria-live="polite">
          <p className={styles.caption}>Сейчас</p>
          <div key={title} className={styles.message}>
            <h2 id="status-title" className={styles.title}>
              {title}
            </h2>
            <p>{now}</p>
          </div>
        </div>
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
