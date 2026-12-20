import { expect, it } from 'vitest'
import { formatEta, keepUnits } from './format-item-text'

it('ставит тире в диапазоне срока', () => {
  expect(formatEta('2-3 рабочих дня после оплаты')).toBe('2–3 рабочих дня после оплаты')
})

it.each([
  ['Труба DN160, 3 м', 'Труба DN160, 3\u00a0м'],
  ['Труба SN4, 3000 мм', 'Труба SN4, 3000\u00a0мм'],
  ['Клапан 110 магистральный', 'Клапан 110 магистральный'],
])('%s', (name, expected) => {
  expect(keepUnits(name)).toBe(expected)
})
