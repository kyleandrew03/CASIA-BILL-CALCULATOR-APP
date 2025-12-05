document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".reset-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newPass = document.getElementById("newPass").value.trim();
    const confirmPass = document.getElementById("confirmPass").value.trim();
    const email = localStorage.getItem("resetEmail");

    if (!newPass || !confirmPass) return alert("All fields required!");
    if (newPass !== confirmPass) return alert("Passwords do not match!");

    try {
      const { error } = await supabaseClient.rpc("reset_password_direct", {
        user_email: email,
        new_password: newPass
      });

      if (error) throw error;

      alert("Password reset successful!");
      localStorage.clear();
      window.location.href = "index.html";

    } catch (err) {
      console.error(err);
      alert("Reset failed: " + err.message);
    }
  });
});
