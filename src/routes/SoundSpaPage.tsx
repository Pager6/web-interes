import { Music2, PauseCircle, PlayCircle, SlidersHorizontal } from 'lucide-react'
import { useSoundSpaViewModel } from '../viewmodels/useSoundSpaViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function SoundSpaPage() {
  const { scenes, scene, setScene, volume, setVolume, playback, setPlayback, status } = useSoundSpaViewModel()

  return (
    <AnimatedSection className="page page-sound-spa">
      <div className="page-head">
        <div className="page-eyebrow">Sound Spa</div>
        <h1>Лаборатория звукового настроения</h1>
        <p className="page-subtitle">
          Собери собственный звуковой фон для продуктивности, расслабления или вечернего чтения.
        </p>
      </div>

      <div className="sound-grid">
        <div className="sound-card sound-main-card">
          <div className="sound-status">
            <Music2 size={18} /> {status}
          </div>
          <div className="sound-card-body">
            <h2>{scene.title}</h2>
            <p>{scene.description}</p>
          </div>
          <div className="sound-controls">
            <button className="primary-button" onClick={() => setPlayback(!playback)}>
              {playback ? <PauseCircle size={18} /> : <PlayCircle size={18} />}
              {playback ? 'Остановить' : 'Воспроизвести'}
            </button>
            <div className="sound-volume">
              <SlidersHorizontal size={18} />
              <span>{volume}%</span>
            </div>
            <input
              className="sound-slider"
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
            />
          </div>
        </div>

        <div className="sound-options-card">
          <div className="story-eyebrow">Сцены</div>
          <div className="sound-scenes">
            {scenes.map((item) => (
              <button
                key={item.id}
                className={item.id === scene.id ? 'scene-item active' : 'scene-item'}
                onClick={() => setScene(item)}
                style={{ borderColor: item.color }}
              >
                <div className="scene-icon" style={{ background: item.color }} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
