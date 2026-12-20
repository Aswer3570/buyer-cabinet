import type { OrderItem, UnavailableAnswer } from '@/entities/order'
import { Button, Icon } from '@/shared/ui'
import styles from './ResolveItem.module.scss'

interface ResolveItemProps {
  item: OrderItem
  onAnswer: (answer: UnavailableAnswer) => void
}

export function ResolveItem({ item, onAnswer }: ResolveItemProps) {
  const titleId = `resolve-${item.id}`

  return (
    <div className={styles.question} role="group" aria-labelledby={titleId}>
      <div className={styles.item}>
        <h3 id={titleId} className={styles.title}>
          {item.clientName}
        </h3>
        <p className={styles.hint}>
          {item.quantity} {item.unit}, не нашли у поставщиков
        </p>
      </div>
      <div className={styles.option}>
        <Button variant="primary" onClick={() => onAnswer('exclude')}>
          <Icon name="remove" />
          Исключить из заявки
        </Button>
        <p className={styles.hint}>Сумма не изменится, счёт можно будет оплатить.</p>
      </div>
      <div className={styles.option}>
        <Button variant="secondary" onClick={() => onAnswer('keep-searching')}>
          <Icon name="search" />
          Искать дальше
        </Button>
        <p className={styles.hint}>Продолжим подбор, сумма ещё может измениться.</p>
      </div>
    </div>
  )
}
