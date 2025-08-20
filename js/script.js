document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactform");
    const confirmationMessage = document.getElementById("confirmationMessage");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;

        const nameField = document.getElementById("name");
        const emailField = document.getElementById("email");
        const messageField = document.getElementById("message");

        [nameField, emailField, messageField].forEach((field) =>
            field.classList.remove("error")
        );

        if (nameField.value.trim() === "") {
            nameField.classList.add("error");
            isValid = false;
        }

        if (emailField.value.trim() === "" || !validateEmail(emailField.value)) {
            emailField.classList.add("error");
            isValid = false;
        }

        if (messageField.value.trim() === "") {
            messageField.classList.add("error");
            isValid = false;
        }

        if (isValid) {
            confirmationMessage.style.display = "block";
            form.reset();
        }
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});
