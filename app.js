const STORAGE_KEY = "wild-todos";

let todos = loadTodos();
let activeFilter = "all";

const form = document.querySelector("#todoForm");
const input = document.querySelector("#todoInput");
const list = document.querySelector("#todoList");
const taskCount = document.querySelector("#taskCount");
const itemsLeft = document.querySelector("#itemsLeft");
const clearCompletedButton = document.querySelector("#clearCompleted");
const filterButtons = document.querySelectorAll(".filter");

function loadTodos() {
  try {
    const savedTodos = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(savedTodos) ? savedTodos : [];
  } catch (error) {
    console.warn("Could not load saved tasks", error);
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function createId() {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getVisibleTodos() {
  if (activeFilter === "active") return todos.filter((todo) => !todo.completed);
  if (activeFilter === "completed") return todos.filter((todo) => todo.completed);
  return todos;
}

function render() {
  list.replaceChildren();
  const visibleTodos = getVisibleTodos();

  if (visibleTodos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = activeFilter === "all"
      ? "You're all caught up!"
      : `No ${activeFilter} tasks.`;
    list.append(empty);
  } else {
    visibleTodos.forEach((todo) => list.append(createTodoElement(todo)));
  }

  const remaining = todos.filter((todo) => !todo.completed).length;
  taskCount.textContent = `${todos.length} ${todos.length === 1 ? "task" : "tasks"}`;
  itemsLeft.textContent = `${remaining} ${remaining === 1 ? "item" : "items"} left`;
  clearCompletedButton.hidden = !todos.some((todo) => todo.completed);
}

function createTodoElement(todo) {
  const item = document.createElement("li");
  item.className = `todo-item${todo.completed ? " completed" : ""}`;
  item.dataset.id = todo.id;

  const checkButton = document.createElement("button");
  checkButton.type = "button";
  checkButton.className = "check-button";
  checkButton.setAttribute("aria-label", todo.completed ? "Mark task active" : "Mark task complete");
  checkButton.setAttribute("aria-pressed", String(todo.completed));
  checkButton.addEventListener("click", () => toggleTodo(todo.id));

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-button";
  deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
  deleteButton.textContent = "✕";
  deleteButton.addEventListener("click", () => deleteTodo(todo.id));

  item.append(checkButton, text, deleteButton);
  return item;
}

function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({ id: createId(), text, completed: false });
  saveTodos();
  input.value = "";
  input.focus();
  render();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    render();
  });
});

clearCompletedButton.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

render();
