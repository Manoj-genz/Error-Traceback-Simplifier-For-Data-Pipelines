document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("errorForm");
    const logTextArea = document.getElementById("log_text");
    const submitButton = document.querySelector("button[type='submit']");
    const loadingSpinner = document.getElementById("loading");
    const clearButton = document.getElementById("clearBtn");
    const suggestionButton = document.getElementById("suggestionBtn");
    const extractedErrors = document.querySelectorAll(".alert"); // All error messages

    if (form) {
        form.addEventListener("submit", function (event) {
            if (logTextArea.value.trim() === "") {
                alert("⚠️ Please enter an error log before submitting.");
                event.preventDefault(); // Prevent form submission
                return;
            }

            // Show loading spinner
            loadingSpinner.style.display = "block";

            // Disable the submit button to prevent multiple submissions
            submitButton.disabled = true;
            submitButton.innerText = "Analyzing...";
        });
    }

    // Handle Clear Button (Clears textarea and error messages)
    if (clearButton) {
        clearButton.addEventListener("click", function () {
            logTextArea.value = ""; // Clear the error log input
            extractedErrors.forEach(error => error.remove()); // Remove all displayed errors
            window.location.href = "/"; // Reload page to reset everything
        });
    }

    // Handle Suggestions Button (Redirect to a feedback form or alert)
    if (suggestionButton) {
        suggestionButton.addEventListener("click", function () {
            alert("💡 We'd love to hear your suggestions! Please email us at feedback@example.com.");
        });
    }
});
