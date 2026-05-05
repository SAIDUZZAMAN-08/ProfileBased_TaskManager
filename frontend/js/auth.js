const API = "http://localhost:3000/api/auth";

// REGISTER
const register = async () => {
  const username = document.getElementById("name").value; // FIXED HERE
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!username || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Account created successfully!");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Registration failed");
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Server error. Try again later.");
  }
};

// LOGIN
const login = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(`${API}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.success) {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    window.location.href = "dashboard.html";
  } else {
    alert(data.message);
  }
};

// LOGOUT
const logout = () => {
  localStorage.clear();
  window.location.href = "login.html";
};