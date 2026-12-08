
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const questionPage = document.getElementById("questionPage");
const datePage = document.getElementById("datePage");
const nextBtn = document.getElementById("nextBtn");

noBtn.addEventListener("mouseenter", () => {
    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
});

noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();

    const maxX = window.innerWidth - noBtn.offsetWidth - 30;
    const maxY = window.innerHeight - noBtn.offsetHeight - 30;

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
});

yesBtn.addEventListener("click", () => {
    questionPage.classList.add("hidden");
    datePage.classList.remove("hidden");
});

nextBtn.addEventListener("click", () => {
    const selectedDate = document.getElementById("dateInput").value;

    if (!selectedDate) {
        alert("Болзооны өдрөө сонгоорой 🥺");
        return;
    }

    alert("Сонгосон өдөр: " + selectedDate + " 💗");
});

const foodPage = document.getElementById("foodPage");
const foodNextBtn = document.getElementById("foodNextBtn");
const foodMessage = document.getElementById("foodMessage");

let selectedFood = "";

document.querySelectorAll(".food").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".food").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedFood = button.dataset.food;
        foodMessage.textContent = "Сонголт: " + selectedFood;
    });
});

nextBtn.addEventListener("click", () => {
    const selectedDate = document.getElementById("dateInput").value;

    if (!selectedDate) {
        alert("Болзооны өдрөө сонгоорой!");
        return;
    }

    datePage.classList.add("hidden");
    foodPage.classList.remove("hidden");
});

foodNextBtn.addEventListener("click", () => {
    if (!selectedFood) {
        alert("Хоолоо сонгоорой!");
        return;
    }

    alert("Болзооны хоол: " + selectedFood);
});

const placePage = document.getElementById("placePage");
const placeNextBtn = document.getElementById("placeNextBtn");
const placeMessage = document.getElementById("placeMessage");

let selectedPlace = "";

document.querySelectorAll(".place").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".place").forEach(item => {
            item.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedPlace = button.dataset.place;
        placeMessage.textContent = "Сонгосон газар: " + selectedPlace;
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

placeNextBtn.addEventListener("click", () => {
    if (!selectedPlace) {
        alert("Болзооны газраа сонгоорой!");
        return;
    }

    alert("Газар: " + selectedPlace);
});

const billPage = document.getElementById("billPage");
const billFood = document.getElementById("billFood");
const billPlace = document.getElementById("billPlace");
const billDate = document.getElementById("billDate");
const payBtn = document.getElementById("payBtn");
const payMessage = document.getElementById("payMessage");

placeNextBtn.addEventListener("click", () => {
    if (!selectedPlace) {
        alert("Болзооны газраа сонгоорой!");
        return;
    }

    const selectedDate = document.getElementById("dateInput").value;

    billFood.textContent = selectedFood;
    billPlace.textContent = selectedPlace;
    billDate.textContent = selectedDate;

    placePage.classList.add("hidden");
    billPage.classList.remove("hidden");
});

payBtn.addEventListener("click", () => {
    payMessage.textContent =
        "ХАХАХА! Зүгээр ээ, чи ирэхэд л болно. Төлбөр 0₮!";
    payBtn.textContent = "ЗА ТЭГВЭЛ БОЛЗЪЁ!";
});

const extraPage = document.getElementById("extraPage");
const countdown = document.getElementById("countdown");
const openLetter = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

// Төлбөрийн товч дарсны дараа нэмэлт хэсэг нээнэ
payBtn.addEventListener("click", () => {
    billPage.classList.add("hidden");
    extraPage.classList.remove("hidden");

    updateCountdown();
});

// Countdown

function updateCountdown() {
    const selectedDate = document.getElementById("dateInput").value;

    if (!selectedDate) {
        countdown.textContent = "Өдөр сонгоогүй байна";
        return;
    }

    // Сонгосон огноог жил, сар, өдөр болгон салгана
    const [year, month, day] = selectedDate.split("-").map(Number);

    const target = Date.UTC(year, month - 1, day);

    const now = new Date();
    const today = Date.UTC(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    );

    const difference = target - today;
    const days = Math.round(difference / 86400000);

    if (days > 0) {
        countdown.textContent = days + " өдөр үлдлээ";
    } else if (days === 0) {
        countdown.textContent = "Өнөөдөр болзоо!";
    } else {
        countdown.textContent = "Болзоо өнгөрсөн байна";
    }
}


// Нууц захиа нээх
openLetter.addEventListener("click", () => {
    letterContent.classList.toggle("hidden");

    openLetter.textContent =
        letterContent.classList.contains("hidden")
        ? "ЗАХИА НЭЭХ"
        : "ЗАХИА ХААХ";
});
