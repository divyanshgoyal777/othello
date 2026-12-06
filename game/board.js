const r = require("raylib");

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

      for (let i = 0; i < 5; i++) {
        const shadeRadius = discRadius - 5 - i * 2;

        if (shadeRadius <= 0) break;

        const shade = isWhite
          ? r.Color(255, 255, 255, 18 - i * 2)
          : r.Color(255, 255, 255, 15 - i * 2);

        r.DrawCircle(center.x, center.y - 2, shadeRadius, shade);
      }
      r.DrawEllipse(
        center.x - discRadius * 0.22,
        center.y - discRadius * 0.32,
        discRadius * 0.42,
        discRadius * 0.19,
        r.Color(255, 255, 255, isWhite ? 150 : 90),
      );
      r.DrawCircle(
        center.x - discRadius * 0.35,
        center.y - discRadius * 0.35,
        discRadius * 0.07,
        r.Color(255, 255, 255, 180),
      );
    }
  }
};

module.exports = { drawBoard, createGrid, drawDiscs };
