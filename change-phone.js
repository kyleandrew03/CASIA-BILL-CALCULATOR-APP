document.getElementById("savePhone").addEventListener("click", async () => {
  const newPhone = document.getElementById("newPhone").value.trim();
  if (!newPhone) return alert("Phone cannot be empty.");

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return alert("No user logged in!");

  const { error } = await supabaseClient
    .from("users")
    .update({ phone: newPhone })
    .eq("id", loggedUser.id);

  if (error) return alert("Error updating phone: " + error.message);

  loggedUser.phone = newPhone;
  localStorage.setItem("loggedInUser", JSON.stringify(loggedUser));
  alert("Phone updated successfully!");
  window.location.href = "profile.html";
});
