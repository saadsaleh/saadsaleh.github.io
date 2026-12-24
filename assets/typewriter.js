const focusWord = document.querySelector(".focus-word");
const focusToggle = document.querySelector(".focus-toggle");
const heroVisual = document.querySelector(".hero-visual");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const topics = [
  "Brain-inspired AI",
  "Edge AI algorithms",
  "Attention-based models",
  "Neural networks",
  "Signal processing",
  "Hardware co-design"
];

let topicIndex = 0;
let characterCount = topics[0].length;
let deleting = true;
let timer;

function tick() {
  const topic = topics[topicIndex];
  characterCount += deleting ? -1 : 1;
  focusWord.textContent = topic.slice(0, characterCount);

  if (deleting && characterCount === 0) {
    topicIndex = (topicIndex + 1) % topics.length;
    deleting = false;
  } else if (!deleting && characterCount === topic.length) {
    deleting = true;
    timer = setTimeout(tick, 2200);
    return;
  }

  timer = setTimeout(tick, deleting ? 45 : 85);
}

function pause() {
  clearTimeout(timer);
  focusWord.textContent = topics[topicIndex];
  characterCount = topics[topicIndex].length;
  deleting = true;
  focusWord.classList.remove("is-typing");
  heroVisual.classList.add("animation-paused");
  focusToggle.textContent = "Resume animations";
}

function resume() {
  focusWord.classList.add("is-typing");
  heroVisual.classList.remove("animation-paused");
  focusToggle.textContent = "Pause animations";
  timer = setTimeout(tick, 2200);
}

focusToggle.addEventListener("click", () => {
  if (focusWord.classList.contains("is-typing")) {
    pause();
  } else {
    resume();
  }
});

function updateMotionPreference() {
  pause();
  focusToggle.hidden = motionPreference.matches;
  if (!motionPreference.matches) {
    resume();
  }
}

motionPreference.addEventListener("change", updateMotionPreference);
updateMotionPreference();
