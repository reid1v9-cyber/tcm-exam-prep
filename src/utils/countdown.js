import { examDate } from '../data/plan.js'

export function updateCountdown() {
  const now = new Date()
  const exam = new Date(examDate)
  const diff = exam - now

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  const countdown = document.getElementById('countdown')
  if (countdown) {
    if (days > 0) {
      countdown.textContent = `距离考试还有 ${days} 天 ${hours} 小时`
    } else if (hours > 0) {
      countdown.textContent = `距离考试还有 ${hours} 小时`
    } else {
      countdown.textContent = '考试进行中！'
    }
  }
}
