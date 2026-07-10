import { useMemo, useState } from 'react'

const rituals = [
  {
    title: 'Утренняя настройка',
    description: '5 минут тишины, дыхательные упражнения и зарядка для головы.',
    accent: '#c084fc'
  },
  {
    title: 'Точка фокуса',
    description: 'Выбери одну задачу и отключи уведомления на 45 минут.',
    accent: '#62d4ff'
  },
  {
    title: 'Энергия вечера',
    description: 'Запиши три достижения дня и сделай 3 глубоких вдоха.',
    accent: '#ff9a74'
  },
  {
    title: 'Кофейный креатив',
    description: 'Поставь таймер на 12 минут и придумай три идеи без цензуры.',
    accent: '#ffcf5c'
  }
]

export function useRitualsViewModel() {
  const [activeIndex, setActiveIndex] = useState(0)

  const currentRitual = rituals[activeIndex]

  const nextRitual = useMemo(() => {
    return rituals[(activeIndex + 1) % rituals.length]
  }, [activeIndex])

  const selectRitual = (index: number) => {
    setActiveIndex(index)
  }

  return {
    rituals,
    currentRitual,
    nextRitual,
    activeIndex,
    selectRitual
  }
}
