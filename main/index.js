// FLOATING HEARTS BACKGROUND
const heartsContainer = document.querySelector('.hearts');

for (let i = 0; i < 30; i++) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 20 + 14) + 'px';
  heart.style.animationDuration = (Math.random() * 8 + 6) + 's';
  heart.style.animationDelay = Math.random() * 5 + 's';
  heartsContainer.appendChild(heart);
}

const bgMusic = document.getElementById('bgMusic');
const successSound = document.getElementById('successSound');

// AUDIO MANAGEMENT (Muted by default to bypass strict browser rules)
bgMusic.muted = false; 

function startPuzzle() {
  document.getElementById('introSection').classList.add('hidden');
  document.getElementById('puzzleSection').classList.remove('hidden');
  
  // Try catching autoplay restrictions safely
  bgMusic.play().catch(err => console.log("Audio autoplay prevented. Playing upon interaction."));
  createPuzzle();
}

// FIXED & OPTIMIZED SLIDING PUZZLE LOGIC
const grid = document.getElementById('puzzleGrid');
let pieces = [];
// IMPORTANT: Adjust filename casing here if needed (e.g., 'photo.jpg' vs 'photo.JPG')
const IMAGE_SRC = 'photo.JPG'; 

function createPuzzle() {
  const order = [...Array(9).keys()];
  // Guaranteed mix-up
  do {
    order.sort(() => Math.random() - 0.5);
  } while (order.every((p, i) => p === i)); // Ensures it's never pre-solved
  
  pieces = order;
  renderPuzzle();
}

function renderPuzzle() {
  grid.innerHTML = '';
  
  pieces.forEach((piece, index) => {
    const div = document.createElement('div');
    div.className = 'piece';
    div.draggable = true;
    div.dataset.index = index;
    div.dataset.value = piece;
    
    // MATHEMATICALLY CORRECT % SLICING FOR A 3x3 GRID
    // Row/Col combinations translate cleanly to 0%, 50%, and 100% background anchor points.
    const xPct = (piece % 3) * 50;
    const yPct = Math.floor(piece / 3) * 50;
    
    div.style.backgroundImage = `url('${IMAGE_SRC}')`;
    div.style.backgroundPosition = `${xPct}% ${yPct}%`;
    
    // Drag & Drop Listeners
    div.addEventListener('dragstart', dragStart);
    div.addEventListener('dragover', dragOver);
    div.addEventListener('drop', drop);
    
    grid.appendChild(div);
  });
}

let dragged;

function dragStart() {
  dragged = this;
}

function dragOver(e) {
  e.preventDefault();
}

function drop() {
  const from = parseInt(dragged.dataset.index);
  const to = parseInt(this.dataset.index);
  
  // Swap positions in structural array
  [pieces[from], pieces[to]] = [pieces[to], pieces[from]];
  
  renderPuzzle();
  checkPuzzle();
}

function checkPuzzle() {
  const solved = pieces.every((p, i) => p === i);
  
  if (solved) {
    document.getElementById('successText').classList.remove('hidden');
    document.getElementById('nextBtn').classList.remove('hidden');
    
    successSound.play().catch(e => console.log("Sound played"));
    
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 }
    });
  }
}

document.getElementById('nextBtn').addEventListener('click', () => {
  document.getElementById('puzzleSection').classList.add('hidden');
  document.getElementById('questionSection').classList.remove('hidden');
});

// NO BUTTON ESCAPE CHAOS
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

const noTexts = [
  "Wrong answer 😒",
  "Access denied",
  "Nice try 😂",
  "Illegal option",
  "System error",
  "Think again 😌"
];

let hoverCount = 0;
let yesScale = 1;

noBtn.addEventListener('mouseover', () => {
  hoverCount++;
  const area = document.querySelector('.btn-area');
  
  // Safeguard borders so it stays completely enclosed in the visible container card
  const maxX = area.clientWidth - noBtn.clientWidth;
  const maxY = area.clientHeight - noBtn.clientHeight;
  
  const randomX = Math.max(0, Math.floor(Math.random() * maxX));
  const randomY = Math.max(0, Math.floor(Math.random() * maxY));
  
  noBtn.style.left = randomX + 'px';
  noBtn.style.top = randomY + 'px';
  
  // Shrink the No Button down
  noBtn.style.transform = `scale(${Math.max(0.3, 1 - hoverCount * 0.08)})`;
  noBtn.innerText = noTexts[Math.floor(Math.random() * noTexts.length)];
  
  // Scale the Yes Button Up
  yesScale += 0.25;
  yesBtn.style.transform = `translateY(-50%) scale(${yesScale})`;
  
  if (hoverCount > 7) {
    noBtn.style.display = 'none';
  }
});

// YES SELECTION
yesBtn.addEventListener('click', () => {
  document.getElementById('questionSection').classList.add('hidden');
  document.getElementById('contractSection').classList.remove('hidden');
});

// RENEW SUCCESS CONTRACT
document.getElementById('renewBtn').addEventListener('click', () => {
  const name = document.getElementById('nameInput').value.trim();
  
  if (name === '') {
    alert('Please type your beautiful name 😌');
    return;
  }
  
  document.getElementById('contractSection').classList.add('hidden');
  document.getElementById('finalSection').classList.remove('hidden');
  
  confetti({
    particleCount: 400,
    spread: 150,
    origin: { y: 0.6 }
  });
});