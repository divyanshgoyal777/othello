const isInsideBoard = (grid, row, col) => {
  return row < grid.length && row >= 0 && col < grid.length && col >= 0;
};

const checkDirection = (game, position, direction, players) => {
  const { grid, currentPlayer } = game;
  const opponent =
    currentPlayer === players.black ? players.white : players.black;
  const opponentDiscs = [];

  let row = position.row + direction.row;
  let col = position.col + direction.col;

  while (isInsideBoard(grid, row, col)) {
    if (grid[row][col] === opponent) {
      opponentDiscs.push({ row, col });
    } else if (grid[row][col] === currentPlayer) {
      return opponentDiscs;
    } else {
      return [];
    }

    row += direction.row;
    col += direction.col;
  }

  return [];
};

const getFlippableDiscs = (game, position, directions, players) => {
  const flippableDiscs = [];

  for (const direction of directions) {
    flippableDiscs.push(...checkDirection(game, position, direction, players));
  }

  return flippableDiscs;
};

module.exports = {
  checkDirection,
  getFlippableDiscs,
};
