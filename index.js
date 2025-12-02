const loginForm = document.querySelector(".login");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const loginUser = document.getElementById("loginUser").value.trim();
  const loginPass = document.getElementById("loginPass").value.trim();

  if (!loginUser || !loginPass) {
    alert("Please fill in all fields!");
    return;
  }

  try {
    // Get user from Supabase
    const { data: users, error } = await supabaseClient
      .from("users")
      .select("*")
      .or(`email.eq.${loginUser},name.eq.${loginUser}`)
      .eq("password", loginPass)
      .limit(1);

    if (error) throw error;

    if (users.length === 0) {
      alert("Incorrect username/email or password!");
      return;
    }

    const user = users[0];

    // Save logged-in user to localStorage
    localStorage.setItem("loggedInUser", JSON.stringify({
      id: user.id,
      name: user.name,
      email: user.email
    }));

    console.log("Login successful, redirecting...");
    window.location.href = "home.html";

  } catch (err) {
    console.error(err);
    alert("Login failed: " + err.message);
  }
});
