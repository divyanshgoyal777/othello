const r = require("raylib");

const calcBoardConfig = (board, screen, verticalShift) => {
  board.cellSize = Math.floor(
    Math.min(
      screen.width - 2 * board.margin,
      screen.height - 2 * board.margin,
    ) / board.cols,
  );
  board.width = board.cellSize * board.cols;
  board.height = board.cellSize * board.rows;
  board.x = (screen.width - board.width) / 2;
  board.y = (screen.height - board.height) / 2 + verticalShift;
};

const drawBoard = (board) => {
  const { x: startX, y: startY, rows, cols, cellSize, width, height } = board;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < cols; column++) {
      const x = startX + column * cellSize;
      const y = startY + row * cellSize;

      const color =
        (row + column) % 2 === 0
          ? r.Color(32, 125, 78, 255)
          : r.Color(26, 110, 68, 255);

      r.DrawRectangle(x, y, cellSize, cellSize, color);
      r.DrawRectangleLines(
        x + 1,
        y + 1,
        cellSize - 2,
        cellSize - 2,
        r.Color(255, 255, 255, 22),
      );
      r.DrawRectangleLines(x, y, cellSize, cellSize, r.Color(12, 75, 48, 200));
    }
  }

  r.DrawRectangleLinesEx({ x: startX, y: startY, width, height }, 20, r.BLACK);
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
  const { white } = players;

  for (let rowIndex = 0; rowIndex < grid.length; rowIndex++) {
    for (
      let columnIndex = 0;
      columnIndex < grid[rowIndex].length;
      columnIndex++
    ) {
      const cell = grid[rowIndex][columnIndex];

      if (cell === empty) continue;

      const isWhite = cell === white;
      const color = isWhite ? r.WHITE : r.BLACK;
      const borderColor = isWhite
        ? r.Color(170, 170, 170, 255)
        : r.Color(10, 10, 10, 255);

      const center = {
        x: columnIndex * cellSize + cellSize / 2 + startX,
        y: rowIndex * cellSize + cellSize / 2 + startY,
      };

      r.DrawCircle(
        center.x + 2,
        center.y + 4,
        discRadius,
        r.Color(0, 0, 0, 65),
      );
      r.DrawCircle(center.x, center.y, discRadius, borderColor);
      r.DrawCircle(center.x, center.y - 1, discRadius - 2, color);
    }
  }
};

module.exports = { calcBoardConfig, drawBoard, createGrid, drawDiscs };
