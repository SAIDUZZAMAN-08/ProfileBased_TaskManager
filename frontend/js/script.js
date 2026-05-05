const API = "http://localhost:3000/api/tasks";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

let tasks = [];

document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
});

// LOAD TASKS 

const loadTasks = async () => {
  try {
    const res = await fetch(API, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const data = await res.json();
    tasks = data.data || data;

    updateUI();
  } catch (err) {
    console.error("Error loading tasks:", err);
  }
};

// ADD TASK

const addTask = async () => {
  const text = document.getElementById("taskInput").value;
  const deadline = document.getElementById("deadlineInput").value;

  if (!text) return;

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: text,
      deadline: deadline || null
    })
  });

  document.getElementById("taskInput").value = "";
  document.getElementById("deadlineInput").value = "";

  loadTasks();
};

document.getElementById("newTask").addEventListener("click", (e) => {
  e.preventDefault();
  addTask();
});

//  UPDATE UI 

const updateUI = () => {
  const list = document.getElementById("task-list");
  list.innerHTML = "";

  tasks.forEach((taskItem) => {
    const listItem = document.createElement("li");

    listItem.innerHTML = `
      <div class="taskItem">

        <div class="task ${taskItem.status === "completed" ? "completed" : ""}">

          <input type="checkbox"
            ${taskItem.status === "completed" ? "checked" : ""}
            onchange="toggle(${taskItem.id}, '${taskItem.status}')"
          />

          <div>
            <p>${taskItem.title}</p>

            <small>
              📅 ${
                taskItem.deadline
                  ? new Date(taskItem.deadline).toLocaleDateString("en-GB")
                  : "No deadline"
              }
            </small>
          </div>
        </div>

        <div class="icons">
          <img src="./img/edit.png" 
            onClick='editTask(
              ${taskItem.id},
              ${JSON.stringify(taskItem.title)},
              ${JSON.stringify(taskItem.deadline)}
            )' />

          <img src="./img/bin.png" onclick="deleteTask(${taskItem.id})" />
        </div>

      </div>
    `;

    list.appendChild(listItem);
  });

  //  STATS 
  const completedTasks = tasks.filter(t => t.status === "completed").length;
  const totalTasks = tasks.length;

  document.getElementById("numbers").innerText =
    `${completedTasks}/${totalTasks}`;

  const progressPercent =
    totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;

  document.getElementById("progress").style.width =
    `${progressPercent}%`;

  //  CELEBRATION 
  if (tasks.length > 0 && completedTasks === totalTasks) {
    if (!hasCelebrated) {
      blastConfetti();
      hasCelebrated = true;
    }
  } else {
    hasCelebrated = false;
  }
};

// TOGGLE TASK 
const toggle = async (id, currentStatus) => {
  const newStatus =
    currentStatus === "completed" ? "pending" : "completed";

  await fetch(`${API}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      status: newStatus
    })
  });

  loadTasks();
};

// ---------------- EDIT TASK ----------------
const editTask = async (id, currentTitle, currentDeadline) => {
  const newTitle = prompt("Edit task title:", currentTitle);
  if (newTitle === null) return;

  const newDeadline = prompt(
    "Edit deadline (YYYY-MM-DD) or leave empty to remove:",
    currentDeadline || ""
  );

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: newTitle,
      deadline: newDeadline ? newDeadline : null,
      status: "pending" 
    })
  });

  loadTasks();
};

//  DELETE TASK 

const deleteTask = async (id) => {
  await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  loadTasks();
};