// Define all states and their folder paths
const states = {
  idle: 'assets/bmo_faces/idle/',
  listening: 'assets/bmo_faces/listening/',
  thinking: 'assets/bmo_faces/thinking/',
  speaking: 'assets/bmo_faces/speaking/',
  error: 'assets/bmo_faces/error/',
  capturing: 'assets/bmo_faces/capturing/',
  warmup: 'assets/bmo_faces/warmup/'
};

// Store images for each state
const images = {};
for (let state in states) {
  // Hardcode number of images per folder for now (update if needed)
  images[state] = [];
  for (let i = 1; i <= 3; i++) { // adjust number of images per folder
    images[state].push(`${states[state]}${state}${i}.png`);
  }
}

// Reference to image element
const bmoFace = document.getElementById('bmo-face');

let currentState = 'idle';
let currentIndex = 0;
let interval;

// Function to animate a state
function animateState(state) {
  clearInterval(interval);
  currentState = state;
  currentIndex = 0;

  const frames = images[state];
  if (!frames || frames.length === 0) return;

  interval = setInterval(() => {
    bmoFace.src = frames[currentIndex];
    currentIndex = (currentIndex + 1) % frames.length;
  }, 300); // change 300ms for faster/slower animation
}

// Initial state
animateState('idle');

// Button handler
function setState(state) {
  animateState(state);
}