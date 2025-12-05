document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".code-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = document.getElementById("verCode").value.trim();
    const saved = localStorage.getItem("resetCode");

    if (!input) return alert("Enter the code!");

    if (input === saved) {
      window.location.href = "reset.html";
    } else {
      alert("Incorrect code!");
    }
  });
});
