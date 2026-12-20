import type { MatchedItem, Order, OrderItem } from '../model/order-schema'

export interface OrderTotals {
  matchedKopecks: number
  matchedCount: number
  totalCount: number
  /** Есть позиции, цена которых ещё может добавиться к итогу. */
  canChange: boolean
}

export function isMatched(item: OrderItem): item is MatchedItem {
  return item.status === 'matched'
}

export function getOrderTotals({ items }: Pick<Order, 'items'>): OrderTotals {
  const matched = items.filter(isMatched)

  return {
    matchedKopecks: matched.reduce((sum, item) => sum + item.lineTotalKopecks, 0),
    matchedCount: matched.length,
    totalCount: items.length,
    canChange: items.some((item) => item.status === 'pending' || item.status === 'unavailable'),
  }
}
