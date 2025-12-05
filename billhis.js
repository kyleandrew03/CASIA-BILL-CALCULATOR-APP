document.addEventListener("DOMContentLoaded", async () => {
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedUser) {
    alert("Please log in first!");
    window.location.href = "index.html";
    return;
  }

  const tbody = document.getElementById("historyList");

  // Function to fetch and render bills
  async function loadBills() {
    try {
      const { data: bills, error } = await supabaseClient
        .from("bills")
        .select("*")
        .eq("user_id", loggedUser.id)
        .order("date", { ascending: false });

      if (error) throw error;

      tbody.innerHTML = "";

      bills.forEach(bill => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${bill.month}</td>
          <td>${bill.kwh}</td>
          <td>₱${bill.rate.toFixed(2)}</td>
          <td>=</td>
          <td>₱${bill.total.toFixed(2)}</td>
          <td>
            <button class="delete-btn" data-id="${bill.id}" style="padding:4px 8px; background:red; color:white; border:none; border-radius:4px; cursor:pointer;">
              Delete
            </button>
          </td>
        `;
        tbody.appendChild(row);
      });

      // Add event listeners to delete buttons
      document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", async (e) => {
          const billId = e.target.dataset.id;
          if (!confirm("Are you sure you want to delete this bill?")) return;

          try {
            const { error } = await supabaseClient
              .from("bills")
              .delete()
              .eq("id", billId);

            if (error) throw error;
            alert("Bill deleted successfully!");
            loadBills(); // Refresh table
          } catch (err) {
            console.error(err);
            alert("Error deleting bill: " + err.message);
          }
        });
      });

    } catch (err) {
      console.error(err);
      alert("Error fetching billing history: " + err.message);
    }
  }

  loadBills(); // Initial load
});
