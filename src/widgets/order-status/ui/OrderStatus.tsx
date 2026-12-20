import { getBuyerAction, getProcessingStatus, type Order } from '@/entities/order'
import { Card } from '@/shared/ui'
import { describeStatus } from '../lib/describe-status'
import { StageTrack } from './StageTrack'
import styles from './OrderStatus.module.scss'

export function OrderStatus({ order }: { order: Order }) {
  const { title, now, action, next } = describeStatus(order)

  return (
    <Card labelledBy="status-title">
      <div className={styles.status}>
        <div className={styles.lead}>
          <h2 id="status-title" className={styles.title}>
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
      </div>
    </Card>
  )
}
