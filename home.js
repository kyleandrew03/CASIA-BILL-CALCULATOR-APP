// Display welcome message
const userData = localStorage.getItem("loggedInUser");

if (!userData) {
  // If not logged in, redirect to login page
  window.location.href = "index.html";
} else {
  const user = JSON.parse(userData);
  document.querySelector(".welcome").textContent = `Welcome, ${user.name}!`;
}
