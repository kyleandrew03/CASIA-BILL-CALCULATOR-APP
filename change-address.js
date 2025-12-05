document.getElementById("saveAddress").addEventListener("click", async () => {
  const newAddress = document.getElementById("newAddress").value.trim();
  if (!newAddress) return alert("Address cannot be empty.");

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return alert("No user logged in!");

  const { error } = await supabaseClient
    .from("users")
    .update({ address: newAddress })
    .eq("id", loggedUser.id);

  if (error) return alert("Error updating address: " + error.message);

  alert("Address updated successfully!");
  window.location.href = "profile.html";
});
