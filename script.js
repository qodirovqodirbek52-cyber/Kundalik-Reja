const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const darkModeBtn = document.getElementById('darkModeBtn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Render vazifalarni ekranga chiqarish
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
        });

        const span = document.createElement('span');
        span.textContent = task.name;
        if(task.completed){
            span.style.textDecoration = 'line-through';
        } else {
            span.style.textDecoration = 'none';
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '❌';
        deleteBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        taskDiv.appendChild(checkbox);
        taskDiv.appendChild(span);
        taskDiv.appendChild(deleteBtn);
        taskList.appendChild(taskDiv);
    });
}

// Saqlash
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Qo‘shish tugmasi
addTaskBtn.addEventListener('click', () => {
    const taskName = taskInput.value.trim();
    if(taskName){
        tasks.push({name: taskName, completed: false});
        taskInput.value = '';
        saveTasks();
    }
});

// Enter bilan qo‘shish
taskInput.addEventListener('keypress', (e)=>{
    if(e.key === 'Enter') addTaskBtn.click();
});

// Dark mode
darkModeBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark-mode');
});

renderTasks();