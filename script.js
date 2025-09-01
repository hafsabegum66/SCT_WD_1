// Wait until the page loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("✅ JavaScript is working!");

    // Button action
    const btn = document.getElementById("startBtn");
    btn.addEventListener("click", function () {
        alert("Welcome to My Landing Page! 🚀");
    });
});