document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".forgot-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("fpEmail").value.trim();
    if (!email) return alert("Enter your email!");

    // Save email for reset step
    localStorage.setItem("resetEmail", email);

    // Generate code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    localStorage.setItem("resetCode", code);

    alert("Your reset code is: " + code); // since no email

    window.location.href = "verify.html";
  });
});
