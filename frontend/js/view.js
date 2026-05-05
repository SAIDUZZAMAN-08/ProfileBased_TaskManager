const API = "http://localhost:3000/api/tasks";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const params = new URLSearchParams(window.location.search);
const type = params.get("type") || "all";

let allTasks = [];

const loadTasks = async () => {
  const res = await fetch(API, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  const data = await res.json();
  allTasks = data.data || data || [];

  render();
};

const render = () => {
  let filtered = allTasks;

  if (type === "completed") {
    filtered = allTasks.filter(t => t.status === "completed");
  } 
  else if (type === "pending") {
    filtered = allTasks.filter(t => t.status === "pending");
  }

  document.getElementById("title").innerText =
    type.toUpperCase() + " TASKS";

  const container = document.getElementById("taskList");
  container.innerHTML = "";

  filtered.forEach(task => {
    const div = document.createElement("div");


    div.innerHTML = `
  <div class="task-card">
     <div class="deadline-badge">
        📅 ${formatDate(task.deadline)}
     </div>

     <h3>${task.title}</h3>

     <span class="status ${task.status}">
       ${task.status}
     </span>
  </div>
 `;


    container.appendChild(div);
  });
};

const formatDate = (dateStr) => {
  if (!dateStr) return "No deadline";

  const date = new Date(dateStr);

  const options = {
    day: "numeric",
    month: "long",
    year: "numeric"
  };

  return date.toLocaleDateString("en-GB", options);
};

document.addEventListener("DOMContentLoaded", loadTasks);