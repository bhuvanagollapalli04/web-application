const textDisplay = document.getElementById("text-display");
const inputText = document.getElementById("input-text");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const highscoreDisplay = document.getElementById("highscore");
const resetBtn = document.getElementById("reset-btn");
const timerSelect = document.getElementById("timer-select");

const texts = [
  "The quick brown fox jumps over the lazy dog.",
  "JavaScript is a versatile programming language.",
  "Practice makes perfect when learning to type.",
  "Typing speed improves with regular exercises.",
  "Web development opens doors to endless creativity.",
  "Consistent practice is the key to improvement."
];

let currentText = "";
let time = parseInt(timerSelect.value);
let timer = null;
let highScore = localStorage.getItem("highscore") || 0;

highscoreDisplay.textContent = highScore;

function loadText() {
  currentText = texts[Math.floor(Math.random() * texts.length)];
  // Wrap each letter in a span for highlighting
  textDisplay.innerHTML = currentText.split("").map(char => `<span>${char}</span>`).join("");
  inputText.value = "";
  time = parseInt(timerSelect.value);
  timeDisplay.textContent = time;
  wpmDisplay.textContent = 0;
  accuracyDisplay.textContent = 100;
  clearInterval(timer);
  timer = null;
}

inputText.addEventListener("input", () => {
  const typed = inputText.value.split("");
  const textSpans = textDisplay.querySelectorAll("span");
  let correct = 0;

  typed.forEach((char, i) => {
    if (textSpans[i]) {
      if (char === textSpans[i].textContent) {
        textSpans[i].classList.add("correct");
        textSpans[i].classList.remove("incorrect");
        correct++;
      } else {
        textSpans[i].classList.add("incorrect");
        textSpans[i].classList.remove("correct");
      }
    }
  });

  // Remove styling for remaining letters
  for (let i = typed.length; i < textSpans.length; i++) {
    textSpans[i].classList.remove("correct", "incorrect");
  }

  const accuracy = Math.floor((correct / typed.length) * 100) || 100;
  accuracyDisplay.textContent = accuracy;

  const wordsTyped = typed.join("").trim().split(/\s+/).length;
  const elapsedTime = parseInt(timerSelect.value) - time;
  wpmDisplay.textContent = elapsedTime > 0 ? Math.floor((wordsTyped / elapsedTime) * 60) : 0;

  if (!timer) {
    timer = setInterval(() => {
      time--;
      timeDisplay.textContent = time;
      if (time <= 0) {
        clearInterval(timer);
        const finalWPM = Math.floor((wordsTyped / parseInt(timerSelect.value)) * 60);
        if (finalWPM > highScore) {
          highScore = finalWPM;
          localStorage.setItem("highscore", highScore);
          highscoreDisplay.textContent = highScore;
          alert(`Time's up! New High Score: ${finalWPM} WPM`);
        } else {
          alert(`Time's up! Your WPM: ${finalWPM}`);
        }
        loadText();
      }
    }, 1000);
  }
});

resetBtn.addEventListener("click", loadText);
timerSelect.addEventListener("change", loadText);

// Initial load
loadText();
