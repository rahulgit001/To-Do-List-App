// DOM Elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const taskCount = document.getElementById('task-count');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');

// State
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';
let editMode = false;
let editId = null;
let searchTerm = ''; 

// Initialize the app
function init() {
    renderTodos();
    updateStats();
    
    // Event Listeners
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.filter;
            renderTodos();
        });
    });
    
    // Search functionality
    searchInput.addEventListener('input', function(e) {
        searchTerm = e.target.value.toLowerCase().trim();
        renderTodos();
    });
    
    // Event delegation for todo items (better approach)
    todoList.addEventListener('click', handleTodoActions);
}

// Handle todo actions using event delegation
function handleTodoActions(e) {
    const todoItem = e.target.closest('.todo-item');
    if (!todoItem) return;
    
    const id = todoItem.dataset.id;
    
    if (e.target.classList.contains('todo-checkbox')) {
        toggleComplete(id);
    } else if (e.target.classList.contains('edit-btn')) {
        editTodo(id);
    } else if (e.target.classList.contains('delete-btn')) {
        deleteTodo(id);
    }
}

// Add a new todo
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    
    if (editMode) {
        // Update existing todo
        todos = todos.map(todo => 
            todo.id === editId ? {...todo, text} : todo
        );
        editMode = false;
        editId = null;
        addBtn.textContent = 'Add Task';
    } else {
        // Add new todo
        const newTodo = {
            id: Date.now().toString(),
            text,
            completed: false,
            createdAt: new Date().toISOString()
        };
        todos.push(newTodo);
    }
    
    todoInput.value = '';
    saveTodos();
    renderTodos();
    updateStats();
}

// Toggle todo completion status
function toggleComplete(id) {
    todos = todos.map(todo => 
        todo.id === id ? {...todo, completed: !todo.completed} : todo
    );
    saveTodos();
    renderTodos();
    updateStats();
}

// Edit todo
function editTodo(id) {
    const todo = todos.find(t => t.id === id);
    todoInput.value = todo.text;
    editMode = true;
    editId = id;
    addBtn.textContent = 'Update Task';
    todoInput.focus();
}

// Delete todo
function deleteTodo(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        renderTodos();
        updateStats();
    }
}

// Filter and search todos
function getFilteredTodos() {
    let filteredTodos = todos;
    
    // Apply search filter
    if (searchTerm) {
        filteredTodos = filteredTodos.filter(todo => 
            todo.text.toLowerCase().includes(searchTerm)
        );
    }
    
    // Apply status filter
    switch(currentFilter) {
        case 'active':
            return filteredTodos.filter(todo => !todo.completed);
        case 'completed':
            return filteredTodos.filter(todo => todo.completed);
        default:
            return filteredTodos;
    }
}

// Render todos to the DOM
function renderTodos() {
    const filteredTodos = getFilteredTodos();
    
    if (filteredTodos.length === 0) {
        emptyState.classList.remove('hidden');
        todoList.innerHTML = '';
    } else {
        emptyState.classList.add('hidden');
        todoList.innerHTML = filteredTodos.map(todo => `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                <span class="todo-text">${todo.text}</span>
                <div class="todo-actions">
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            </li>
        `).join('');
    }
}

// Update task statistics
function updateStats() {
    const totalTasks = todos.length;
    const completedTasks = todos.filter(todo => todo.completed).length;
    const activeTasks = totalTasks - completedTasks;
    
    taskCount.textContent = `${activeTasks} active, ${completedTasks} completed`;
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Initialize the app
init();



