document.getElementById("saveName").addEventListener("click", async function() {
    const newName = document.getElementById("newName").value.trim();
    if (!newName) return alert("Name cannot be empty.");

    const { data: { user } } = await supabaseClient.auth.getUser();
    if (!user) return alert("No user logged in!");

    const { error } = await supabaseClient
        .from("users")
        .update({ name: newName })
        .eq("id", user.id);

    if (error) alert("Error: " + error.message);
    else {
        alert("Name updated successfully!");
        window.location.href = "profile.html";
    }
});
