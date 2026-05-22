import { initPlan } from './plan.js'
import { initQuiz } from './quiz.js'
import { initKnowledge } from './knowledge.js'
import { updateCountdown } from './utils/countdown.js'

// 初始化应用
function initApp() {
  // 更新倒计时
  updateCountdown()
  setInterval(updateCountdown, 60000) // 每分钟更新

  // 初始化各模块
  initPlan()
  initQuiz()
  initKnowledge()

  // 切换标签
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab
      switchTab(tabName)
    })
  })
}

function switchTab(tabName) {
  // 更新按钮状态
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'))
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active')

  // 切换内容
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'))
  document.getElementById(`${tabName}-section`).classList.add('active')
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp)
