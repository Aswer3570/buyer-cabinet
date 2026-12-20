import type { Order } from '@/entities/order'
import styles from './DownloadInvoice.module.scss'

interface DownloadInvoiceProps {
  invoice: NonNullable<Order['invoice']>
  isPaid: boolean
}

export function DownloadInvoice({ invoice, isPaid }: DownloadInvoiceProps) {
  return (
    <a
      className={isPaid ? styles.secondary : styles.primary}
      href={invoice.url}
      download={invoice.filename}
    >
      Скачать счёт (PDF)
    </a>
  )
}
