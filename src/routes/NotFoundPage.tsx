import { ArrowLeft } from 'lucide-react'
import { AnimatedSection } from '../components/AnimatedSection'

export function NotFoundPage() {
  return (
    <AnimatedSection className="page page-not-found">
      <div className="notfound-card">
        <div className="page-eyebrow">404</div>
        <h1>Страница потерялась в облаках</h1>
        <p className="page-subtitle">
          Похоже, ты попал туда, куда не должен был. Вернись на главную и продолжай исследовать.
        </p>
        <a className="primary-button" href="/">
          На главную <ArrowLeft size={16} />
        </a>
      </div>
    </AnimatedSection>
  )
}
