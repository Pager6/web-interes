import { ArrowRight, Globe2, MapPin, Sparkles } from 'lucide-react'
import { useTravelViewModel } from '../viewmodels/useTravelViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function TravelPortalPage() {
  const { city, localTime, options, setCity } = useTravelViewModel()

  return (
    <AnimatedSection className="page page-travel-portal">
      <div className="page-head">
        <div className="page-eyebrow">Travel Portal</div>
        <h1>Глобальные часы и вдохновение в пути</h1>
        <p className="page-subtitle">
          Узнай, как живут крупные города мира, и подберите своё идеальное направление.
        </p>
      </div>

      <div className="travel-grid">
        <div className="travel-card travel-main-card">
          <div className="travel-hero">
            <div>
              <p className="travel-eyebrow">Текущий город</p>
              <h2>{city.emoji} {city.label}</h2>
              <p className="travel-note"><MapPin size={16} /> {city.country}</p>
            </div>
            <div className="travel-clock">{localTime}</div>
          </div>

          <div className="travel-details">
            <div>
              <p className="meta-label">Часовой пояс</p>
              <strong>{city.timezone}</strong>
            </div>
            <div>
              <p className="meta-label">Рекомендуемая активность</p>
              <strong><Globe2 size={16} /> Прогулка по светящемуся городу</strong>
            </div>
          </div>
        </div>

        <div className="travel-card travel-suggestions-card">
          <div className="story-eyebrow">Направления</div>
          <div className="destination-list">
            {options.map((item) => (
              <button
                key={item.id}
                className={item.id === city.id ? 'destination-item active' : 'destination-item'}
                onClick={() => setCity(item)}
              >
                <span>{item.emoji}</span>
                <div>
                  <strong>{item.label}</strong>
                  <p>{item.country}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="travel-footer">
            <Sparkles size={18} /> Совершай короткие перемещения по картам времени <ArrowRight size={18} />
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
