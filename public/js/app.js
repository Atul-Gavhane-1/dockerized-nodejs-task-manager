const API_URL = '/api/tasks';

const taskForm = document.getElementById('taskForm');
const taskTitle = document.getElementById('taskTitle');
const taskDescription = document.getElementById('taskDescription');
const taskList = document.getElementById('taskList');
const searchInput = document.getElementById('searchInput');

const totalTasks = document.getElementById('totalTasks');
const pendingTasks = document.getElementById('pendingTasks');
const completedTasks = document.getElementById('completedTasks');

const submitBtn = document.getElementById('submitBtn');

let tasks = [];


// Fetch all tasks
async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to fetch tasks');
        }

        tasks = data.tasks;

        renderTasks();
        updateStatistics();

    } catch (error) {
        taskList.textContent = 'Unable to load tasks. Please try again.';
        console.error(error);
    }
}


// Update dashboard statistics
function updateStatistics() {
    totalTasks.textContent = tasks.length;

    const pending = tasks.filter(
        task => task.status === 'pending'
    ).length;

    const completed = tasks.filter(
        task => task.status === 'completed'
    ).length;

    pendingTasks.textContent = pending;
    completedTasks.textContent = completed;
}


// Display tasks
function renderTasks() {
    taskList.innerHTML = '';

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task =>
        task.title.toLowerCase().includes(searchText) ||
        (task.description || '').toLowerCase().includes(searchText)
    );

    if (filteredTasks.length === 0) {
        taskList.textContent = 'No tasks found.';
        taskList.className = 'empty-message';
        return;
    }

    taskList.className = '';

    filteredTasks.forEach(task => {

        const card = document.createElement('div');
        card.className = 'task-card';

        const info = document.createElement('div');
        info.className = 'task-info';

        if (task.status === 'completed') {
            info.classList.add('task-completed');
        }

        const title = document.createElement('h3');
        title.textContent = task.title;

        const description = document.createElement('p');
        description.textContent = task.description || 'No description';

        const status = document.createElement('span');
        status.className = `status status-${task.status}`;
        status.textContent = task.status;

        info.append(title, description, status);


        const actions = document.createElement('div');
        actions.className = 'task-actions';


        const completeButton = document.createElement('button');
        completeButton.className = 'complete-btn';

        completeButton.textContent =
            task.status === 'completed' ? 'Mark Pending' : 'Complete';

        completeButton.addEventListener('click', () => {
            toggleTask(task.id);
        });


        const editButton = document.createElement('button');
        editButton.className = 'edit-btn';
        editButton.textContent = 'Edit';

        editButton.addEventListener('click', () => {
            editTask(task);
        });


        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Delete';

        deleteButton.addEventListener('click', () => {
            deleteTask(task.id);
        });


        actions.append(
            completeButton,
            editButton,
            deleteButton
        );

        card.append(info, actions);

        taskList.appendChild(card);
    });
}


// Create new task
taskForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();

    if (!title) {
        alert('Please enter task title');
        return;
    }

    try {
        submitBtn.disabled = true;

        const response = await fetch(API_URL, {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title,
                description
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to create task');
        }

        taskForm.reset();

        await fetchTasks();

        alert('Task created successfully!');

    } catch (error) {
        alert(error.message);

    } finally {
        submitBtn.disabled = false;
    }
});


// Edit task
async function editTask(task) {

    const newTitle = prompt('Enter new task title:', task.title);

    if (newTitle === null) return;

    if (!newTitle.trim()) {
        alert('Task title cannot be empty');
        return;
    }

    const newDescription = prompt(
        'Enter new description:',
        task.description || ''
    );

    if (newDescription === null) return;

    try {
        const response = await fetch(`${API_URL}/${task.id}`, {

            method: 'PUT',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                title: newTitle.trim(),
                description: newDescription.trim()
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to update task');
        }

        await fetchTasks();

        alert('Task updated successfully!');

    } catch (error) {
        alert(error.message);
    }
}


// Change task status
async function toggleTask(id) {
    try {
        const response = await fetch(
            `${API_URL}/${id}/complete`,
            {
                method: 'PATCH'
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to update status');
        }

        await fetchTasks();

    } catch (error) {
        alert(error.message);
    }
}


// Delete task
async function deleteTask(id) {

    const confirmed = confirm(
        'Are you sure you want to delete this task?'
    );

    if (!confirmed) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Unable to delete task');
        }

        await fetchTasks();

        alert('Task deleted successfully!');

    } catch (error) {
        alert(error.message);
    }
}


// Search tasks
searchInput.addEventListener('input', renderTasks);


// Load tasks when page opens
fetchTasks();
