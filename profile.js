async function loadProfile() {
    const { data: { user }, error } = await supabaseClient.auth.getUser();
    if (!user) return window.location.href = "index.html";

    const { data: userData } = await supabaseClient
        .from("users")
        .select("*")
        .eq("id", user.id)
        .single();

    document.getElementById("profileName").textContent = userData.name;
    document.getElementById("profileEmail").textContent = userData.email;
    document.getElementById("profilePhone").textContent = userData.phone || "";
    document.getElementById("profileAddress").textContent = userData.address || "";
}
loadProfile();
