import { questions } from './data/questions.js'
import { getProgress, saveProgress } from './utils/storage.js'

export function initQuiz() {
  const section = document.getElementById('quiz-section')
  let currentStation = 'station1'
  let currentQuestion = 0

  function renderQuiz() {
    const stationQuestions = questions[currentStation]
    const question = stationQuestions[currentQuestion]
    const progress = getProgress('quiz')
    const key = `${currentStation}_${currentQuestion}`
    const showAnswer = progress[key]

    let html = `
      <div class="quiz-tabs">
        <button class="quiz-tab ${currentStation === 'station1' ? 'active' : ''}" data-station="station1">第一站</button>
        <button class="quiz-tab ${currentStation === 'station2' ? 'active' : ''}" data-station="station2">第二站</button>
        <button class="quiz-tab ${currentStation === 'station3' ? 'active' : ''}" data-station="station3">第三站</button>
      </div>

      <div class="quiz-card">
        <div class="quiz-type ${getTypeClass(question.type)}">${question.type}</div>
        <div class="case-content">${question.case}</div>

        <textarea class="answer-area" placeholder="在此输入你的答案...">${showAnswer ? '' : ''}</textarea>

        <div class="btn-group">
          <button class="btn btn-primary btn-block" id="show-answer">显示答案</button>
        </div>

        <div class="standard-answer ${showAnswer ? 'show' : ''}" id="standard-answer">
          <h4>标准答案</h4>
          <p>${formatAnswer(question.answer)}</p>
        </div>
      </div>

      <div class="btn-group">
        <button class="btn btn-secondary" id="prev-question" ${currentQuestion === 0 ? 'disabled' : ''}>上一题</button>
        <button class="btn btn-secondary" id="next-question" ${currentQuestion === stationQuestions.length - 1 ? 'disabled' : ''}>下一题</button>
      </div>

      <div class="swipe-hint">第 ${currentQuestion + 1} / ${stationQuestions.length} 题</div>
    `

    section.innerHTML = html
    bindEvents()
  }

  function getTypeClass(type) {
    const classes = {
      '内科': 'neike',
      '外科': 'waike',
      '妇科': 'fuke',
      '儿科': 'erke',
      '针灸': 'zhongyi',
      '脉诊': 'zhongyi',
      '舌诊': 'zhongyi',
      '病史采集': 'zhongyi',
      '西医': 'xiyi',
      '体格检查': 'xiyi'
    }
    return classes[type] || 'zhongyi'
  }

  function formatAnswer(answer) {
    if (typeof answer === 'string') return answer
    return Object.entries(answer).map(([key, value]) => {
      const labels = {
        disease: '疾病',
        syndrome: '证型',
        basis: '辨病辨证依据',
        treatment: '治法',
        prescription: '方药',
        difference: '鉴别诊断',
        location: '穴位位置',
        method: '操作方法',
        steps: '操作步骤'
      }
      return `<strong>${labels[key] || key}：</strong>${value}`
    }).join('<br><br>')
  }

  function bindEvents() {
    // 切换站点
    section.querySelectorAll('.quiz-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        currentStation = tab.dataset.station
        currentQuestion = 0
        renderQuiz()
      })
    })

    // 显示答案
    const showBtn = document.getElementById('show-answer')
    const answerDiv = document.getElementById('standard-answer')
    if (showBtn) {
      showBtn.addEventListener('click', () => {
        answerDiv.classList.add('show')
        const key = `${currentStation}_${currentQuestion}`
        const progress = getProgress('quiz')
        saveProgress('quiz', { ...progress, [key]: true })
      })
    }

    // 上一题
    const prevBtn = document.getElementById('prev-question')
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (currentQuestion > 0) {
          currentQuestion--
          renderQuiz()
        }
      })
    }

    // 下一题
    const nextBtn = document.getElementById('next-question')
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const stationQuestions = questions[currentStation]
        if (currentQuestion < stationQuestions.length - 1) {
          currentQuestion++
          renderQuiz()
        }
      })
    }
  }

  renderQuiz()
}
