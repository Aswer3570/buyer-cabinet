import type { Order } from '@/entities/order'
import { ButtonLink, Icon } from '@/shared/ui'

interface DownloadInvoiceProps {
  invoice: NonNullable<Order['invoice']>
  isMainAction: boolean
}

export function DownloadInvoice({ invoice, isMainAction }: DownloadInvoiceProps) {
  return (
    <ButtonLink
      variant={isMainAction ? 'primary' : 'secondary'}
      href={invoice.url}
      download={invoice.filename}
    >
      <Icon name="download" />
      Скачать счёт (PDF)
    </ButtonLink>
  )
}
