document.getElementById("saveEmail").addEventListener("click", async () => {
  const newEmail = document.getElementById("newEmail").value.trim();
  if (!newEmail) return alert("Email cannot be empty.");

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return alert("No user logged in!");

  try {
    // Update in Supabase Auth
    const { data, error: authError } = await supabaseClient.auth.updateUser({ email: newEmail });
    if (authError) throw authError;

    // Update in users table (optional if you store email there)
    const { error: dbError } = await supabaseClient
      .from("users")
      .update({ email: newEmail })
      .eq("id", loggedUser.id);
    if (dbError) throw dbError;

    loggedUser.email = newEmail;
    localStorage.setItem("loggedInUser", JSON.stringify(loggedUser));
    alert("Email updated successfully!");
    window.location.href = "profile.html";
  } catch (err) {
    alert("Error updating email: " + err.message);
  }
});
