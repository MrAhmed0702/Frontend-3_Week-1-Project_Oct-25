const setAlarmBtn = document.getElementById("setAlarm");
const alarmsContainer = document.getElementById("alarms");

let timers = [];

setAlarmBtn.addEventListener("click", () => {
  const hours = +document.getElementById("hours").value || 0;
  const minutes = +document.getElementById("minutes").value || 0;
  const seconds = +document.getElementById("seconds").value || 0;

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  if (totalSeconds <= 0) {
    alert("Please set a valid time!");
    return;
  }


  createTimer(totalSeconds);
  document.getElementById("hours").value = "";
  document.getElementById("minutes").value = "";
  document.getElementById("seconds").value = "";
});

function createTimer(totalSeconds) {
  const timerObj = { timeLeft: totalSeconds, interval: null };

  const timerDiv = document.createElement("div");
  timerDiv.className = "timer";

  const timerLabel = document.createElement("p");
  timerLabel.textContent = "Time Left:";

  const timeDisplay = document.createElement("p");
  timeDisplay.textContent = formatTime(totalSeconds);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    clearInterval(timerObj.interval);
    timerDiv.remove();
    timers = timers.filter(t => t !== timerObj);
  });

  timerDiv.append(timerLabel, timeDisplay, deleteBtn);
  alarmsContainer.appendChild(timerDiv);

  timerObj.interval = setInterval(() => {
    timerObj.timeLeft--;
    if (timerObj.timeLeft <= 0) {
      clearInterval(timerObj.interval);
      handleTimerEnd(timerDiv);
    } else {
      timeDisplay.textContent = formatTime(timerObj.timeLeft);
    }
  }, 1000);

  timers.push(timerObj);
}

function handleTimerEnd(timerDiv) {
  timerDiv.innerHTML = `
    <div class="timer-done">
      Timer Is Up!
      <button id="stop">Stop</button>
    </div>
  `;
  playAlarm();
  timerDiv.querySelector("#stop").addEventListener("click", () => {
    timerDiv.remove();
  });
}

function formatTime(totalSeconds) {
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const s = String(totalSeconds % 60).padStart(2, "0");
  return `${h} : ${m} : ${s}`;
}

function playAlarm() {
  const sound = new Audio("bing.mp3");
  sound.play();
}
