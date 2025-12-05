// js/signup.js
const signupForm = document.querySelector(".signup-form");

signupForm.addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("pass1").value.trim();
  const confirm = document.getElementById("pass2").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dob = document.querySelector('input[type="date"]').value;
  const location = document.querySelector('select').value;

  if (!name || !email || !password || !confirm || !phone || !dob || !location) {
    alert("All fields are required!");
    return;
  }

  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  try {
    // 1️⃣ Sign up with Supabase Auth
    const { data: authData, error: authError } = await supabaseClient.auth.signUp({
      email,
      password
    });
    if (authError) throw authError;

    // 2️⃣ Insert into users table
    const { data: user, error: dbError } = await supabaseClient
      .from("users")
      .insert([{ id: authData.user.id, name, phone, dob, location }])
      .select()
      .single();
    if (dbError) throw dbError;

    // 3️⃣ Save full profile in localStorage
    localStorage.setItem("loggedInUser", JSON.stringify({
      id: user.id,
      name: user.name,
      email: email,
      phone: user.phone,
      dob: user.dob,
      location: user.location
    }));

    alert("Signup successful!");
    window.location.href = "home.html";

  } catch (err) {
    console.error(err);
    alert("Signup failed: " + err.message);
  }
});
