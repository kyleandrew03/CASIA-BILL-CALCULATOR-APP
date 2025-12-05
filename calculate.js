document.querySelector(".calc-btn").addEventListener("click", async () => {
  const kwh = parseFloat(document.getElementById("kwh").value);
  const rate = parseFloat(document.getElementById("rate").value);
  if (isNaN(kwh) || isNaN(rate)) return alert("Please enter valid numbers!");

  const total = kwh * rate;
  alert(`Your bill is ₱${total.toFixed(2)}`);

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) return alert("User not logged in!");

  const month = new Date().toLocaleString("default", { month: "long" });

  // Save bill in Supabase
  const { error } = await supabaseClient
    .from("bills")
    .insert([{
      user_id: loggedInUser.id,
      month,
      kwh,
      rate,
      total,
      date: new Date().toISOString()
    }]);

  if (error) return alert("Error saving bill: " + error.message);

  // Save temporary data for result page
  localStorage.setItem("bill_month", month);
  localStorage.setItem("bill_kwh", kwh);
  localStorage.setItem("bill_rate", rate);
  localStorage.setItem("bill_total", total);

  window.location.href = "result.html";
});
