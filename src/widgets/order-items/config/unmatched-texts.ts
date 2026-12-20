import type { OrderItem } from '@/entities/order'
import type { PillTone } from '@/shared/ui'

interface UnmatchedText {
  tone: PillTone
  badge: string
  eta: string
  price: string
  total: string
}

export const UNMATCHED_TEXTS: Record<Exclude<OrderItem['status'], 'matched'>, UnmatchedText> = {
  pending: {
    tone: 'accent',
    badge: 'Ожидает подбора',
    eta: 'Станет известен после подбора',
    price: 'Уточняется',
    total: 'Пока не в итоге',
  },
  unavailable: {
    tone: 'warning',
    badge: 'Не нашли, нужен ваш ответ',
    eta: 'Неизвестен',
    price: 'Нет цены',
    total: 'Не в итоге',
  },
  excluded: {
    tone: 'neutral',
    badge: 'Исключено из заявки',
    eta: 'Не отгружается',
    price: 'Нет цены',
    total: 'Не в итоге',
  },
}
