import type { Order } from '../model/order-schema'

export type UnavailableAnswer = 'exclude' | 'keep-searching'

export function answerUnavailable(order: Order, itemId: number, answer: UnavailableAnswer): Order {
  const status = answer === 'exclude' ? 'excluded' : 'pending'

  return {
    ...order,
    items: order.items.map((item) =>
      item.id === itemId && item.status === 'unavailable' ? { ...item, status } : item,
    ),
  }
}
