let defaultTime = 25 * 60;
let timeLeft = defaultTime;
let timerInterval = null;
let sessionsCompleted = 0;

const timeDisplay = document.getElementById("time");
const sessionsDisplay = document.getElementById("sessions");

const minutesInput = document.getElementById("minutesInput");
const secondsInput = document.getElementById("secondsInput");

const startButton = document.getElementById("start");
const pauseButton = document.getElementById("pause");
const resetButton = document.getElementById("reset");
const setButton = document.getElementById("set");

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timeDisplay.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            sessionsCompleted++;
            sessionsDisplay.textContent = sessionsCompleted;
            alert("Session Complete!");
            timeLeft = defaultTime;
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = defaultTime;
    updateDisplay();
}

function setCustomTime() {
    const minutes = parseInt(minutesInput.value) || 0;
    const seconds = parseInt(secondsInput.value) || 0;

    if (
        minutes < 0 || minutes > 60 ||
        seconds < 0 || seconds > 59 ||
        (minutes === 0 && seconds === 0) || minutes*60 + seconds > 60*60) {
        alert("Enter valid minutes (0–60) and seconds (0–59)");
        return;
    }

    defaultTime = minutes * 60 + seconds;
    resetTimer();
}

startButton.addEventListener("click", startTimer);
pauseButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
setButton.addEventListener("click", setCustomTime);

updateDisplay();
