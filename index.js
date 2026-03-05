// Signup logic
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    if (!username || !password) {
      error.textContent = "Please enter both username and password";
      return;
    }

    // Save only one user
    localStorage.setItem("user", JSON.stringify({ username, password }));
    alert("Sign up successful! You can now log in.");
    window.location.href = "index.html";
  });
}

// Login logic
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && username === user.username && password === user.password) {
      localStorage.setItem("currentUser", username);
      window.location.href = "forside.html";
    } else {
      error.textContent = "Wrong username or password is wrong";
    }
  });
}

// Search Button
const searchBtn = document.getElementById("searchBtn");
searchBtn.addEventListener("click", () => {
  const query = document.querySelector("header input").value;
  if (query) alert(`You searched for: "${query}"`);
  else alert("Please enter a search term!");
});

// Dark Mode Toggle
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Make video cards clickable
const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach((card) => {
  card.addEventListener("click", () => {
    // Replace with the actual video page URL
    const videoUrl = card.dataset.url; 
    if (videoUrl) window.location.href = videoUrl;
    else alert("Video URL not set!");
  });
});