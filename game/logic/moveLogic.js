const { getFlippableDiscs } = require("./directionLogic");

const isValidMove = (state, position, directions, empty) => {
  const { row, col } = position;

  if (state.grid[row][col] !== empty) return false;

  const flippableDiscs = getFlippableDiscs(state, position, directions);

  if (flippableDiscs.length === 0) return false;

  return true;
};

const makeMove = (state, position, directions, empty) => {
  const { grid, currentPlayer } = state;
  const { row, col } = position;

  if (!isValidMove(state, position, directions, empty)) return false;

  const flippableDiscs = getFlippableDiscs(state, position, directions);

  grid[row][col] = currentPlayer;
  flipDiscs(flippableDiscs, state);

  return true;
};

const flipDiscs = (flippableDiscs, state) => {
  const { grid, currentPlayer } = state;

  for (const disc of flippableDiscs) {
    const { row, col } = disc;

    grid[row][col] = currentPlayer;
  }
  return state;
};

module.exports = {
  isValidMove,
  makeMove,
};
