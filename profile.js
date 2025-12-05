// js/profile.js
document.addEventListener("DOMContentLoaded", async () => {

  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return window.location.href = "index.html";

  try {
    // Fetch user profile from Supabase users table
    const { data: userData, error } = await supabaseClient
      .from("users")
      .select("*")
      .eq("id", loggedUser.id)
      .single();

    if (error) throw error;

    // Safely get all input fields
    const profName = document.getElementById("profName");
    const profEmail = document.getElementById("profEmail");
    const profPhone = document.getElementById("profPhone");
    const profAddress = document.getElementById("profAddress");
    const profDob = document.getElementById("profDob");
    const profLocation = document.getElementById("profLocation");

    if (profName) profName.value = userData.name || "";
    if (profEmail) profEmail.value = loggedUser.email || "";
    if (profPhone) profPhone.value = userData.phone || "";
    // Show address; fallback to location if address is empty
    if (profAddress) profAddress.value = userData.address || userData.location || "";
    if (profDob) profDob.value = userData.dob || "";
    if (profLocation) profLocation.value = userData.location || "";

  } catch (err) {
    console.error(err);
    // Optional: remove alert if you don't want a pop-up every time
    // alert("Failed to load profile: " + err.message);
  }

});

// Logout function
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}
