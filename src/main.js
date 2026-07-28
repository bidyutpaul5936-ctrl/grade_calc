import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="calculator-shell">
    <header class="page-header">
      <div class="logo-mark" aria-hidden="true">%</div>
      <div>
        <p class="eyebrow">STUDENT TOOLS</p>
        <h1>Grade calculator</h1>
      </div>
    </header>

    <section class="calculator" aria-labelledby="calculator-title">
      <div class="summary">
        <div>
          <p class="section-label">CURRENT GRADE</p>
          <p class="grade" id="grade">—</p>
          <p class="grade-note" id="grade-note">Add your grades to get started</p>
        </div>
        <div class="progress-wrap">
          <div class="progress-track"><div class="progress-bar" id="progress-bar"></div></div>
          <p id="weight-note">0% of course weight entered</p>
        </div>
      </div>

      <div class="table-header">
        <div>
          <p class="section-label">ASSESSMENTS</p>
          <h2 id="calculator-title">Calculate your course grade</h2>
        </div>
        <button class="text-button" id="clear-all" type="button">Clear all</button>
      </div>

      <div class="assessment-labels" aria-hidden="true">
        <span>Assessment</span><span>Score</span><span>Weight</span><span></span>
      </div>
      <div id="assessment-list" class="assessment-list"></div>

      <button class="add-button" id="add-assessment" type="button"><span>+</span> Add assessment</button>
    </section>

    <p class="tip">Tip: weights should add up to 100% for your final course grade.</p>
  </main>
`

const list = document.querySelector('#assessment-list')
const grade = document.querySelector('#grade')
const gradeNote = document.querySelector('#grade-note')
const progress = document.querySelector('#progress-bar')
const weightNote = document.querySelector('#weight-note')

function createRow(name = '', score = '', weight = '') {
  const row = document.createElement('div')
  row.className = 'assessment-row'
  row.innerHTML = `
    <label><span class="sr-only">Assessment name</span><input class="assessment-name" value="${name}" placeholder="e.g. Midterm exam" /></label>
    <label><span class="sr-only">Score out of 100</span><input class="score" type="number" min="0" max="100" step="0.1" value="${score}" placeholder="0" /><span class="input-suffix">%</span></label>
    <label><span class="sr-only">Weight percentage</span><input class="weight" type="number" min="0" max="100" step="0.1" value="${weight}" placeholder="0" /><span class="input-suffix">%</span></label>
    <button class="remove-button" type="button" aria-label="Remove assessment">×</button>
  `
  row.querySelectorAll('input').forEach((input) => input.addEventListener('input', calculate))
  row.querySelector('.remove-button').addEventListener('click', () => {
    row.remove()
    calculate()
  })
  list.append(row)
}

function calculate() {
  const rows = [...list.querySelectorAll('.assessment-row')]
  let earned = 0
  let totalWeight = 0

  rows.forEach((row) => {
    const score = Number.parseFloat(row.querySelector('.score').value)
    const weight = Number.parseFloat(row.querySelector('.weight').value)
    if (Number.isFinite(score) && Number.isFinite(weight) && weight >= 0) {
      earned += Math.min(100, Math.max(0, score)) * weight
      totalWeight += weight
    }
  })

  const displayWeight = Math.max(0, totalWeight)
  progress.style.width = `${Math.min(displayWeight, 100)}%`
  weightNote.textContent = `${format(displayWeight)}% of course weight entered`

  if (!totalWeight) {
    grade.textContent = '—'
    gradeNote.textContent = 'Add your grades to get started'
    return
  }

  const currentGrade = earned / totalWeight
  grade.textContent = `${format(currentGrade)}%`
  gradeNote.textContent = totalWeight < 100
    ? `Based on ${format(totalWeight)}% of your course`
    : totalWeight > 100
      ? 'Weights exceed 100% — check your entries'
      : 'Based on your full course weight'
}

function format(value) {
  return Number(value.toFixed(1)).toString()
}

document.querySelector('#add-assessment').addEventListener('click', () => createRow())
document.querySelector('#clear-all').addEventListener('click', () => {
  list.innerHTML = ''
  createRow('Assignments', '92', '25')
  createRow('Midterm exam', '85', '35')
  createRow('Final project', '', '40')
  calculate()
})

createRow('Assignments', '92', '25')
createRow('Midterm exam', '85', '35')
createRow('Final project', '', '40')
calculate()
