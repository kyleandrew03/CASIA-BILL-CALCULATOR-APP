document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("kwhDisplay").value = localStorage.getItem("bill_kwh") || "";
  document.getElementById("rateDisplay").value = localStorage.getItem("bill_rate") 
    ? `₱${Number(localStorage.getItem("bill_rate")).toFixed(2)}` : "";
  document.getElementById("billDisplay").value = localStorage.getItem("bill_total") 
    ? `₱${Number(localStorage.getItem("bill_total")).toFixed(2)}` : "";
});

document.getElementById("saveBillBtn").addEventListener("click", async () => {
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) return window.location.href = "index.html";

  const month = localStorage.getItem("bill_month");
  const kwh = parseFloat(localStorage.getItem("bill_kwh"));
  const rate = parseFloat(localStorage.getItem("bill_rate"));
  const total = parseFloat(localStorage.getItem("bill_total"));

  if (isNaN(kwh) || isNaN(rate) || isNaN(total)) return alert("No calculation found");

  const { error } = await supabaseClient
    .from("bills")
    .insert([{ user_id: loggedUser.id, month, kwh, rate, total }]);

  if (error) return alert("Error saving bill: " + error.message);

  alert("Bill saved successfully!");
  localStorage.removeItem("bill_month");
  localStorage.removeItem("bill_kwh");
  localStorage.removeItem("bill_rate");
  localStorage.removeItem("bill_total");

  window.location.href = "billhis.html";
});
