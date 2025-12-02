document.getElementById("saveAddress").addEventListener("click", async function() {
    const newAddress = document.getElementById("newAddress").value.trim();
    if (!newAddress) return alert("Address cannot be empty.");

    const currentEmail = localStorage.getItem("loggedInUserEmail");

    const { data, error } = await supabaseClient
        .from("users")
        .update({ address: newAddress })
        .eq("email", currentEmail);

    if (error) {
        alert("Error updating address: " + error.message);
    } else {
        alert("Address updated successfully!");
        window.location.href = "profile.html";
    }
});
