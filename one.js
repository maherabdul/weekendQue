function login() {
    // Get entered values
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let error = document.getElementById("error");

    // Check if correct
    if (user === "augx" && pass === "augx") {
        // Redirect to another page
        window.location.href = "welcome.html";
    } else {
        // Show error
        error.textContent = "Wrong username or password!";
    }
}
