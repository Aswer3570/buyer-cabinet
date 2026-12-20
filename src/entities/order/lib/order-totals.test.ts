import { expect, it } from 'vitest'
import { getOrderTotals } from './order-totals'

const tee = { id: 10, clientName: 'Тройник', quantity: 4, unit: 'шт.' }

it('пустой список даёт нулевой окончательный итог', () => {
  expect(getOrderTotals({ items: [] })).toEqual({
    matchedKopecks: 0,
    matchedCount: 0,
    totalCount: 0,
    canChange: false,
  })
})

it.each([
  ['pending', true],
  ['unavailable', true],
  ['excluded', false],
] as const)('позиция %s: итог может измениться — %s', (status, canChange) => {
  expect(getOrderTotals({ items: [{ ...tee, status }] }).canChange).toBe(canChange)
})
