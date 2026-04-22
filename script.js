/**
 * Login Form Validation and Logging
 */

const submitBtn = document.getElementById('submit-btn');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

submitBtn.addEventListener('click', () => {
    const username = usernameInput.value;
    const password = passwordInput.value;

    // 1. Log the credentials to the console as seen in the screenshot
    console.log("Username: " + username);
    console.log("Password: " + password);

    // 2. Validation Logic
    // Checks if password < 8 chars OR doesn't have both upper and lower case
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);

    if (password.length < 8 || !hasUppercase || !hasLowercase) {
        alert("Password should be more than 8 characters and contain both uppercase and lowercase characters.");
    } else {
        alert("Login Successful!");
    }
    
    // Optional: Clear password after attempt
    passwordInput.value = "";
});