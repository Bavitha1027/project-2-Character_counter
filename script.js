const textarea = document.getElementById("message");
const typed = document.getElementById("typed");
const remaining = document.getElementById("remaining");
const warning = document.getElementById("warning");

const maxCharacters = 200;

textarea.addEventListener("input", function () {

    let currentLength = textarea.value.length;

    typed.textContent = currentLength;
    remaining.textContent = "(" + (maxCharacters - currentLength) + " Remaining)";

    if (currentLength >= maxCharacters) {
        warning.textContent = "⚠ Character limit reached!";
    } else {
        warning.textContent = "";
    }

});