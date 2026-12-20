import type { Order } from '@/entities/order'
import { Card } from '@/shared/ui'
import styles from './PayerDetails.module.scss'

export function PayerDetails({ payer }: { payer: Order['payer'] }) {
  return (
    <Card labelledBy="payer-title">
      <h2 id="payer-title" className={styles.title}>
        Плательщик
      </h2>
      <dl className={styles.details}>
        <div className={styles.wide}>
          <dt>Организация</dt>
          <dd>{payer.name}</dd>
        </div>
        <div>
          <dt>ИНН</dt>
          <dd>{payer.inn}</dd>
        </div>
        <div>
          <dt>КПП</dt>
          <dd>{payer.kpp}</dd>
        </div>
        <div>
          <dt>Адрес</dt>
          <dd>{payer.address}</dd>
        </div>
        <div>
          <dt>Почта</dt>
          <dd>{payer.email}</dd>
        </div>
      </dl>
      <p className={styles.note}>{payer.note}</p>
    </Card>
  )
}
