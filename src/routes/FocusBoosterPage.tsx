import { CircleDot, PauseCircle, PlayCircle, RefreshCcw } from 'lucide-react'
import { useFocusBoosterViewModel } from '../viewmodels/useFocusBoosterViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function FocusBoosterPage() {
  const {
    presets,
    duration,
    setDuration,
    running,
    setRunning,
    percent,
    minutes,
    seconds,
    isFinished
  } = useFocusBoosterViewModel()

  return (
    <AnimatedSection className="page page-focus-booster">
      <div className="page-head">
        <div className="page-eyebrow">Focus Booster</div>
        <h1>Управляй вниманием с простым таймером</h1>
        <p className="page-subtitle">
          Настраивай сессии, запускай фокус и следи за прогрессом в реальном времени.
        </p>
      </div>

      <div className="focus-grid">
        <div className="focus-timer-card">
          <div className="focus-status">{isFinished ? 'Сессия завершена' : running ? 'В процессе' : 'Готов к старту'}</div>
          <div className="focus-clock">
            <span>{minutes.toString().padStart(2, '0')}</span>:
            <span>{seconds.toString().padStart(2, '0')}</span>
          </div>
          <div className="focus-progress-bar">
            <div className="focus-progress-fill" style={{ width: `${percent}%` }} />
          </div>
          <div className="focus-actions">
            <button className="primary-button" onClick={() => setRunning(!running)}>
              {running ? <PauseCircle size={18} /> : <PlayCircle size={18} />}
              {running ? 'Пауза' : 'Старт'}
            </button>
            <button className="secondary-button" onClick={() => window.location.reload()}>
              <RefreshCcw size={18} /> Сброс
            </button>
          </div>
        </div>

        <div className="focus-preset-card">
          <div className="story-eyebrow">Выбери режим</div>
          <div className="focus-presets">
            {presets.map((preset) => (
              <button
                key={preset.label}
                className={preset.minutes === duration ? 'preset-item active' : 'preset-item'}
                onClick={() => setDuration(preset.minutes)}
              >
                <div>
                  <strong>{preset.label}</strong>
                  <p>{preset.minutes} мин</p>
                </div>
                <CircleDot size={18} />
              </button>
            ))}
          </div>
          <p className="focus-note">
            Чтобы получить максимальный результат, начни с одного простого шага и не заботься о времени.
          </p>
        </div>
      </div>
    </AnimatedSection>
  )
}
