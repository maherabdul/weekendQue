function checkAnswers() {
    var score = 0;

    // Get selected answers
    var gender = document.querySelector('input[name="gender"]:checked');
    var employed = document.querySelector('input[name="employed"]:checked');
    var disability = document.querySelector('input[name="disability"]:checked');

    // Check answers (correct: male, yes, no)
    if (gender && gender.value == "male") {
        score = score + 1;
    }
    if (employed && employed.value == "yes") {
        score = score + 1;
    }
    if (disability && disability.value == "no") {
        score = score + 1;
    }

    // Show result
    document.getElementById("result").innerHTML = "You got " + score + " out of 3 correct.";
}
