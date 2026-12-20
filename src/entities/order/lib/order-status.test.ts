import { expect, it } from 'vitest'
import { getStageProgress, type ProcessingStatus, type StageProgress } from './order-status'

it.each<[ProcessingStatus, StageProgress[]]>([
  ['received', ['current', 'upcoming', 'upcoming']],
  ['matching', ['done', 'current', 'upcoming']],
  ['needs-answer', ['done', 'current', 'upcoming']],
  ['ready', ['done', 'done', 'done']],
])('этапы при статусе %s', (status, expected) => {
  expect(getStageProgress(status).map(({ progress }) => progress)).toEqual(expected)
})
