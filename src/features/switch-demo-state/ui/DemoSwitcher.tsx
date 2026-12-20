import { DEMO_STATES, type DemoState } from '../lib/demo-order'
import styles from './DemoSwitcher.module.scss'

const STATE_NAMES: Record<DemoState, string> = {
  received: 'Принята',
  matching: 'Подбор',
  'needs-answer': 'Нужен ответ',
  ready: 'Готово',
  paid: 'Оплачена',
}

interface DemoSwitcherProps {
  state: DemoState
  onChange: (state: DemoState) => void
}

export function DemoSwitcher({ state, onChange }: DemoSwitcherProps) {
  return (
    <fieldset className={styles.switcher}>
      <legend className={styles.legend}>Демо: этапы заявки</legend>
      <div className={styles.options}>
        {DEMO_STATES.map((option) => (
          <label key={option} className={styles.option}>
            <input
              type="radio"
              name="demo-state"
              checked={option === state}
              onChange={() => onChange(option)}
            />
            {STATE_NAMES[option]}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
