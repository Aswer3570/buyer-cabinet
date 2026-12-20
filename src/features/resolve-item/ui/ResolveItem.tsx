import type { OrderItem, UnavailableAnswer } from '@/entities/order'
import styles from './ResolveItem.module.scss'

interface ResolveItemProps {
  item: OrderItem
  onAnswer: (answer: UnavailableAnswer) => void
}

export function ResolveItem({ item, onAnswer }: ResolveItemProps) {
  const titleId = `resolve-${item.id}`

  return (
    <div className={styles.question} role="group" aria-labelledby={titleId}>
      <h3 id={titleId} className={styles.title}>
        Что делать с позицией «{item.clientName}», {item.quantity} {item.unit}?
      </h3>
      <div className={styles.options}>
        <div className={styles.option}>
          <button type="button" className={styles.primary} onClick={() => onAnswer('exclude')}>
            Исключить из заявки
          </button>
          <p className={styles.hint}>Сумма не изменится, счёт можно будет оплатить.</p>
        </div>
        <div className={styles.option}>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => onAnswer('keep-searching')}
          >
            Искать дальше
          </button>
          <p className={styles.hint}>Продолжим подбор, сумма ещё может измениться.</p>
        </div>
      </div>
    </div>
  )
}
