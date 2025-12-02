document.querySelector(".reset-form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const newPass = document.getElementById("newPass").value;
    const confirmPass = document.getElementById("confirmPass").value;

    if (newPass !== confirmPass) {
        alert("Passwords do not match!");
        return;
    }

    const email = localStorage.getItem("resetEmail");

    // Update password in Supabase
    const { data, error } = await supabaseClient
        .from("users")
        .update({ password: newPass })
        .eq("email", email);

    if (error) {
        alert("Error updating password!");
        return;
    }

    // Clear temporary data
    localStorage.removeItem("resetEmail");
    localStorage.removeItem("resetCode");

    alert("Password changed successfully!");
    window.location.href = "index.html";
});
