const userData = localStorage.getItem("loggedInUser");

if (!userData) {
  window.location.href = "index.html";
} else {
  const user = JSON.parse(userData);
  document.querySelector(".welcome").textContent = `Welcome, ${user.name}!`;
}
