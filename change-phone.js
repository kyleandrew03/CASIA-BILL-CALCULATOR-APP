document.getElementById("savePhone").addEventListener("click", async function() {
    const newPhone = document.getElementById("newPhone").value.trim();
    if (!newPhone) return alert("Phone cannot be empty.");

    const currentEmail = localStorage.getItem("loggedInUserEmail");

    const { data, error } = await supabaseClient
        .from("users")
        .update({ phone: newPhone })
        .eq("email", currentEmail);

    if (error) {
        alert("Error updating phone: " + error.message);
    } else {
        alert("Phone updated successfully!");
        window.location.href = "profile.html";
    }
});
