let commentBox = document.getElementById("comment");
let counter = document.getElementById("count");

commentBox.addEventListener("input", function() {
    let letters = commentBox.value.length;
    counter.textContent = letters + "/10 characters";
});
