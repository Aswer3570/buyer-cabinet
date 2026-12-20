import {
  answerUnavailable,
  getPaymentStatus,
  getProcessingStatus,
  type Order,
  type OrderItem,
} from '@/entities/order'

export const DEMO_STATES = ['received', 'matching', 'needs-answer', 'ready', 'paid'] as const

export type DemoState = (typeof DEMO_STATES)[number]

function toPending({ id, clientName, quantity, unit }: OrderItem): OrderItem {
  return { id, clientName, quantity, unit, status: 'pending' }
}

function markPendingUnavailable(order: Order): Order {
  return {
    ...order,
    items: order.items.map((item) =>
      item.status === 'pending' ? { ...item, status: 'unavailable' } : item,
    ),
  }
}

function excludeUnavailable(order: Order): Order {
  return order.items
    .filter((item) => item.status === 'unavailable')
    .reduce((current, item) => answerUnavailable(current, item.id, 'exclude'), order)
}

export function getDemoState(order: Order): DemoState {
  return getPaymentStatus(order) === 'paid' ? 'paid' : getProcessingStatus(order)
}

export function buildDemoOrder(order: Order, state: DemoState): Order {
  switch (state) {
    case 'received':
      return { ...order, invoice: null, items: order.items.map(toPending) }
    case 'matching':
      return order
    case 'needs-answer':
      return markPendingUnavailable(order)
    case 'ready':
      return excludeUnavailable(markPendingUnavailable(order))
    case 'paid':
      return { ...buildDemoOrder(order, 'ready'), paymentStatus: 'paid' }
  }
}
