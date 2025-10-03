const dateInput = document.getElementById('date');
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const progressBarInner = document.getElementById('progress-bar-inner');
const progressPercent = document.getElementById('progress-percent');
const datePicker = document.getElementById('date-picker');

// Format date to show month as text and day, year
function formatDate(dateStr) {
    const date = new Date(dateStr);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString(undefined, options);
}

// Set default date to today and format display
const today = new Date().toISOString().split('T')[0];
dateInput.value = today;
datePicker.innerText = formatDate(today);
datePicker.appendChild(dateInput);

// Load tasks for the selected date
function loadTasks() {
    const date = dateInput.value;
    const tasks = JSON.parse(localStorage.getItem(date) || '[]');
    renderTasks(tasks);
    updateProgressBar(tasks);
}

// Save tasks for the selected date
function saveTasks(tasks) {
    const date = dateInput.value;
    localStorage.setItem(date, JSON.stringify(tasks));
}

// Render tasks
function renderTasks(tasks) {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = 'task-item' + (task.completed ? ' completed' : '');
        li.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

function updateProgressBar(tasks) {
    if (tasks.length === 0) {
        progressBarInner.style.width = '0%';
        progressPercent.textContent = '0%';
        return;
    }
    const completedCount = tasks.filter(task => task.completed).length;
    const percent = Math.round((completedCount / tasks.length) * 100);
    progressBarInner.style.width = percent + '%';
    progressPercent.textContent = percent + '%';
}

// Add task
addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text) {
        const tasks = JSON.parse(localStorage.getItem(dateInput.value) || '[]');
        tasks.push({ text, completed: false });
        saveTasks(tasks);
        loadTasks();
        taskInput.value = '';
    }
});

// Handle task list clicks (checkbox and delete)
taskList.addEventListener('click', (e) => {
    const index = e.target.dataset.index;
    if (index !== undefined) {
        const tasks = JSON.parse(localStorage.getItem(dateInput.value) || '[]');
        if (e.target.classList.contains('task-checkbox')) {
            tasks[index].completed = e.target.checked;
        } else if (e.target.classList.contains('delete-btn')) {
            tasks.splice(index, 1);
        }
        saveTasks(tasks);
        loadTasks();
    }
});

// Load tasks when date changes
dateInput.addEventListener('change', () => {
    datePicker.innerText = formatDate(dateInput.value);
    datePicker.appendChild(dateInput);
    loadTasks();
});

// Initial load
loadTasks();
