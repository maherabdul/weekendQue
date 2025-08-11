function submitForm() {
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var email = document.getElementById("email").value;
    var address = document.getElementById("address").value;
    var gender = document.querySelector('input[name="gender"]:checked');
    var country = document.getElementById("country").value;

    if (!gender) {
        alert("Please select your gender.");
        return;
    }

    // Save data to localStorage
    localStorage.setItem("name", name);
    localStorage.setItem("age", age);
    localStorage.setItem("email", email);
    localStorage.setItem("address", address);
    localStorage.setItem("gender", gender.value);
    localStorage.setItem("country", country);

    // Go to next page
    window.location.href = "details.html";
}
