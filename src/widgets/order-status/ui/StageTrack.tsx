import {
  PROCESSING_STATUS_NAMES,
  getStageProgress,
  type ProcessingStatus,
  type StageProgress,
} from '@/entities/order'
import { VisuallyHidden } from '@/shared/ui'
import styles from './StageTrack.module.scss'

const PROGRESS_NAMES: Record<StageProgress, string> = {
  done: 'Пройден',
  current: 'Сейчас',
  upcoming: 'Впереди',
}

export function StageTrack({ status }: { status: ProcessingStatus }) {
  return (
    <ol className={styles.track} aria-label="Этапы обработки заявки">
      {getStageProgress(status).map(({ stage, progress }) => (
        <li
          key={stage}
          className={styles.stage}
          data-progress={progress}
          aria-current={progress === 'current' ? 'step' : undefined}
        >
          {PROCESSING_STATUS_NAMES[stage]}
          <VisuallyHidden>: {PROGRESS_NAMES[progress].toLowerCase()}</VisuallyHidden>
        </li>
      ))}
    </ol>
  )
}
