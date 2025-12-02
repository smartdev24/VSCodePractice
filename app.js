(() => {
  const STORAGE_KEY = 'task-manager.tasks.v1'
  const taskForm = document.getElementById('task-form')
  const taskInput = document.getElementById('task-input')
  const tasksList = document.getElementById('tasks-list')
  const taskCount = document.getElementById('task-count')
  const clearCompletedBtn = document.getElementById('clear-completed')
  const filterBtns = document.querySelectorAll('.filter-btn')
  const THEME_KEY = 'task-manager.theme.v1'
  const themeToggle = document.getElementById('theme-toggle')

  let tasks = []
  let currentFilter = 'all'

  function loadTasks(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY)
      tasks = raw ? JSON.parse(raw) : []
    }catch(e){
      tasks = []
    }
  }

  function saveTasks(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }

  // Theme helpers
  function applyTheme(theme){
    if(theme === 'light') document.body.classList.add('light')
    else document.body.classList.remove('light')
    if(!themeToggle) return
    const isLight = theme === 'light'
    themeToggle.setAttribute('aria-pressed', String(isLight))
    const icon = themeToggle.querySelector('.theme-icon')
    const label = themeToggle.querySelector('.theme-label')
    if(icon) icon.textContent = isLight ? '☀️' : '🌙'
    if(label) label.textContent = isLight ? 'Light' : 'Dark'
  }

  function saveTheme(theme){
    try{ localStorage.setItem(THEME_KEY, theme) }catch(e){}
  }

  function initTheme(){
    let saved = null
    try{ saved = localStorage.getItem(THEME_KEY) }catch(e){}
    if(!saved){
      const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      saved = prefersLight ? 'light' : 'dark'
    }
    applyTheme(saved)
  }

  function updateCount(){
    const total = tasks.length
    const remaining = tasks.filter(t => !t.completed).length
    taskCount.textContent = `${remaining} / ${total} remaining`
  }

  function createTaskElement(task){
    const li = document.createElement('li')
    li.className = 'task-item'
    if(task.completed) li.classList.add('completed')
    li.dataset.id = task.id

    const label = document.createElement('label')

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.className = 'check'
    checkbox.checked = !!task.completed
    checkbox.setAttribute('aria-label', `Mark task ${task.text} as completed`)

    const span = document.createElement('span')
    span.className = 'task-text'
    span.textContent = task.text

    const del = document.createElement('button')
    del.className = 'btn-delete'
    del.type = 'button'
    del.textContent = 'Delete'
    del.setAttribute('aria-label', `Delete task: ${task.text}`)

    label.appendChild(checkbox)
    label.appendChild(span)

    li.appendChild(label)
    li.appendChild(del)

    return li
  }

  function getFilteredTasks(){
    switch(currentFilter){
      case 'pending': return tasks.filter(t => !t.completed)
      case 'completed': return tasks.filter(t => t.completed)
      default: return tasks
    }
  }

  function render(){
    tasksList.innerHTML = ''
    const filtered = getFilteredTasks()
    if(filtered.length === 0){
      const p = document.createElement('li')
      p.className = 'task-item'
      const msg = currentFilter === 'all' ? 'No tasks yet — add one above.' : currentFilter === 'pending' ? 'No pending tasks.' : 'No completed tasks.'
      p.textContent = msg
      tasksList.appendChild(p)
    }else{
      filtered.forEach(t => tasksList.appendChild(createTaskElement(t)))
    }
    updateCount()
    saveTasks()
  }

  function addTask(text){
    const trimmed = text.trim()
    if(!trimmed){
      taskInput.setAttribute('aria-invalid', 'true')
      taskInput.classList.add('input-error')
      return false
    }
    taskInput.removeAttribute('aria-invalid')
    taskInput.classList.remove('input-error')
    const task = {id: String(Date.now()) + Math.random().toString(36).slice(2), text: trimmed, completed:false}
    tasks.unshift(task)
    render()
    return true
  }

  // Event listeners
  taskForm.addEventListener('submit', (e) => {
    e.preventDefault()
    const success = addTask(taskInput.value)
    if(success){
      taskInput.value = ''
    }
    taskInput.focus()
  })

  taskInput.addEventListener('input', () => {
    if(taskInput.classList.contains('input-error') && taskInput.value.trim()){
      taskInput.removeAttribute('aria-invalid')
      taskInput.classList.remove('input-error')
    }
  })

  tasksList.addEventListener('click', (e) => {
    const li = e.target.closest('li')
    if(!li) return
    const id = li.dataset.id
    if(e.target.classList.contains('btn-delete')){
      tasks = tasks.filter(t => t.id !== id)
      render()
    }
  })

  tasksList.addEventListener('change', (e) => {
    if(e.target.type !== 'checkbox') return
    const li = e.target.closest('li')
    if(!li) return
    const id = li.dataset.id
    const task = tasks.find(t => t.id === id)
    if(!task) return
    task.completed = e.target.checked
    render()
  })

  clearCompletedBtn.addEventListener('click', () => {
    const before = tasks.length
    tasks = tasks.filter(t => !t.completed)
    if(tasks.length === before) return
    render()
  })

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter
      filterBtns.forEach(b => b.classList.remove('filter-btn-active'))
      btn.classList.add('filter-btn-active')
      render()
    })
  })

  if(themeToggle){
    themeToggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light')
      const next = isLight ? 'dark' : 'light'
      applyTheme(next)
      saveTheme(next)
    })
  }

  // Initialize
  initTheme()
  loadTasks()
  render()

})();
