import type { OrderItem } from '@/entities/order'

interface UnmatchedText {
  badge: string
  note: string
  price: string
  total: string
}

export const UNMATCHED_TEXTS: Record<Exclude<OrderItem['status'], 'matched'>, UnmatchedText> = {
  pending: {
    badge: 'Подбираем товар',
    note: 'Цена и срок появятся после подбора.',
    price: 'Уточняется',
    total: 'Пока не в итоге',
  },
  unavailable: {
    badge: 'Не нашли у поставщиков',
    note: 'Нужно ваше решение.',
    price: 'Нет предложения',
    total: 'Не входит в итог',
  },
  excluded: {
    badge: 'Исключено из заявки',
    note: 'В счёт не входит.',
    price: 'Нет предложения',
    total: 'Не входит в итог',
  },
}
