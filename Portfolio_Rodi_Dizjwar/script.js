let cardDays = document.getElementById("card-days");
let cardGaming = document.getElementById("card-gaming");
let cardPizza = document.getElementById("card-pizza");
let cardMusic = document.getElementById("card-music");

if (cardDays !== null) {
    let birthYear = 2008;
    let currentYearWrapped = new Date().getFullYear();
    let age = currentYearWrapped - birthYear;

    let totalDays = age * 365;
    let gamingHours = age * 120;
    let pizzasEaten = age * 24;
    let musicHours = age * 210;

    document.getElementById("answer-days").innerHTML = totalDays + " dagen oud";
    document.getElementById("answer-gaming").innerHTML = "± " + gamingHours + " uur gegamed";
    document.getElementById("answer-pizza").innerHTML = pizzasEaten + " pizza's gegeten";
    document.getElementById("answer-music").innerHTML = "± " + musicHours + " uur muziek";

    let openedCards = 0;
    let daysOpened = false;
    let gamingOpened = false;
    let pizzaOpened = false;
    let musicOpened = false;

    function checkAllCards() {
        if (openedCards === 4) {
            document.getElementById("wrapped-end").innerHTML = "Dat was mijn leven in getallen! 🎉";
        }
    }

    function showDays() {
        document.getElementById("answer-days").style.display = "block";
        if (daysOpened === false) {
            daysOpened = true;
            openedCards = openedCards + 1;
            checkAllCards();
        }
    }

    function showGaming() {
        document.getElementById("answer-gaming").style.display = "block";
        if (gamingOpened === false) {
            gamingOpened = true;
            openedCards = openedCards + 1;
            checkAllCards();
        }
    }

    function showPizza() {
        document.getElementById("answer-pizza").style.display = "block";
        if (pizzaOpened === false) {
            pizzaOpened = true;
            openedCards = openedCards + 1;
            checkAllCards();
        }
    }

    function showMusic() {
        document.getElementById("answer-music").style.display = "block";
        if (musicOpened === false) {
            musicOpened = true;
            openedCards = openedCards + 1;
            checkAllCards();
        }
    }

    cardDays.addEventListener("click", showDays);
    cardGaming.addEventListener("click", showGaming);
    cardPizza.addEventListener("click", showPizza);
    cardMusic.addEventListener("click", showMusic);

    let allCards = [cardDays, cardGaming, cardPizza, cardMusic];
    for (let i = 0; i < allCards.length; i++) {
        allCards[i].addEventListener("mouseover", function() {
            allCards[i].style.transform = "scale(1.05)";
        });
        allCards[i].addEventListener("mouseout", function() {
            allCards[i].style.transform = "scale(1)";
        });
    }
}

let logoTitle = document.getElementById("main-title");
let logoClicks = 0;
if (logoTitle) {
    logoTitle.style.cursor = "pointer";
    logoTitle.addEventListener("click", function() {
        logoClicks = logoClicks + 1;
        if (logoClicks === 5) {
            document.body.style.backgroundColor = "#f43f5e";
            document.getElementById("header").style.backgroundColor = "#10b981";
            logoTitle.innerHTML = "🥳 PARTY MODE GEACTIVEERD!";
        }
    });
}

let menuButton = document.getElementById("menu-button");
let menu = document.getElementById("menu");
let menuOpen = false;

function toggleMenu() {
    if (menuOpen === false) {
        menu.classList.add("open");
        menuButton.innerHTML = "✕";
        menuOpen = true;
    } else {
        menu.classList.remove("open");
        menuButton.innerHTML = "☰";
        menuOpen = false;
    }
}

if (menuButton && menu) {
    menuButton.addEventListener("click", toggleMenu);

    let menuLinks = menu.querySelectorAll("a");
    for (let i = 0; i < menuLinks.length; i++) {
        menuLinks[i].addEventListener("click", function() {
            menu.classList.remove("open");
            menuButton.innerHTML = "☰";
            menuOpen = false;
        });
    }
}

let isDark = false;
let clickCount = 0;

function lightMode() {
    document.body.style.backgroundColor = "#f1f5f9";
    document.body.style.color = "#0f172a";
    document.getElementById("main-title").innerHTML = "Goedemorgen! Welkom op mijn portfolio.";
    let cards = document.querySelectorAll(".introstuk, .interviewstuk, .kolom, .kaart, .contactstuk");
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.backgroundColor = "#ffffff";
        cards[i].style.color = "#0f172a";
    }
}

function darkMode() {
    document.body.style.backgroundColor = "#0f172a";
    document.body.style.color = "#ffffff";
    document.getElementById("main-title").innerHTML = "Welkom in gamer mode.";
    let cards = document.querySelectorAll(".introstuk, .interviewstuk, .kolom, .kaart, .contactstuk");
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.backgroundColor = "#1e293b";
        cards[i].style.color = "#ffffff";
    }
}

function gamerTheme() {
    document.body.style.backgroundColor = "#14092a";
    document.body.style.color = "#22d3ee";
    document.getElementById("main-title").innerHTML = "🎮 Cyberpunk Gamer Mode geactiveerd!";
    let cards = document.querySelectorAll(".introstuk, .interviewstuk, .kolom, .kaart, .contactstuk");
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.backgroundColor = "#241147";
        cards[i].style.color = "#f472b6";
    }
}

function toggleTheme() {
    let themeButton = document.getElementById("theme-button");
    let themeMessage = document.getElementById("theme-message");

    if (isDark === false) {
        darkMode();
        isDark = true;
        themeButton.innerHTML = "☀️ Light";
    } else {
        lightMode();
        isDark = false;
        themeButton.innerHTML = "🌙 Dark";
    }

    clickCount = clickCount + 1;

    if (clickCount >= 20) {
        themeMessage.innerHTML = "Oke, je zit vast als NPC. Disco mode geactiveerd. 🪩";
        document.body.style.backgroundColor = "#ec4899";
    } else if (clickCount >= 10) {
        themeMessage.innerHTML = "Bro, kies gewoon. 🙄";
    }
}

let greetingElement = document.getElementById("greeting");
let headerElement = document.getElementById("header");

if (greetingElement && headerElement) {
    let hour = new Date().getHours();
    let day = new Date().getDay();

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 15) {
        greetingElement.innerHTML = "📚 Hé, zou jij nu niet in de les zitten?";
        headerElement.style.backgroundColor = "#0284c7";
    } else if (hour < 6) {
        greetingElement.innerHTML = "😴 Nog wakker? Nog één potje zeker?";
        headerElement.style.backgroundColor = "#1e293b";
    } else if (hour < 12) {
        greetingElement.innerHTML = "🌅 Goedemorgen! Al ontbeten of meteen naar school gerend?";
        headerElement.style.backgroundColor = "#d97706";
    } else if (hour < 18) {
        greetingElement.innerHTML = "☀️ Goedemiddag! Pauze of nog even doorknallen aan code?";
        headerElement.style.backgroundColor = "#2563eb";
    } else {
        greetingElement.innerHTML = "🎮 Goedenavond! Tijd voor een potje met vrienden?";
        headerElement.style.backgroundColor = "#7c3aed";
    }
}

let readingTimeElement = document.getElementById("reading-time");
if (readingTimeElement) {
    let wordCount = 345;
    let readingTime = Math.ceil(wordCount / 200);
    readingTimeElement.innerHTML = readingTime + " min lezen";
}

let currentYear = new Date().getFullYear();
let myName = "Rodi Dizjwar";

let codingDays = 14;
let linesPerDay = 85;
let totalLines = codingDays * linesPerDay;

let energyPerDay = 0.6;
let totalEnergy = Math.round(codingDays * energyPerDay);

let footerText = document.getElementById("footer-text");
if (footerText) {
    footerText.innerHTML = "&copy; " + currentYear + " " + myName + " &middot; Gebouwd met " + totalLines + " regels code, " + totalEnergy + " blikjes drinken en 0 keer rage-quit.";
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