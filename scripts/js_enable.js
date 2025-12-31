// NOTICE: This file should be included on all pages that use javascript code. Right now it only enables javascript-requiring buttons, so only include on those pages

document.addEventListener("DOMContentLoaded", function(event) {
    // Enable javascript buttons here because if someone has javascript disabled the button won't do anything so it's useless to have it
    for (let elm of document.getElementsByClassName("js-element")) {
        elm.style.display = "unset";
        elm.removeAttribute("disabled");
    }
});