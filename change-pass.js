document.getElementById("savePass").addEventListener("click", async function() {
    const current = document.getElementById("currentPass").value;
    const newPass = document.getElementById("newPass").value;
    const confirm = document.getElementById("confirmPass").value;

    const currentEmail = localStorage.getItem("loggedInUserEmail");

    const { data: user } = await supabaseClient
        .from("users")
        .select("*")
        .eq("email", currentEmail)
        .single();

    if (!user || current !== user.password) return alert("Current password is incorrect.");
    if (newPass !== confirm) return alert("Passwords do not match.");

    const { error } = await supabaseClient
        .from("users")
        .update({ password: newPass })
        .eq("email", currentEmail);

    if (error) {
        alert("Error updating password: " + error.message);
    } else {
        alert("Password updated successfully!");
        window.location.href = "profile.html";
    }
});
