import { useMemo, useState } from 'react'

const paymentSteps = [
  { label: 'Приветственный взнос', amount: 50, message: 'Открыли первую часть портала.' },
  { label: 'Промежуточный платеж', amount: 40, message: 'Система согрелась и готова показать время.' },
  { label: 'Финальный взнос', amount: 10, message: 'Последняя капля, и время станет доступным.' }
]

export function useTimeGateViewModel() {
  const [completedSteps, setCompletedSteps] = useState(0)
  const [adWatched, setAdWatched] = useState(false)
  const [message, setMessage] = useState('Выберите способ получения времени.')

  const totalPaid = paymentSteps.slice(0, completedSteps).reduce((sum, step) => sum + step.amount, 0)

  const canReveal = completedSteps >= paymentSteps.length || adWatched
  const currentStep = paymentSteps[completedSteps]
  const progress = useMemo(() => {
    return Math.round((completedSteps / paymentSteps.length) * 100)
  }, [completedSteps])

  const makePayment = () => {
    if (!currentStep) {
      return
    }

    setCompletedSteps((value) => value + 1)
    setMessage(`Вы заплатили ${currentStep.amount}₽. ${currentStep.message}`)
  }

  const watchAd = () => {
    setAdWatched(true)
    setCompletedSteps(paymentSteps.length)
    setMessage('Реклама просмотрена. Время раскрыто без лишних платежей!')
  }

  const currentTime = useMemo(() => {
    if (!canReveal) {
      return null
    }

    return new Date().toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }, [canReveal])

  const nextHint = currentStep ? `Следующий платёж ${currentStep.amount}₽` : 'Готово! Время уже открыто.'

  return {
    completedSteps,
    currentStep,
    totalPaid,
    progress,
    canReveal,
    message,
    watchAd,
    makePayment,
    currentTime,
    nextHint
  }
}
