// signup.js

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
    const { data, error } = await supabaseClient
      .from("users")
      .insert([{ name, email, password, phone, dob, location }]);

    if (error) {
      console.error(error);
      alert("Signup failed: " + error.message);
      return;
    }

    alert("Signup successful!");
    window.location.href = "index.html";
  } catch (err) {
    console.error(err);
    alert("Unexpected error: " + err.message);
  }
});
