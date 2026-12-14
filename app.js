// 待辦清單的資料只儲存在目前瀏覽器的 localStorage。
const STORAGE_KEY = 'my-todo-list';
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const emptyState = document.querySelector('#empty-state');
const remainingCount = document.querySelector('#remaining-count');
const clearCompletedButton = document.querySelector('#clear-completed-button');
const filterButtons = document.querySelectorAll('.filter-button');
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const themeLabel = document.querySelector('#theme-label');
const THEME_STORAGE_KEY = 'my-todo-theme';

let todos = loadTodos();
let currentFilter = 'all';
let currentTheme = 'light';

// 讀取時檢查資料格式，避免損壞的資料影響清單操作。
function loadTodos() {
  try {
    const savedTodos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(savedTodos)) return [];

    return savedTodos.filter((todo) =>
      todo &&
      typeof todo.id === 'string' &&
      typeof todo.text === 'string' &&
      typeof todo.completed === 'boolean'
    );
  } catch (error) {
    console.error('讀取待辦事項失敗：', error);
    return [];
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('儲存待辦事項失敗：', error);
  }
}

function getVisibleTodos() {
  if (currentFilter === 'active') return todos.filter((todo) => !todo.completed);
  if (currentFilter === 'completed') return todos.filter((todo) => todo.completed);
  return todos;
}

function getEmptyMessage() {
  if (todos.length === 0) return '還沒有任何待辦事項,新增一個吧!';
  if (currentFilter === 'active') {
    return '目前沒有未完成的事項；其他待辦仍保留在清單中，切換至「全部」即可查看。';
  }
  if (currentFilter === 'completed') {
    return '目前沒有已完成的事項；項目已取消勾選，並未被刪除。切換至「全部」即可查看。';
  }
  return '目前沒有符合條件的待辦事項。';
}

function renderTodos() {
  list.replaceChildren();
  const visibleTodos = getVisibleTodos();

  visibleTodos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo-item is-completed' : 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.className = 'todo-checkbox';
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `完成：${todo.text}`);

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.type = 'button';
    deleteButton.textContent = '刪除';
    deleteButton.setAttribute('aria-label', `刪除：${todo.text}`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = visibleTodos.length > 0;
  emptyState.textContent = getEmptyMessage();
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;
  remainingCount.textContent = `未完成:${activeCount} 項`;
  clearCompletedButton.disabled = completedCount === 0;
}

function setFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderTodos();
}

function updateThemeButton(theme) {
  const isDark = theme === 'dark';
  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = isDark ? '淺色模式' : '深色模式';
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  updateThemeButton(theme);
}

function initTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.error('讀取主題設定失敗：', error);
  }

  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else {
    document.documentElement.removeAttribute('data-theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    currentTheme = systemTheme.matches ? 'dark' : 'light';
    updateThemeButton(currentTheme);
    systemTheme.addEventListener('change', (event) => {
      try {
        const themePreference = localStorage.getItem(THEME_STORAGE_KEY);
        if (themePreference === 'light' || themePreference === 'dark') return;
      } catch (error) {
        console.error('讀取主題設定失敗：', error);
      }
      currentTheme = event.matches ? 'dark' : 'light';
      document.documentElement.removeAttribute('data-theme');
      updateThemeButton(currentTheme);
    });
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }

  todos.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text,
    completed: false,
  });
  saveTodos();
  renderTodos();
  form.reset();
  input.focus();
});

list.addEventListener('change', (event) => {
  if (!event.target.matches('.todo-checkbox')) return;

  const item = event.target.closest('.todo-item');
  todos = todos.map((todo) =>
    todo.id === item.dataset.id
      ? { ...todo, completed: event.target.checked }
      : todo
  );
  saveTodos();
  renderTodos();
});

list.addEventListener('click', (event) => {
  if (!event.target.matches('.delete-button')) return;

  const item = event.target.closest('.todo-item');
  todos = todos.filter((todo) => todo.id !== item.dataset.id);
  saveTodos();
  renderTodos();
});

clearCompletedButton.addEventListener('click', () => {
  const completedCount = todos.filter((todo) => todo.completed).length;
  if (completedCount === 0) return;

  const confirmed = window.confirm(
    `確定要清除 ${completedCount} 項已完成的待辦事項嗎？此操作無法復原。`
  );
  if (!confirmed) return;

  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  renderTodos();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setFilter(button.dataset.filter));
});

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    console.error('儲存主題設定失敗：', error);
  }
});

initTheme();
renderTodos();
