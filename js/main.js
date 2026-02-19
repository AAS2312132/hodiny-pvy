import { fetchNextHoliday } from "./api.js";
import { startCountdown } from "./countdown.js";

const holidayNameEl = document.getElementById("holidayName");
const holidayDateEl = document.getElementById("holidayDate");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const buttons = document.querySelectorAll(".country-btn");

function setActiveButton(code) {
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.code === code);
  });
}

function renderCountdown({ days, hours, minutes, seconds }) {
  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

async function loadCountry(code) {
  setActiveButton(code);

  try {
    const holiday = await fetchNextHoliday(code);

    const holidayDate = new Date(`${holiday.date}T00:00:00`);
    holidayNameEl.textContent = holiday.localName || holiday.name;

    holidayDateEl.textContent = holidayDate.toLocaleDateString("cs-CZ", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    startCountdown(holidayDate, renderCountdown);
  } catch (e) {
    holidayNameEl.textContent = "Chyba";
    holidayDateEl.textContent = e.message;
    renderCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  }
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => loadCountry(btn.dataset.code));
});

loadCountry("CZ");
