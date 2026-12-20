import { DEMO_STATES, type DemoState } from '../lib/demo-order'
import styles from './DemoSwitcher.module.scss'

const STATE_NAMES: Record<DemoState, string> = {
  received: 'Принята',
  matching: 'Подбор: 9 из 10',
  'needs-answer': 'Нужен ответ',
  ready: 'Предложение готово',
  paid: 'Оплачена',
}

interface DemoSwitcherProps {
  state: DemoState
  onChange: (state: DemoState) => void
}

export function DemoSwitcher({ state, onChange }: DemoSwitcherProps) {
  return (
    <fieldset className={styles.switcher}>
      <legend className={styles.legend}>Демо: посмотрите заявку на разных этапах</legend>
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
