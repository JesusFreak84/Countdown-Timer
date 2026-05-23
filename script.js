const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const startBtn = document.getElementById("startBtn");
const selectedDateTime = document.getElementById("selectedDateTime");
const message = document.getElementById("message");
const countdownOutput = document.getElementById("countdownOutput");

let countdownIntervalId;

function pad2(value) {
  return String(value).padStart(2, "0");
}

function formatDateMMDDYYYY(date) {
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
}

function formatTimeHHMMAMPM(date) {
  const hours24 = date.getHours();
  const minutes = pad2(date.getMinutes());
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 || 12;
  return `${pad2(hours12)}:${minutes} ${suffix}`;
}

function formatCountdown(msRemaining) {
  const totalSeconds = Math.floor(msRemaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${pad2(days)}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
}

function getSelectedDateTime() {
  if (!dateInput.value || !timeInput.value) {
    return null;
  }

  const [year, month, day] = dateInput.value.split("-").map(Number);
  const [hour, minute] = timeInput.value.split(":").map(Number);
  return new Date(year, month - 1, day, hour, minute, 0, 0);
}

function clearExistingInterval() {
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = undefined;
  }
}

function updateCountdown(targetDateTime) {
  const now = new Date();
  const msRemaining = targetDateTime - now;

  if (msRemaining <= 0) {
    clearExistingInterval();
    countdownOutput.textContent = "00d 00h 00m 00s";
    message.textContent = "Countdown complete.";
    return;
  }

  countdownOutput.textContent = formatCountdown(msRemaining);
}

function startCountdown() {
  clearExistingInterval();
  message.textContent = "";

  const targetDateTime = getSelectedDateTime();
  if (!targetDateTime || Number.isNaN(targetDateTime.getTime())) {
    message.textContent = "Please select a valid date and time.";
    countdownOutput.textContent = "00d 00h 00m 00s";
    selectedDateTime.textContent = "--/--/---- --:-- --";
    return;
  }

  const now = new Date();
  if (targetDateTime <= now) {
    message.textContent = "Please select a date and time in the future.";
    countdownOutput.textContent = "00d 00h 00m 00s";
    selectedDateTime.textContent = `${formatDateMMDDYYYY(targetDateTime)} ${formatTimeHHMMAMPM(targetDateTime)}`;
    return;
  }

  selectedDateTime.textContent = `${formatDateMMDDYYYY(targetDateTime)} ${formatTimeHHMMAMPM(targetDateTime)}`;

  updateCountdown(targetDateTime);
  countdownIntervalId = setInterval(() => {
    updateCountdown(targetDateTime);
  }, 1000);
}

startBtn.addEventListener("click", startCountdown);
