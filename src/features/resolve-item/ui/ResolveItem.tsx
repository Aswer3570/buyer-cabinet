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
      <div>
        <h3 id={titleId} className={styles.title}>
          Что делать с позицией «{item.clientName}», {item.quantity} {item.unit}?
        </h3>
        <p className={styles.hint}>
          Если исключить, сумма не изменится и счёт можно будет оплатить. Если искать дальше, сумма
          ещё может измениться.
        </p>
      </div>
      <div className={styles.buttons}>
        <Button variant="primary" onClick={() => onAnswer('exclude')}>
          <Icon name="remove" />
          Исключить
        </Button>
        <Button variant="secondary" onClick={() => onAnswer('keep-searching')}>
          <Icon name="search" />
          Искать дальше
        </Button>
      </div>
    </div>
  )
}
