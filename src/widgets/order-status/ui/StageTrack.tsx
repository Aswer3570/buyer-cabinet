import {
  PROCESSING_STATUS_NAMES,
  getStageProgress,
  type ProcessingStatus,
  type StageProgress,
} from '@/entities/order'
import { Icon } from '@/shared/ui'
import styles from './StageTrack.module.scss'

const PROGRESS_NAMES: Record<StageProgress, string> = {
  done: 'Готово',
  current: 'Сейчас',
  upcoming: 'Далее',
}

export function StageTrack({ status }: { status: ProcessingStatus }) {
  return (
    <ol className={styles.track} aria-label="Этапы обработки заявки">
      {getStageProgress(status).map(({ stage, progress }, index) => (
        <li
          key={stage}
          className={styles.stage}
          data-progress={progress}
          aria-current={progress === 'current' ? 'step' : undefined}
        >
          <span className={styles.marker} aria-hidden="true">
            {progress === 'done' ? <Icon name="check" /> : index + 1}
          </span>
          <span className={styles.name}>{PROCESSING_STATUS_NAMES[stage]}</span>
          <span className={styles.progress}>{PROGRESS_NAMES[progress]}</span>
        </li>
      ))}
    </ol>
  )
}
