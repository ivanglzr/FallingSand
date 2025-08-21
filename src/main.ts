const rows = 30;
const columns = 30;
const width = 700;
const height = 700;
const cellWidth = width / columns;
const cellHeight = height / rows;
const lineWidth = width / 200;
const clock = 100;
const emptyCellColor = "#fff";
const cellColor = "#5611aaff";

let dragged = false;
let prevCell = [0, 0];
let prevTime = Date.now();

const grid: string[][] = [];

for (let i = 0; i <= rows + 1; i++) {
  grid.push([]);
  for (let j = 0; j <= columns + 1; j++) grid[i].push(emptyCellColor);
}

const canvas = document.querySelector("#app") as HTMLCanvasElement;
canvas.width = width;
canvas.height = height;

const resetBtn = document.querySelector("#reset") as HTMLButtonElement;

const ctx = canvas.getContext("2d")!;
ctx.lineWidth = lineWidth;

function setupGrid() {
  const cellHeight = height / rows;
  const cellWidth = width / columns;

  //? Draw horizontal lines
  for (let i = 0; i <= rows; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * cellHeight);
    ctx.lineTo(width, i * cellHeight);
    ctx.stroke();
  }

  //? Draw verical lines
  for (let j = 0; j <= columns; j++) {
    ctx.beginPath();
    ctx.moveTo(j * cellWidth, 0);
    ctx.lineTo(j * cellWidth, height);
    ctx.stroke();
  }
}

function paintCell(ev: MouseEvent) {
  ev.preventDefault();

  if (!dragged) return;

  const leftMargin = (window.innerWidth - width) / 2;
  const upperMargin = (window.innerHeight - height) / 2;

  const x = ev.clientX - leftMargin;
  const y = ev.clientY - upperMargin;

  const row = Math.ceil(y / cellHeight);
  const col = Math.ceil(x / cellWidth);

  if (
    Date.now() - prevTime < clock &&
    prevCell[0] === row &&
    prevCell[1] === col
  )
    return;

  grid[row][col] = cellColor;

  prevTime = Date.now();
  prevCell = [row, col];
}

canvas.addEventListener("mousedown", () => (dragged = true));
canvas.addEventListener("mouseup", () => (dragged = false));
canvas.addEventListener("mousemove", paintCell);

function reset() {
  for (let i = 1; i <= rows; i++) {
    for (let j = 1; j <= columns; j++) {
      grid[i][j] = emptyCellColor;
    }
  }
}

resetBtn.addEventListener("click", reset);

function main() {
  for (let i = 1; i <= rows; i++) {
    for (let j = 1; j <= columns; j++) {
      ctx.fillStyle = grid[i][j];

      ctx.fillRect(
        (j - 1) * cellWidth,
        (i - 1) * cellHeight,
        cellWidth,
        cellHeight
      );
    }
  }

  for (let i = rows - 1; i > 0; i--) {
    for (let j = columns; j > 0; j--) {
      if (grid[i][j] == emptyCellColor) continue;

      grid[i][j] = emptyCellColor;

      let dir = 1;

      const rand = Math.random();

      if (rand < 0.5) dir = -1;

      if (grid[i + 1][j] == emptyCellColor) grid[i + 1][j] = cellColor;
      else if (grid[i + 1][j - dir] == emptyCellColor && j - dir != 0)
        grid[i + 1][j - dir] = cellColor;
      else if (grid[i + 1][j + dir] == emptyCellColor && j + dir != columns + 1)
        grid[i + 1][j + dir] = cellColor;
      else grid[i][j] = cellColor;
    }
  }

  setupGrid();
}

function init() {
  setInterval(main, clock);
}

init();
