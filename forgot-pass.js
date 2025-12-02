document.querySelector(".forgot-form").addEventListener("submit", async function(e) {
    e.preventDefault();

    const email = document.getElementById("fpEmail").value;

    // Check if user exists in Supabase
    const { data: user, error } = await supabaseClient
        .from("users")
        .select("*")
        .eq("email", email)
        .single();

    if (error || !user) {
        alert("Email not found!");
        return;
    }

    // generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000);

    localStorage.setItem("resetEmail", email);
    localStorage.setItem("resetCode", code);

    alert("Your verification code is: " + code);

    window.location.href = "verify.html";
});
