import { expect, it } from 'vitest'
import { getOrder } from '../api/get-order'
import { describeStatus } from './describe-status'

it('во время подбора называет оставшуюся позицию и не требует действий', () => {
  const description = describeStatus(getOrder())

  expect(description.title).toBe('Подбираем товары')
  expect(description.now).toBe('Подобрали 9 из 10 позиций. Ещё ищем: «Тройник DN160/110 45°».')
  expect(description.action).toBeNull()
})

it('без счёта не просит его оплатить', () => {
  const order = getOrder()
  const items = order.items.filter((item) => item.status === 'matched')

  expect(describeStatus({ ...order, items }).action).toContain('Оплатите счёт')
  expect(describeStatus({ ...order, items, invoice: null }).action).toBeNull()
})
