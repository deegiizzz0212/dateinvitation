
"use strict";

// GOOGLE SHEETS
const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbx7vz-kYaxFO4ndX0MxRc8KQ9LGtnLLMhPf0JlovE5LpZQI0vUPvSnQr-JRB4hr9LArzg/exec";

let selectedFood = "";
let selectedPlace = "";
let noAttemptLogged = false;
let letterWasOpened = false;
let finalPageReached = false;

// ELEMENTS
const get = id => document.getElementById(id);

const questionPage = get("questionPage");
const datePage = get("datePage");
const foodPage = get("foodPage");
const placePage = get("placePage");
const billPage = get("billPage");
const extraPage = get("extraPage");

const noBtn = get("noBtn");
const yesBtn = get("yesBtn");
const nextBtn = get("nextBtn");
const foodNextBtn = get("foodNextBtn");
const placeNextBtn = get("placeNextBtn");
const payBtn = get("payBtn");

// GOOGLE SHEETS LOG
function sendLog(eventName) {
    const data = {
        answer: eventName,
        date: get("dateInput").value || "",
        food: selectedFood,
        place: selectedPlace,
        finalPage: finalPageReached ? "Тийм" : "Үгүй",
        letterOpened: letterWasOpened ? "Тийм" : "Үгүй"
    };

    fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
            "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(data)
    });
}

// NO BUTTON - RUN AWAY
function moveNoButton() {
    const maxX = Math.max(
        0,
        window.innerWidth - noBtn.offsetWidth - 20
    );

    const maxY = Math.max(
        0,
        window.innerHeight - noBtn.offsetHeight - 20
    );

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";

    if (!noAttemptLogged) {
        sendLog("NO дарах гэж оролдсон");
        noAttemptLogged = true;
    }
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", e => {
    e.preventDefault();
    moveNoButton();
});

// YES
yesBtn.addEventListener("click", () => {
    sendLog("YES дарсан");

    questionPage.classList.add("hidden");
    datePage.classList.remove("hidden");
});

// DATE
nextBtn.addEventListener("click", () => {
    const selectedDate = get("dateInput").value;

    if (!selectedDate) {
        alert("Болзооны өдрөө сонгоорой!");
        return;
    }

    sendLog("Өдөр сонгосон");

    datePage.classList.add("hidden");
    foodPage.classList.remove("hidden");
});

// FOOD
document.querySelectorAll(".food").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".food").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedFood = button.dataset.food;

        get("foodMessage").textContent =
            "Сонголт: " + selectedFood;

        sendLog("Хоол сонгосон");
    });
});

foodNextBtn.addEventListener("click", () => {
    if (!selectedFood) {
        alert("Хоолоо сонгоорой!");
        return;
    }

    foodPage.classList.add("hidden");
    placePage.classList.remove("hidden");
});

// PLACE
document.querySelectorAll(".place").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".place").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedPlace = button.dataset.place;

        get("placeMessage").textContent =
            "Сонгосон газар: " + selectedPlace;

        sendLog("Газар сонгосон");
    });
});

placeNextBtn.addEventListener("click", () => {
    if (!selectedPlace) {
        alert("Болзооны газраа сонгоорой!");
        return;
    }

    get("billFood").textContent = selectedFood;
    get("billPlace").textContent = selectedPlace;
    get("billDate").textContent = get("dateInput").value;

    sendLog("Нэхэмжлэл үзсэн");

    placePage.classList.add("hidden");
    billPage.classList.remove("hidden");
});

// $499 FINAL
payBtn.addEventListener("click", () => {
    if (finalPageReached) return;

    finalPageReached = true;

    sendLog("Төгсгөлийн хэсэгт хүрсэн");

    get("payMessage").textContent =
        "ХАХАХА! Зүгээр ээ, чи ирэхэд л болно. Төлбөр 0₮!";

    payBtn.textContent = "ЗА ТЭГВЭЛ БОЛЗЪЁ!";

    billPage.classList.add("hidden");
    extraPage.classList.remove("hidden");

    updateCountdown();
});

// COUNTDOWN
function updateCountdown() {
    const selectedDate = get("dateInput").value;

    if (!selectedDate) {
        get("countdown").textContent = "Өдөр сонгоогүй байна";
        return;
    }

    const [year, month, day] = selectedDate.split("-").map(Number);

    const target = Date.UTC(year, month - 1, day);

    const now = new Date();

    const today = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const days = Math.round((target - today) / 86400000);

    if (days > 0) {
        get("countdown").textContent = days + " өдөр үлдлээ";
    } else if (days === 0) {
        get("countdown").textContent = "Өнөөдөр болзоо!";
    } else {
        get("countdown").textContent = "Болзоо өнгөрсөн байна";
    }
}

// SECRET LETTER
get("openLetter").addEventListener("click", () => {
    const letter = get("letterContent");

    letter.classList.toggle("hidden");

    const isOpen = !letter.classList.contains("hidden");

    get("openLetter").textContent =
        isOpen ? "ЗАХИА ХААХ" : "ЗАХИА НЭЭХ";

    if (isOpen && !letterWasOpened) {
        letterWasOpened = true;
        sendLog("Нууц захиа нээсэн");
    }
});
