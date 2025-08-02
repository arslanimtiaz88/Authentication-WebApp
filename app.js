document.addEventListener('DOMContentLoaded', function () {
    const container = document.querySelector(".container");

    // Function to reset to sign-in view
    function resetToSignIn() {
        container.classList.remove("sign-up-mode");
        container.classList.remove("forgot-password-mode");
        container.classList.remove("reset-password-mode");
    }

    // Sign Up Button
    document.getElementById("sign-up-btn").addEventListener("click", function () {
        container.classList.add("sign-up-mode");
    });

    // Sign In Button
    document.getElementById("sign-in-btn").addEventListener("click", resetToSignIn);

    // Forgot Password Link
    document.getElementById("forgot-password-link").addEventListener("click", function (e) {
        e.preventDefault();
        container.classList.add("forgot-password-mode");
    });

    // Back to Login buttons - Using event delegation
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('back-to-login') ||
            e.target.closest('.back-to-login')) {
            e.preventDefault();
            resetToSignIn();
        }
    });

    // Form submissions
    document.querySelector(".sign-in-form").addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Sign in successful!");
    });

    document.querySelector(".sign-up-form").addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Registration successful! Please sign in.");
        resetToSignIn();
    });

    document.querySelector(".forgot-password-form").addEventListener("submit", function (e) {
        e.preventDefault();
        container.classList.remove("forgot-password-mode");
        container.classList.add("reset-password-mode");
    });

    document.querySelector(".reset-password-form").addEventListener("submit", function (e) {
        e.preventDefault();
        const newPassword = this.querySelector("input[type='password']").value;
        const confirmPassword = this.querySelectorAll("input[type='password']")[1].value;

        if (newPassword !== confirmPassword) {
            alert("Passwords don't match!");
            return;
        }

        alert("Password changed successfully!");
        resetToSignIn();
    });
});