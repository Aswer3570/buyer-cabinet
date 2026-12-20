import type { Order } from '../model/order-schema'

export const PROCESSING_STAGES = ['received', 'matching', 'ready'] as const

export type ProcessingStage = (typeof PROCESSING_STAGES)[number]
export type ProcessingStatus = ProcessingStage | 'needs-answer'
export type PaymentStatus = 'not-issued' | 'unpaid' | 'paid'
export type BuyerAction = 'none' | 'answer' | 'pay'
export type StageProgress = 'done' | 'current' | 'upcoming'

export function getProcessingStatus({ items }: Pick<Order, 'items'>): ProcessingStatus {
  if (items.some((item) => item.status === 'unavailable')) return 'needs-answer'
  if (items.every((item) => item.status === 'pending')) return 'received'
  if (items.some((item) => item.status === 'pending')) return 'matching'
  return 'ready'
}

export function getPaymentStatus({
  invoice,
  paymentStatus,
}: Pick<Order, 'invoice' | 'paymentStatus'>): PaymentStatus {
  return invoice ? paymentStatus : 'not-issued'
}

export function getBuyerAction(order: Order): BuyerAction {
  const processing = getProcessingStatus(order)
  if (processing === 'needs-answer') return 'answer'
  if (processing === 'ready' && getPaymentStatus(order) === 'unpaid') return 'pay'
  return 'none'
}

export function getStageProgress(
  status: ProcessingStatus,
): { stage: ProcessingStage; progress: StageProgress }[] {
  // Вопрос покупателю возникает внутри подбора, отдельного этапа для него нет.
  const currentIndex = PROCESSING_STAGES.indexOf(status === 'needs-answer' ? 'matching' : status)

  return PROCESSING_STAGES.map((stage, index) => {
    if (index < currentIndex || status === 'ready') return { stage, progress: 'done' }
    return { stage, progress: index === currentIndex ? 'current' : 'upcoming' }
  })
}
