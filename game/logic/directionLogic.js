const isInsideBoard = (grid, row, col) => {
  return row < grid.length && row >= 0 && col < grid.length && col >= 0;
};

const checkDirection = (state, position, direction) => {
  const { grid, currentPlayer } = state;
  const opponent = currentPlayer === 1 ? 2 : 1;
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

const getFlippableDiscs = (state, position, directions) => {
  const flippableDiscs = [];

  for (const direction of directions) {
    flippableDiscs.push(...checkDirection(state, position, direction));
  }

  return flippableDiscs;
};

module.exports = {
  checkDirection,
  getFlippableDiscs,
};
