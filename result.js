document.addEventListener("DOMContentLoaded", async () => {
    const email = localStorage.getItem("loggedInUserEmail");

    const { data: bills, error } = await supabaseClient
        .from("bills")
        .select("*")
        .eq("email", email)
        .order("date", { ascending: false });

    if (error) {
        alert("Error fetching bills: " + error.message);
        return;
    }

    const tableBody = document.getElementById("billResults");
    tableBody.innerHTML = "";

    bills.forEach(bill => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${new Date(bill.date).toLocaleDateString()}</td>
            <td>${bill.units}</td>
            <td>₱${bill.total.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
});
