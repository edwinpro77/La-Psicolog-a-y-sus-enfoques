const words = ["WUNDT", "FREUD", "MASLOW", "SKINNER", "GESTALT", "COGNICION", "INCONSCIENTE", "PAVLOV", "ERIKSON", "CONDUCTISMO"];
const gridSize = 12;
const canvas = document.getElementById("sopa-canvas");
const ctx = canvas.getContext("2d");
const cellSize = canvas.width / gridSize;
let grid = Array.from({ length: gridSize }, () => Array(gridSize).fill(''));

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = "20px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      let char = grid[y][x] || randomChar();
      ctx.fillStyle = "#f0f0f0";
      ctx.fillText(char, x * cellSize + cellSize / 2, y * cellSize + cellSize / 2);
    }
  }
}

function randomChar() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  return chars[Math.floor(Math.random() * chars.length)];
}

function placeWord(word) {
  let placed = false;
  while (!placed) {
    let dir = Math.random() < 0.5 ? "H" : "V";
    let x = Math.floor(Math.random() * gridSize);
    let y = Math.floor(Math.random() * gridSize);

    if (dir === "H" && x + word.length <= gridSize) {
      if (word.split('').every((c, i) => !grid[y][x + i] || grid[y][x + i] === c)) {
        word.split('').forEach((c, i) => grid[y][x + i] = c);
        placed = true;
      }
    } else if (dir === "V" && y + word.length <= gridSize) {
      if (word.split('').every((c, i) => !grid[y + i][x] || grid[y + i][x] === c)) {
        word.split('').forEach((c, i) => grid[y + i][x] = c);
        placed = true;
      }
    }
  }
}

function fillGrid() {
  words.forEach(word => placeWord(word.toUpperCase()));
}

function populateWordList() {
  const ul = document.getElementById("words");
  words.forEach(w => {
    const li = document.createElement("li");
    li.textContent = w;
    ul.appendChild(li);
  });
}

fillGrid();
drawGrid();
populateWordList();
