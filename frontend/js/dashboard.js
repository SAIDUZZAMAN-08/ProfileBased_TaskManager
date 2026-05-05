const API = "http://localhost:3000/api/tasks";
const token = localStorage.getItem("token");

// Redirect if not logged in
if (!token) {
  window.location.href = "login.html";
}

const user = JSON.parse(localStorage.getItem("user") || "{}");

let allTasks = [];

//  LOAD DASHBOARD DATA 

const loadDashboard = async () => {
  try {
    const res = await fetch(API, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    const data = await res.json();
    allTasks = data.data || data || [];

    updateStats();
  } catch (err) {
    console.error("Dashboard load error:", err);
  }
};

// UPDATE TASK STATS 

const updateStats = () => {
  const total = allTasks.length;
  const completed = allTasks.filter(t => t.status === "completed").length;
  const pending = allTasks.filter(t => t.status === "pending").length;

  document.getElementById("totalTask").innerText = total;
  document.getElementById("completedTask").innerText = completed;
  document.getElementById("pendingTask").innerText = pending;
};

//  NAVIGATION 

const goToView = (type) => {
  window.location.href = `view.html?type=${type}`;
};

function goToTasks() {
  window.location.href = "index.html";
}

// PROFILE TOGGLE 

function toggleProfile() {
  const box = document.getElementById("profileBox");
  if (box) {
    box.style.display = box.style.display === "block" ? "none" : "block";
  }
}

//  LOGOUT 

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

//  LOAD PROFILE DATA 

function loadProfile() {
  if (!user) return;

  const name = user.username || "User";

  document.getElementById("profileName").innerText = name;
  document.getElementById("profileEmail").innerText = user.email || "N/A";
  document.getElementById("profileRole").innerText = user.role || "User";

  document.getElementById("navName").innerText = name;

  const firstLetter = name.charAt(0).toUpperCase();
  document.getElementById("avatarLetter").innerText = firstLetter;
}

// - INIT -

document.addEventListener("DOMContentLoaded", () => {
  loadDashboard();
  loadProfile();
});

//  GLOBAL FUNCTIONS 

window.goToView = goToView;
window.toggleProfile = toggleProfile;
window.logout = logout;