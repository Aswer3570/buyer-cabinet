import { expect, it } from 'vitest'
import { getDemoUrl, parseDemoState } from './demo-url'

it.each([
  ['', 'matching'],
  ['?state=paid', 'paid'],
  ['?state=unknown', 'matching'],
])('адрес «%s» открывает состояние %s', (search, expected) => {
  expect(parseDemoState(search)).toBe(expected)
})

it('меняет состояние и сохраняет остальной адрес', () => {
  expect(getDemoUrl('https://example.com/?a=1&state=paid#top', 'ready')).toBe(
    'https://example.com/?a=1&state=ready#top',
  )
})
