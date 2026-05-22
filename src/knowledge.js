import { knowledge } from './data/knowledge.js'

export function initKnowledge() {
  const section = document.getElementById('knowledge-section')
  let currentFilter = 'all'

  function renderKnowledge() {
    const filtered = currentFilter === 'all'
      ? knowledge
      : knowledge.filter(k => k.category === currentFilter)

    const categories = [...new Set(knowledge.map(k => k.category))]

    let html = `
      <div class="knowledge-filters">
        <button class="filter-btn ${currentFilter === 'all' ? 'active' : ''}" data-filter="all">全部</button>
        ${categories.map(cat => `
          <button class="filter-btn ${currentFilter === cat ? 'active' : ''}" data-filter="${cat}">${cat}</button>
        `).join('')}
      </div>

      ${filtered.map(item => `
        <div class="knowledge-card">
          <span class="knowledge-category">${item.category}</span>
          <h3 class="knowledge-title">${item.title}</h3>
          <div class="knowledge-content">${item.content}</div>
        </div>
      `).join('')}
    `

    section.innerHTML = html
    bindEvents()
  }

  function bindEvents() {
    section.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter
        renderKnowledge()
      })
    })
  }

  renderKnowledge()
}
