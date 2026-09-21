const startButton = document.getElementById("start-button");
const reactionBox = document.getElementById("reaction-box");
const message = document.getElementById("message");

const lastTimeText = document.getElementById("last-time");
const bestTimeText = document.getElementById("best-time");
const averageTimeText = document.getElementById("average-time");
const attemptsText = document.getElementById("attempts");

let waiting = false;
let ready = false;
let startTime = 0;
let timeoutId = null;

let times = JSON.parse(localStorage.getItem("reactionTimes")) || [];

updateStats();

startButton.addEventListener("click", startGame);
reactionBox.addEventListener("click", handleClick);

function startGame() {
    clearTimeout(timeoutId);

    waiting = true;
    ready = false;

    reactionBox.className = "waiting";
    message.textContent = "ESPERA...";

    startButton.disabled = true;

    const delay = Math.floor(Math.random() * 3000) + 2000;

    timeoutId = setTimeout(() => {
        waiting = false;
        ready = true;

        reactionBox.className = "ready";
        message.textContent = "CLICK";

        startTime = performance.now();
    }, delay);
}

function handleClick() {
    if (waiting) {
        clearTimeout(timeoutId);

        waiting = false;
        ready = false;

        reactionBox.className = "too-early";
        message.textContent = "MUY TEMPRANO";

        startButton.disabled = false;
        return;
    }

    if (!ready) {
        return;
    }

    const reactionTime = Math.round(performance.now() - startTime);

    times.push(reactionTime);

    localStorage.setItem(
        "reactionTimes",
        JSON.stringify(times)
    );

    ready = false;

    reactionBox.className = "";
    message.textContent = `${reactionTime} ms`;

    startButton.disabled = false;

    updateStats();
}

function updateStats() {
    if (times.length === 0) {
        lastTimeText.textContent = "--";
        bestTimeText.textContent = "--";
        averageTimeText.textContent = "--";
        attemptsText.textContent = "0";
        return;
    }

    const lastTime = times[times.length - 1];
    const bestTime = Math.min(...times);

    const total = times.reduce((sum, time) => {
        return sum + time;
    }, 0);

    const average = Math.round(total / times.length);

    lastTimeText.textContent = `${lastTime} ms`;
    bestTimeText.textContent = `${bestTime} ms`;
    averageTimeText.textContent = `${average} ms`;
    attemptsText.textContent = times.length;
}