// js/login.js
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".login");
  if (!loginForm) return console.error("Login form not found!");

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginUser = document.getElementById("loginUser").value.trim();
    const loginPass = document.getElementById("loginPass").value.trim();

    if (!loginUser || !loginPass) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      // 1️⃣ Sign in with Supabase Auth
      const { data: authData, error: authError } = await supabaseClient.auth.signInWithPassword({
        email: loginUser,
        password: loginPass
      });

      if (authError) throw authError;

      // 2️⃣ Fetch profile from users table
      const { data: user, error: dbError } = await supabaseClient
        .from("users")
        .select("*")
        .eq("id", authData.user.id)
        .single();
      if (dbError) throw dbError;

      // 3️⃣ Save in localStorage
      localStorage.setItem("loggedInUser", JSON.stringify({
        id: user.id,
        name: user.name,
        email: authData.user.email,
        phone: user.phone,
        dob: user.dob,
        location: user.location
      }));

      alert("Login successful!");
      window.location.href = "home.html";

    } catch (err) {
      console.error(err);
      alert("Login failed: " + err.message);
    }
  });
});
