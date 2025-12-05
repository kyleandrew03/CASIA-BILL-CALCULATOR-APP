document.getElementById("savePass").addEventListener("click", async () => {
  const current = document.getElementById("currentPass").value.trim();
  const newPass = document.getElementById("newPass").value.trim();
  const confirm = document.getElementById("confirmPass").value.trim();

  if (!current || !newPass || !confirm) return alert("All fields are required.");
  if (newPass !== confirm) return alert("Passwords do not match.");

  try {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedUser) return alert("No user logged in!");

    // Supabase Auth: update password
    const { data, error } = await supabaseClient.auth.updateUser({ password: newPass });
    if (error) throw error;

    alert("Password updated successfully!");
    window.location.href = "profile.html";

  } catch (err) {
    alert("Error updating password: " + err.message);
  }
});
