import type { Order } from '@/entities/order'
import styles from './DownloadInvoice.module.scss'

interface DownloadInvoiceProps {
  invoice: NonNullable<Order['invoice']>
}

export function DownloadInvoice({ invoice }: DownloadInvoiceProps) {
  return (
    <a className={styles.button} href={invoice.url} download={invoice.filename}>
      Скачать счёт (PDF)
    </a>
  )
}
