import { examDate, generatePlan } from './data/plan.js'
import { getProgress, saveProgress } from './utils/storage.js'

export function initPlan() {
  const section = document.getElementById('plan-section')
  const plan = generatePlan()
  const progress = getProgress('plan')

  // 计算总进度
  const totalTasks = plan.reduce((sum, day) => sum + day.tasks.length, 0)
  const completedTasks = Object.keys(progress).filter(key => progress[key]).length
  const progressPercent = Math.round((completedTasks / totalTasks) * 100)

  let html = `
    <div class="card">
      <div class="day-header">
        <span class="day-title">学习进度</span>
        <span class="day-date">${completedTasks}/${totalTasks} 完成</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${progressPercent}%"></div>
      </div>
    </div>
  `

  plan.forEach((day, dayIndex) => {
    const dayCompleted = day.tasks.every((_, i) => progress[`day${dayIndex}_task${i}`])
    html += `
      <div class="card day-card">
        <div class="day-header">
          <span class="day-title">第${day.day}天</span>
          <span class="day-date">${day.date} ${day.round === 1 ? '第一轮' : '第二轮'}</span>
        </div>
        <ul class="task-list">
          ${day.tasks.map((task, taskIndex) => {
            const checked = progress[`day${dayIndex}_task${taskIndex}`] ? 'checked' : ''
            const completedClass = progress[`day${dayIndex}_task${taskIndex}`] ? 'completed' : ''
            return `
              <li class="task-item">
                <input type="checkbox" class="task-checkbox" data-day="${dayIndex}" data-task="${taskIndex}" ${checked}>
                <span class="task-text ${completedClass}">${task}</span>
              </li>
            `
          }).join('')}
        </ul>
      </div>
    `
  })

  section.innerHTML = html

  // 绑定checkbox事件
  section.querySelectorAll('.task-checkbox').forEach(checkbox => {
    checkbox.addEventListener('change', (e) => {
      const dayIndex = e.target.dataset.day
      const taskIndex = e.target.dataset.task
      const key = `day${dayIndex}_task${taskIndex}`

      const newProgress = { ...progress, [key]: e.target.checked }
      saveProgress('plan', newProgress)

      // 更新任务文本样式
      const taskText = e.target.nextElementSibling
      if (e.target.checked) {
        taskText.classList.add('completed')
      } else {
        taskText.classList.remove('completed')
      }

      // 刷新页面更新进度条
      location.reload()
    })
  })
}
