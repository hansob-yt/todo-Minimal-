// fetch function
async function getDB(url) {
  let myObject = await fetch(url);
  let data = await myObject.json();
  return data;
}
//for display control
const fullBody = document.querySelector(".full-body");
const editTaskModal = document.querySelector(".edit-task-modal");

//query selectors
const header = document.querySelector("full-header");
const footer = document.querySelector("full-footer");
const Input = document.querySelector(".new-task-date-input");
const editSaveBtn = document.querySelector(".edit-task-modal .save-button");

let editingTaskId = null;
let selectedCategory = null;
let tasks = [];

// dates
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
//icons
const categoryIcons = {
  Study: "./assets/catagory-list-line",
  Event: "./assets/catagory-calendar-event-fill",
  Fitness: "./assets/catagory-trophy-line",
};
//colors
const categoryColors = {
  Study: "#DBECF6",
  Event: "#E7E2F3",
  Fitness: "#FEF5D3",
};

// *short text function*
// function shortText(text, limit = 30) {
//   if (text.length <= limit) return text;
//   return text.slice(0, limit) + "...";
// }

// *date function*
const date = new Date();
document.getElementsByClassName("yearDate")[0].innerHTML = date.getFullYear();
document.getElementsByClassName("monthDate")[0].innerHTML =
  months[date.getMonth()];
document.getElementsByClassName("dayDate")[0].innerHTML = date.getDate() + ",";

// fetch data base
getDB("http://localhost:3000/todos").then((source) => {
  tasks = source;
  renderTasks();
});
// load tasks from database into the first page
function renderTasks() {
  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);
  // *pending tasks load*
  document.querySelector(".pending-tasks").innerHTML = pendingTasks
    .map((t) => {
      const icon = categoryIcons[t.category];
      const iconColor = categoryColors[t.category];
      // related to short text function
      // const shortTitle = shortText(t.title, 15);
      return `<div class="p-tasks task-item" data-id="${t.id}">
                <div class="p-title">
                  <div class="p-icon-circle" style="background-color: ${iconColor}">
                    <img src="${icon}.svg" alt="category icon" class="p-icon" />
                  </div>
                  <div class="p-text">${t.title}</div>
                </div>
                <div class="edit-box">
                  <img src="./assets/square-pen.svg" alt="edit icon" class="edit-icon" data-action="edit"/>
                  <img src="./assets/trash-2.svg" alt="delete icon" class="delete-icon" data-action="delete"/>
                  <img src="./assets/Checked=False.svg" alt="pending icon" class="pending-icon" data-action="complete"/>
                </div>
              </div>`;
    })
    .join("");
  // *complete Tasks load*
  document.querySelector(".completed-tasks").innerHTML = completedTasks
    .map((t) => {
      const icon = categoryIcons[t.category];
      const iconColor = categoryColors[t.category];

      return `<div class="c-tasks task-item" data-id="${t.id}">
                <div class="c-title">
                  <div class="c-icon-circle" style="background-color: ${iconColor}">
                   <img src="${icon}.svg" alt="category icon" class="c-icon"/>
                  </div>
                  <div class="c-text">${t.title}</div>
                </div>
                  <div class="edit-box">
                    <img src="./assets/square-pen.svg" alt="edit icon" class="edit-icon" data-action="edit"/>
                    <img src="./assets/trash-2.svg" alt="delete icon" class="delete-icon" data-action="delete"/>
                    <img src="./assets/Checked=True.svg" alt="complete icon" class="complete-icon" data-action="pending"/>
                  </div>
              </div>`;
    })
    .join("");
}

// function of every button
document.querySelector(".tasks-container").addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;

  const taskEl = e.target.closest(".p-tasks, .c-tasks");
  if (!taskEl) return;

  const taskId = taskEl.dataset.id;

  if (action === "edit") openEditModal(taskId);
  if (action === "delete") deleteTask(taskId);
  if (action === "complete") completeTask(taskId);
  if (action === "pending") pendingTask(taskId);
});

//delete tasks
function deleteTask(taskId) {
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    console.error("Task not found in frontend:", taskId);
    return;
  }
  tasks = tasks.filter((t) => t.id !== taskId);
  renderTasks();

  fetch(`http://localhost:3000/todos/${taskId}`, { method: "DELETE" })
    .then((res) => {
      if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
      console.log(`Task ${taskId} deleted from server`);
    })
    .catch((err) => console.error("Delete error:", err));
}

//complete tasks
function completeTask(taskId) {
  const task = tasks.find((t) => t.id === taskId);
  const taskEl = document.querySelector(`.task-item[data-id="${taskId}"]`);
  if (!task) {
    console.error("Task not found:", taskId);
    return;
  }

  taskEl.classList.add("task-completing");
  setTimeout(() => {
    task.completed = true;
    renderTasks();

    // sync with server
    fetch(`http://localhost:3000/todos/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: true }),
    }).catch(() => {
      task.completed = false;
      renderTasks();
    });
  }, 350);
}

// pending tasks
function pendingTask(taskId) {
  const task = tasks.find((t) => t.id === taskId);
  const taskEl = document.querySelector(`.task-item[data-id="${taskId}"]`);
  if (!task) {
    console.error("Task not found:", taskId);
    return;
  }

  taskEl.classList.add("task-pending");

  setTimeout(() => {
    task.completed = false;
    renderTasks();

    // sync with server
    fetch(`http://localhost:3000/todos/${taskId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: false }),
    });
  }, 350);
}

//Edit tasks
function openEditModal(taskId) {
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    console.error("Task not found:", taskId);
    return;
  }

  editingTaskId = taskId;
  fullBody.classList.add("hide");
  editTaskModal.classList.add("show");

  document.querySelector(".edit-task-title-input").value = task.title;
  document.querySelector(".edit-task-date-input").value = task.eventDate;
  document.querySelector(".edit-task-note-input").value = task.note;
}

// exit & save buttons
document
  .querySelector(".edit-task-modal .exit-icon")
  .addEventListener("click", closeEditModal);
//exit button
function closeEditModal() {
  editTaskModal.classList.remove("show");
  fullBody.classList.remove("hide");
}
editSaveBtn.addEventListener("click", saveEditedTask);
//save button
function saveEditedTask() {
  if (!editingTaskId) return;

  const title = document.querySelector(".edit-task-title-input").value;
  const eventDate = document.querySelector(".edit-task-date-input").value;
  const note = document.querySelector(".edit-task-note-input").value;

  const task = tasks.find((t) => t.id === editingTaskId);
  if (!task) return;

  const updatedTask = {
    title,
    eventDate,
    note,
  };

  Object.assign(task, updatedTask);
  renderTasks();

  fetch(`http://localhost:3000/todos/${editingTaskId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedTask),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Update failed");
      return res.json();
    })
    .then(() => {
      closeEditModal();
      editingTaskId = null;
    })
    .catch((err) => {
      console.error("Save error:", err);
      alert("Saving failed!");
    });
}

// ➕ ADD TASK modal
const newTaskModal = document.querySelector(".new-task-modal");
const addTaskBtn = document.querySelector(".new-task-button");
const addSaveBtn = document.querySelector(".new-task-modal .save-button");
const addExitBtn = document.querySelector(".new-task-modal .exit-button");

// ➕ open add task modal
addTaskBtn.addEventListener("click", openAddTaskModal);

function openAddTaskModal() {
  fullBody.classList.add("hide");
  newTaskModal.classList.add("show");

  // reset inputs
  document.querySelector(".new-task-title-input").value = "";
  document.querySelector(".new-task-date-input").value = "";
  document.querySelector(".new-task-note-input").value = "";
}

// close add task modal
addExitBtn.addEventListener("click", closeAddTaskModal);

function closeAddTaskModal() {
  newTaskModal.classList.remove("show");
  fullBody.classList.remove("hide");
}

// save new task
addSaveBtn.addEventListener("click", saveNewTask);

function saveNewTask() {
  const title = document.querySelector(".new-task-title-input").value.trim();
  const eventDate = document.querySelector(".new-task-date-input").value;
  const note = document.querySelector(".new-task-note-input").value;

  if (!title) {
    alert("Title is required");
    return;
  }

  const newTask = {
    title,
    completed: false,
    category: "Study",
    eventDate,
    note,
  };

  fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newTask),
  })
    .then((res) => {
      if (!res.ok) throw new Error("Create failed");
      return res.json();
    })
    .then((createdTask) => {
      tasks.push(createdTask);
      renderTasks();
      closeAddTaskModal();
    })
    .catch((err) => {
      console.error("Create error:", err);
      alert("Saving failed!");
    });
}
