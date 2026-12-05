const r = require("raylib");

const isMouseInside = (mouse, board) => {
  return (
    mouse.x >= board.x &&
    mouse.x <= board.x + board.width &&
    mouse.y >= board.y &&
    mouse.y < board.y + board.height
  );
};

const getClickedCell = (board) => {
  if (!r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) return null;

  const mouse = r.GetMousePosition();

  if (!isMouseInside(mouse, board)) return null;

  const col = Math.floor((mouse.x - board.x) / board.cellSize);
  const row = Math.floor((mouse.y - board.y) / board.cellSize);

  return { row, col };
};

module.exports = { getClickedCell };
