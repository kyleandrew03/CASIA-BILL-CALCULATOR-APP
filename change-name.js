document.getElementById("saveName").addEventListener("click", async () => {
  const newName = document.getElementById("newName").value.trim();
  if (!newName) return alert("Name cannot be empty.");

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return alert("No user logged in!");

  const { error } = await supabaseClient
    .from("users")
    .update({ name: newName })
    .eq("id", loggedUser.id);

  if (error) return alert("Error: " + error.message);

  loggedUser.name = newName;
  localStorage.setItem("loggedInUser", JSON.stringify(loggedUser));
  alert("Name updated successfully!");
  window.location.href = "profile.html";
});
