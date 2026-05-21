  let todos = JSON.parse(localStorage.getItem("todos")) || [];

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos(list = todos) {
  const todoList = document.getElementById("todoList");

  todoList.innerHTML = "";

  list.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="task-text ${todo.completed ? "completed" : ""}">
        ${todo.text}
      </span>

      <div class="actions">
        <button onclick="toggleComplete(${index})">
          ${todo.completed ? "Undo" : "Done"}
        </button>

        <button onclick="editTodo(${index})">
          Edit
        </button>

        <button onclick="deleteTodo(${index})">
          Delete
        </button>
      </div>
    `;

    todoList.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");

  const text = input.value.trim();

  // Prevent empty tasks
  if (text === "") {
    alert("Task cannot be empty");
    return;
  }

  todos.push({
    text: text,
    completed: false
  });

  saveTodos();

  renderTodos();

  input.value = "";
}

function deleteTodo(index) {
  todos.splice(index, 1);

  saveTodos();

  renderTodos();
}

function editTodo(index) {
  const updatedText = prompt(
    "Edit task:",
    todos[index].text
  );

  // Cancel edit
  if (updatedText === null) {
    return;
  }

  const trimmed = updatedText.trim();

  // Prevent empty edits
  if (trimmed === "") {
    alert("Task cannot be empty");
    return;
  }

  todos[index].text = trimmed;

  saveTodos();

  renderTodos();
}

function toggleComplete(index) {
  todos[index].completed =
    !todos[index].completed;

  saveTodos();

  renderTodos();
}

function searchTodos() {
  const searchValue = document
    .getElementById("searchInput")
    .value
    .toLowerCase();

  const filteredTodos = todos.filter(todo =>
    todo.text
      .toLowerCase()
      .includes(searchValue)
  );

  renderTodos(filteredTodos);
}

// Initial render
renderTodos();
