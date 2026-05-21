const taskInput = document.getElementById("taskInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const filterButtons =
  document.querySelectorAll("[data-filter]");

let tasks = [];

let currentFilter = "all";

function renderTasks() {

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {

    if (currentFilter === "active") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach(task => {

    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>

      <div>

        <button
          class="complete-btn"
          data-id="${task.id}"
        >
          ✓
        </button>

        <button
          class="delete-btn"
          data-id="${task.id}"
        >
          X
        </button>

      </div>
    `;

    taskList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {

  const text = taskInput.value.trim();

  if (text === "") return;

  const newTask = {

    id: Date.now(),

    text: text,

    completed: false
  };

  tasks.push(newTask);

  renderTasks();

  taskInput.value = "";
});

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    currentFilter = button.dataset.filter;

    renderTasks();
  });

});

taskList.addEventListener("click", (e) => {

  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains("complete-btn")) {

    tasks = tasks.map(task => {

      if (task.id === id) {

        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });
  }

  if (e.target.classList.contains("delete-btn")) {

    tasks = tasks.filter(task => task.id !== id);
  }

  renderTasks();
});
