import type { PaymentStatus, ProcessingStatus } from '../lib/order-status'

export const PROCESSING_STATUS_NAMES: Record<ProcessingStatus, string> = {
  received: 'Заявка принята',
  matching: 'Подбираем товары',
  'needs-answer': 'Нужен ваш ответ',
  ready: 'Предложение готово',
}

export const PAYMENT_STATUS_NAMES: Record<PaymentStatus, string> = {
  'not-issued': 'Счёт ещё не выставлен',
  unpaid: 'Не оплачен',
  paid: 'Оплачен',
}
