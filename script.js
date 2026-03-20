// trigger the move every second (setInterval())

const TRACK_LENGTH = 70; //sometimes constant variables are in CAPS

const startBtn = document.getElementById("startBtn");
const messageEl = document.getElementById("message");
const trackEl = document.getElementById("track");
const scores = document.getElementById("scores")

let tortoisePosition = 1;
let harePosition = 1;
let raceIntervalId = null;
let stepCount = 0;

let tortoiseScore = 0;
let hareScore = 0;

// start the race w/ a button click
startBtn.addEventListener("click", startRace);

function startRace() {
  tortoisePosition = 0;
  harePosition = 0;

  messageEl.textContent = "BANG! Aaaand they're off!";

  startBtn.disabled = true;

  // avoids double tracks
  if (raceIntervalId !== null) {
    clearInterval(raceIntervalId);
  }
  raceIntervalId = setInterval(raceStep, 1000);
}

function raceStep() {
  stepCount += 1;
  // move the tortoise randomly (Math.random())
  moveTortoise();

  // move the hare randomly
  moveHare();

  // fix position if they go beyond the range (0 - 70)
  clampPositions();

  // when one of the animals reaches 70+, show result message
  if (tortoisePosition >= TRACK_LENGTH || harePosition >= TRACK_LENGTH) {
    clearInterval(raceIntervalId);
    raceIntervalId = null;
    showResult();
    startBtn.disabled = false;
  }

  // render the track w/ the new positions
  renderTrack();
}

function moveTortoise() {
  let roll = Math.floor(Math.random() * 10) + 1;

  if (roll >= 1 && roll <= 5) {
    // 1 - 5 fast plod
    tortoisePosition += 4;
  } else if (roll >= 6 && roll <= 7) {
    // 6 - 7 slip
    tortoisePosition -= 5;
  } else {
    // 8 - 10 slow plod
    tortoisePosition += 1;
  }
}

function moveHare() {
  let roll = Math.floor(Math.random() * 10) + 1;

  if (roll >= 1 && roll <= 2) {
    // 1 - 2 little rest
    harePosition -= 2;
  } else if (roll >= 3 && roll <= 4) {
    // 3 - 4 big rest
    harePosition -= 4;
  } else if (roll >= 5 && roll <= 6) {
    // 5 - 6 big slip
    harePosition -= 6;
  } else if (roll >= 7 && roll <= 8) {
    // 7 - 8 big hop
    harePosition += 4;
  } else if (roll >= 9 && roll <= 10) {
    // 9 - 10 full sprint
    harePosition += 6;
  }
}

function clampPositions() {
  tortoisePosition = Math.min(TRACK_LENGTH, Math.max(1, tortoisePosition));
  harePosition = Math.min(TRACK_LENGTH, Math.max(1, harePosition));
}

function renderTrack() {
  trackEl.innerHTML = "";

  for (let i = 1; i <= TRACK_LENGTH; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    let isTortoiseHere = tortoisePosition === i;
    let isHareHere = harePosition === i;

    if (isTortoiseHere && isHareHere) {
      cell.classList.add("both");
      cell.textContent = "💥";
    } else if (isTortoiseHere) {
      cell.classList.add("tortoise");
      cell.textContent = "🐢";
    } else if (isHareHere) {
      cell.classList.add("hare");
      cell.textContent = "🐇";
    }

    trackEl.appendChild(cell);
  }
}

function updateScoreboard() {
  scores.textContent = `Hare: ${hareScore} — Tortoise: ${tortoiseScore}`
}

function showResult() {
  if (tortoisePosition >= TRACK_LENGTH && harePosition >= TRACK_LENGTH) {
    messageEl.textContent = "It's a TIE!";
    tortoiseScore += 1;
    hareScore += 1;
  } else if (tortoisePosition >= TRACK_LENGTH) {
    messageEl.textContent = "The TORTOISE WINS!";
    tortoiseScore += 1;
  } else if (harePosition >= TRACK_LENGTH) {
    messageEl.textContent = "The HARE WINS!";
    hareScore += 1;
  } else {
    messageEl.textContent = "The race has stopped...";
  }

  console.log(`Hare: ${hareScore} — Tortoise: ${tortoiseScore}`);

  updateScoreboard();
}

// initial redner of empty track
renderTrack();
