import { expect, it } from 'vitest'
import { getOrder } from '@/entities/order'
import { describeStatus } from './describe-status'

it('во время подбора называет оставшуюся позицию и не требует действий', () => {
  const description = describeStatus(getOrder())

  expect(description.title).toBe('Подбираем товары')
  expect(description.now).toBe('Подобрали 9 из 10 позиций. Ещё ищем: «Тройник DN160/110 45°».')
  expect(description.action).toContain('ничего не требуется')
})

it('без счёта не предлагает его скачать', () => {
  expect(describeStatus({ ...getOrder(), invoice: null }).action).not.toContain('скачать')
})
