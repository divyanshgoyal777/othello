const r = require("raylib");

const drawBoard = (board) => {
  const { x: startX, y: startY, rows, cols, cellSize, width, height } = board;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < cols; column++) {
      const x = startX + column * cellSize;
      const y = startY + row * cellSize;

      r.DrawRectangle(x, y, cellSize, cellSize, r.DARKGREEN);
      r.DrawRectangleLines(x, y, cellSize, cellSize, r.BLACK);
    }
  }

  r.DrawRectangleLinesEx({ x: startX, y: startY, width, height }, 4, r.BLACK);
};

const createGrid = (rows, cols, empty) => {
  const grid = [];

  for (let row = 0; row < rows; row++) {
    grid.push([]);

    for (let column = 0; column < cols; column++) {
      grid[row].push(empty);
    }
  }

  return grid;
};

const drawDiscs = (board, grid, discRadius, empty, players) => {
  const { x: startX, y: startY, cellSize } = board;
  const { white, black } = players;

  for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
    for (
      let columnIndex = 0;
      columnIndex < grid[rowIndex].length;
      columnIndex++
    ) {
      const cell = grid[rowIndex][columnIndex];

      if (cell !== empty) {
        const color = cell === white ? r.WHITE : r.BLACK;
        const borderColor = cell === black ? r.WHITE : r.BLACK;

        const center = {
          x: columnIndex * cellSize + cellSize / 2 + startX,
          y: rowIndex * cellSize + cellSize / 2 + startY,
        };

        r.DrawCircleV(center, discRadius, color);
        r.DrawCircleLines(center.x, center.y, discRadius, borderColor);
      }
    }
  }
};

module.exports = { drawBoard, createGrid, drawDiscs };
