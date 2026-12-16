const image = document.querySelector("#carousel-img");
const forwardBtn = document.querySelector("#forward-btn");
const backwardBtn = document.querySelector("#backward-btn");
const autoForwardBtn = document.querySelector("#auto-forward");
const autoBackwardBtn = document.querySelector("#auto-backward");
const stopBtn = document.querySelector("#stop");
const images = [
    "./assets/cute-cat-a.png",
    "./assets/cute-cat-b.jpg",
    "./assets/cute-cat-c.jpg",
];
let currentIndex = 0;

function move(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  image.src = images[currentIndex];
}
forwardBtn.addEventListener("click", () => move(1));
backwardBtn.addEventListener("click", () => move(-1));
let timerId;

function startAuto(step) {
  autoForwardBtn.disabled = true;
  autoBackwardBtn.disabled = true;
  timerId = setInterval(() => move(step), 2000);
}

autoForwardBtn.addEventListener("click", () => startAuto(1));
autoBackwardBtn.addEventListener("click", () => startAuto(-1));

stopBtn.addEventListener("click", () => {
  clearInterval(timerId);
  autoForwardBtn.disabled = false;
  autoBackwardBtn.disabled = false;
});
