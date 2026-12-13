let readingTimeElement = document.getElementById("reading-time");
if (readingTimeElement) {
    let wordCount = 345;
    let readingTime = Math.ceil(wordCount / 200);
    readingTimeElement.innerHTML = readingTime + " min lezen";
}

function acceptCookies() {
    document.getElementById("cookie-banner").style.display = "none";
}

function refuseCookies() {
    document.getElementById("cookie-text").innerHTML = "🍪 Serieus? Het zijn gewoon digitale koekjes zonder calorieën.";
    document.getElementById("refuse-button").style.display = "none";
    document.getElementById("refuse-again-button").style.display = "inline-block";
}

function refuseAgain() {
    document.getElementById("cookie-text").innerHTML = "🍪 Oké, dan eet ik ze zelf wel op.";
    document.getElementById("refuse-again-button").style.display = "none";
    document.getElementById("accept-button").innerHTML = "Sluiten";
}

function copyEmail() {
    let email = document.getElementById("my-email").innerText;
    navigator.clipboard.writeText(email);
    document.getElementById("copy-email-btn").innerHTML = "Gekopieerd!";
}