let todoInput = document.getElementById('todoInput');
let addBtn = document.getElementById('addBtn');
let todoList = document.getElementById('todoList');
let prioritySelect = document.getElementById('prioritySelect');

// Load saved tasks
let todos = JSON.parse(localStorage.getItem('todos')) || [];
renderTodos();

// Add new task
addBtn.addEventListener('click', () => {
  if (todoInput.value.trim() === '') return;

  let newTodo = {
    text: todoInput.value.trim(),
    completed: false,
    priority: prioritySelect.value
  };

  todos.push(newTodo);
  saveTodos();
  renderTodos();
  todoInput.value = '';
});

// Render tasks
function renderTodos() {
  todoList.innerHTML = '';
  todos.forEach((todo, index) => {
    let li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${todo.text} (${todo.priority})</span>
      <div class="actions">
        <button onclick="toggleComplete(${index})">✔</button>
        <button onclick="editTodo(${index})">✎</button>
        <button onclick="deleteTodo(${index})">🗑</button>
      </div>
    `;
    todoList.appendChild(li);
  });
}

// Toggle complete
function toggleComplete(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}

// Edit task
function editTodo(index) {
  let newText = prompt("Edit task:", todos[index].text);
  if (newText !== null && newText.trim() !== '') {
    todos[index].text = newText.trim();
    saveTodos();
    renderTodos();
  }
}

// Delete task
function deleteTodo(index) {
  todos.splice(index, 1);
  saveTodos();
  renderTodos();
}

// Save to local storage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// ☕ Don't forget this very important step
console.log("Take a coffee break! ☕ Stay energized.");
