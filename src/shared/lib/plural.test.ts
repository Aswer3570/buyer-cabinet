import { expect, it } from 'vitest'
import { plural } from './plural'

it.each([
  [0, 'позиций'],
  [1, 'позиция'],
  [3, 'позиции'],
  [9, 'позиций'],
  [11, 'позиций'],
  [21, 'позиция'],
])('%i %s', (count, expected) => {
  expect(plural(count, 'позиция', 'позиции', 'позиций')).toBe(expected)
})
