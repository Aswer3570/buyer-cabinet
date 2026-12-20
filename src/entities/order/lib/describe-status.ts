import { plural } from '@/shared/lib'
import { PROCESSING_STATUS_NAMES } from '../config/status-names'
import type { Order, OrderItem } from '../model/order-schema'
import { getPaymentStatus, getProcessingStatus } from './order-status'
import { getOrderTotals } from './order-totals'

export interface StatusDescription {
  title: string
  now: string
  /** null, если сейчас действие за торговой компанией. */
  action: string | null
  next: string
}

function listNames(items: OrderItem[], status: OrderItem['status']): string {
  return items
    .filter((item) => item.status === status)
    .map((item) => `«${item.clientName}»`)
    .join(', ')
}

export function describeStatus(order: Order): StatusDescription {
  const status = getProcessingStatus(order)
  const title = PROCESSING_STATUS_NAMES[status]
  const { matchedCount, totalCount } = getOrderTotals(order)
  const matched = `${matchedCount} из ${totalCount} ${plural(totalCount, 'позиции', 'позиций', 'позиций')}`

  switch (status) {
    case 'received':
      return {
        title,
        now: `Получили ваш список: ${totalCount} ${plural(totalCount, 'позиция', 'позиции', 'позиций')}. Менеджер проверяет его перед подбором.`,
        action: null,
        next: 'Менеджер подберёт товары у поставщиков, и здесь появятся цены и сроки.',
      }
    case 'matching':
      return {
        title,
        now: `Подобрали ${matched}. Ещё ищем: ${listNames(order.items, 'pending')}.`,
        action: null,
        next: 'Менеджер закончит подбор, и мы обновим цену, срок и сумму заявки.',
      }
    case 'needs-answer':
      return {
        title,
        now: `Подобрали ${matched}. Не нашли у поставщиков: ${listNames(order.items, 'unavailable')}.`,
        action: 'Исключить позицию из заявки или искать дальше?',
        next: 'После вашего ответа завершим предложение или продолжим подбор.',
      }
    case 'ready': {
      const excluded = listNames(order.items, 'excluded')
      const now = excluded
        ? `Подобрали ${matched}. Исключено из заявки: ${excluded}.`
        : `Подобрали ${matched}.`

      if (getPaymentStatus(order) === 'paid') {
        return {
          title: 'Оплата получена',
          now,
          action: null,
          next: 'Отгрузим товары. Срок указан у каждой позиции и считается от оплаты.',
        }
      }
      return {
        title,
        now,
        action: order.invoice ? 'Оплатите счёт, чтобы мы начали отгрузку.' : null,
        next: order.invoice
          ? 'После оплаты отгрузим товары. Срок указан у каждой позиции.'
          : 'Менеджер подготовит счёт. После оплаты отгрузим товары.',
      }
    }
  }
}
