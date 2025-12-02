document.querySelector(".code-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const codeInput = document.getElementById("verCode").value;
    const savedCode = localStorage.getItem("resetCode");

    if (codeInput === savedCode) {
        window.location.href = "reset.html";
    } else {
        alert("Incorrect code!");
    }
});
