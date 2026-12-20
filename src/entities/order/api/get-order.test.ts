import { existsSync } from 'node:fs'
import { expect, it } from 'vitest'
import { getOrderTotals, isMatched } from '../lib/order-totals'
import { getOrder } from './get-order'
import orderJson from './order.json'

it('итог по подобранным позициям совпадает с учётной системой', () => {
  const totals = getOrderTotals(getOrder())

  expect(totals.matchedKopecks).toBe(13178600)
  expect(totals.matchedKopecks).toBe(orderJson.totalKopecks)
  expect(totals.matchedCount).toBe(orderJson.processedCount)
  expect(totals.totalCount).toBe(orderJson.totalCount)
})

it('сумма каждой строки равна цене, умноженной на количество', () => {
  for (const item of getOrder().items.filter(isMatched)) {
    expect(item.lineTotalKopecks, item.clientName).toBe(item.unitPriceKopecks * item.quantity)
  }
})

it('у неподобранной позиции нет цены', () => {
  const pending = getOrder().items.filter((item) => item.status === 'pending')

  expect(pending).toHaveLength(1)
  expect(pending[0]).not.toHaveProperty('unitPriceKopecks')
  expect(pending[0]).not.toHaveProperty('lineTotalKopecks')
})

it('файл счёта лежит по адресу из заявки', () => {
  expect(existsSync(`public${getOrder().invoice?.url}`)).toBe(true)
})
