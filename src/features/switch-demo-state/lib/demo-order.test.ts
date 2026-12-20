import { expect, it } from 'vitest'
import {
  answerUnavailable,
  getBuyerAction,
  getOrder,
  getOrderTotals,
  getPaymentStatus,
  getProcessingStatus,
} from '@/entities/order'
import { DEMO_STATES, buildDemoOrder, getDemoState } from './demo-order'

const FULL_TOTAL = 13178600

it.each([
  ['received', 'received', 'not-issued', 'none', 0, true],
  ['matching', 'matching', 'unpaid', 'none', FULL_TOTAL, true],
  ['needs-answer', 'needs-answer', 'unpaid', 'answer', FULL_TOTAL, true],
  ['ready', 'ready', 'unpaid', 'pay', FULL_TOTAL, false],
  ['paid', 'ready', 'paid', 'none', FULL_TOTAL, false],
] as const)(
  'состояние %s: обработка %s, оплата %s, действие %s',
  (state, processing, payment, action, total, canChange) => {
    const order = buildDemoOrder(getOrder(), state)

    expect(getProcessingStatus(order)).toBe(processing)
    expect(getPaymentStatus(order)).toBe(payment)
    expect(getBuyerAction(order)).toBe(action)
    expect(getOrderTotals(order)).toMatchObject({ matchedKopecks: total, canChange })
  },
)

it.each(DEMO_STATES)('состояние %s узнаётся по данным заявки', (state) => {
  expect(getDemoState(buildDemoOrder(getOrder(), state))).toBe(state)
})

it('состояние по умолчанию показывает учебные данные без изменений', () => {
  expect(buildDemoOrder(getOrder(), 'matching')).toEqual(getOrder())
})

it.each([
  ['exclude', 'ready'],
  ['keep-searching', 'matching'],
] as const)('ответ %s переводит заявку в %s', (answer, expected) => {
  const order = buildDemoOrder(getOrder(), 'needs-answer')

  expect(getProcessingStatus(answerUnavailable(order, 10, answer))).toBe(expected)
})
