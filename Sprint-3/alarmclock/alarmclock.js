function updateHeading(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");

  document.getElementById("timeRemaining").innerText = `Time Remaining: ${mm}:${ss}`;
} 
function setAlarm() { 
   const input = document.getElementById("alarmSet");
  let secondsLeft = Number(input.value);
  console.log(updateHeading(secondsLeft));

if (secondsLeft <= 0) return; 

  timerId = setInterval(() => {
    secondsLeft--;
    updateHeading(secondsLeft);

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      playAlarm();
    }
  }, 1000);
} 

// DO NOT EDIT BELOW HERE

var audio = new Audio("alarmsound.mp3");

function setup() {
  document.getElementById("set").addEventListener("click", () => {
    setAlarm();
  });

  document.getElementById("stop").addEventListener("click", () => {
    pauseAlarm();
  });
}

function playAlarm() {
  audio.play();
}

function pauseAlarm() {
  audio.pause();
}

window.onload = setup;
