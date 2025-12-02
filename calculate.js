document.getElementById("calculateBtn").addEventListener("click", async () => {
    const units = parseFloat(document.getElementById("units").value);
    if (isNaN(units) || units <= 0) return alert("Enter a valid number of units.");

    // example calculation
    const rate = 7.50;
    const total = units * rate;

    document.getElementById("totalBill").textContent = `₱${total.toFixed(2)}`;
    
    // save calculation to database
    const email = localStorage.getItem("loggedInUserEmail");
    const { error } = await supabaseClient
        .from("bills")
        .insert([{ email, units, total, date: new Date().toISOString() }]);

    if (error) alert("Error saving bill: " + error.message);
});
