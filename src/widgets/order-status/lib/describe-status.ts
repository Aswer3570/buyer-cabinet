import {
  PROCESSING_STATUS_NAMES,
  getOrderTotals,
  getPaymentStatus,
  getProcessingStatus,
  type Order,
  type OrderItem,
} from '@/entities/order'
import { plural } from '@/shared/lib'

export interface StatusDescription {
  title: string
  now: string
  action: string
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
        action: 'От вас ничего не требуется.',
        next: 'Подберём товары у поставщиков и покажем цены и сроки.',
      }
    case 'matching':
      return {
        title,
        now: `Подобрали ${matched}. Ещё ищем: ${listNames(order.items, 'pending')}.`,
        action: order.invoice
          ? 'От вас ничего не требуется. Счёт на подобранные позиции уже можно скачать.'
          : 'От вас ничего не требуется.',
        next: 'Закончим подбор, покажем цену и срок и обновим сумму заявки.',
      }
    case 'needs-answer':
      return {
        title,
        now: `Подобрали ${matched}. Не нашли у поставщиков: ${listNames(order.items, 'unavailable')}.`,
        action: 'Решите, исключить эту позицию из заявки или искать дальше.',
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
          action: 'От вас ничего не требуется.',
          next: 'Отгрузим товары. Срок указан у каждой позиции и считается от оплаты.',
        }
      }
      return {
        title,
        now,
        action: order.invoice
          ? 'Скачайте счёт и оплатите его.'
          : 'От вас ничего не требуется: счёт готовится.',
        next: 'После оплаты отгрузим товары. Срок указан у каждой позиции.',
      }
    }
  }
}
