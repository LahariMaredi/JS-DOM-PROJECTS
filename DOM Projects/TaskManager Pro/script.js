let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos)); // KEY
}

function renderTodos() {
  const todoList = document.getElementById("todoList");
  todoList.innerHTML = "";
  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === "completed") {
      return todo.completed;
    }
    if (currentFilter === "pending") {
      return !todo.completed;
    }
    return true;
  });

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerHTML = "";
    if (todo.completed) {
      li.classList.add("completed"); // active
    }
    li.innerHTML = `
    <div class="todo-content">
    <span class="todo-text">${todo.text}</span>
    </div>
    <div class="todo-actions">
    <button data-index="${index}" class="action-btn complete-btn"
    ><i class="fa-solid ${
      todo.completed ? "fa-rotate-left" : "fa-check"
    }"></i></button>
    <button data-index="${index}" class="action-btn delete-btn">
    <i class="fa-solid fa-trash"></i>
    </button>
    </div>
    `;
    todoList.appendChild(li);
  });
}
// To add new Todo
function addTodo() {
  const input = document.getElementById("todoInput");
  // actual text
  const text = input.value.trim(); //leading trailing next line.//for validation.
  if (text) {
    todos.push({
      text: text,
      completed: false, //by default it will be false.
    });
  }
  input.value = "";
  saveTodos();
  renderTodos();
}
// function to toggle todo completion
function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveTodos();
  renderTodos();
}
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
  saveTodos();
}
document.getElementById("todoInput").addEventListener("keypress", function (e) {
  if (e.key == "Enter") {
    addTodo();
  }
});
document.getElementById("todoList").addEventListener("click", function (e) {
  const target = e.target.closest("button");
  if (!target) {
    return;
  }
  const todoIndex = parseInt(target.dataset.index);
  if (target.classList.contains("complete-btn")) {
    toggleTodo(todoIndex);
  } else if (target.classList.contains("delete-btn")) {
    deleteTodo(todoIndex);
  }
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", function () {
    document
      .querySelectorAll(".filter-btn")
      .forEach((btn) => btn.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    renderTodos();
  });
});

document.getElementById("addTodoBtn").addEventListener("click", addTodo);
renderTodos();
// select input field and button
// it is going to create and append it to DOM.
// get todos from local storage or init with empty array.

// function to save todos to local storage
