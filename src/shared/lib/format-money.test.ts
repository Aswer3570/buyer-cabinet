import { expect, it } from 'vitest'
import { formatMoney } from './format-money'

// Intl разделяет разряды неразрывными пробелами.
const withPlainSpaces = (text: string) => text.replace(/\s/g, ' ')

it.each([
  [13178600, '131 786 ₽'],
  [90550, '905,50 ₽'],
  [90505, '905,05 ₽'],
  [0, '0 ₽'],
])('%i копеек: %s', (kopecks, expected) => {
  expect(withPlainSpaces(formatMoney(kopecks))).toBe(expected)
})
