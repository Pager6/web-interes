import { CheckCircle2, Flame, RefreshCcw, Sparkles } from 'lucide-react'
import { useRitualsViewModel } from '../viewmodels/useRitualsViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function RitualsPage() {
  const { rituals, currentRitual, nextRitual, activeIndex, selectRitual } = useRitualsViewModel()

  return (
    <AnimatedSection className="page page-rituals">
      <div className="page-head">
        <div className="page-eyebrow">Rituals Lab</div>
        <h1>Мини-привычки для более живого дня</h1>
        <p className="page-subtitle">
          Сформируй утро, день и вечер с помощью небольших ритуалов, которые реально работают.
        </p>
      </div>

      <div className="ritual-layout">
        <div className="ritual-main-card">
          <div className="ritual-chip"><Flame size={16} /> Сегодняшний ритуал</div>
          <h2>{currentRitual.title}</h2>
          <p>{currentRitual.description}</p>
          <div className="ritual-facts">
            <div>
              <strong>Время</strong>
              <span>12–15 минут</span>
            </div>
            <div>
              <strong>Эффект</strong>
              <span>ясность, мотивация, спокойствие</span>
            </div>
          </div>
          <div className="ritual-cta">
            <button className="primary-button">
              Начать сейчас
              <CheckCircle2 size={18} />
            </button>
            <button className="secondary-button" onClick={() => selectRitual((activeIndex + 1) % rituals.length)}>
              Следующий ритуал
              <RefreshCcw size={18} />
            </button>
          </div>
        </div>

        <div className="ritual-list-card">
          <div className="story-eyebrow">Ритуалы дня</div>
          <div className="ritual-list">
            {rituals.map((ritual, index) => (
              <button
                key={ritual.title}
                className={index === activeIndex ? 'ritual-item active' : 'ritual-item'}
                onClick={() => selectRitual(index)}
              >
                <span style={{ background: ritual.accent }} />
                <div>
                  <strong>{ritual.title}</strong>
                  <p>{ritual.description}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="ritual-tip">
            <Sparkles size={16} /> Следующий ритуал: {nextRitual.title}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
