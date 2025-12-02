document.getElementById("saveEmail").addEventListener("click", async function() {
    const newEmail = document.getElementById("newEmail").value.trim();
    if (!newEmail) return alert("Email cannot be empty.");

    // assume user is logged in and you know their current email
    const currentEmail = localStorage.getItem("loggedInUserEmail");

    const { data, error } = await supabaseClient
        .from("users")
        .update({ email: newEmail })
        .eq("email", currentEmail);

    if (error) {
        alert("Error updating email: " + error.message);
    } else {
        alert("Email updated successfully!");
        localStorage.setItem("loggedInUserEmail", newEmail);
        window.location.href = "profile.html";
    }
});
