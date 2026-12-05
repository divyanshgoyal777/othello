const { getFlippableDiscs } = require("./directionLogic");

const isValidMove = (game, position, directions, empty) => {
  const { row, col } = position;

  if (game.grid[row][col] !== empty) return false;

  const flippableDiscs = getFlippableDiscs(game, position, directions);

  return flippableDiscs.length > 0;
};

const makeMove = (game, position, directions, empty) => {
  const { grid, currentPlayer } = game;
  const { row, col } = position;

  if (!isValidMove(game, position, directions, empty)) return false;

  const flippableDiscs = getFlippableDiscs(game, position, directions);

  grid[row][col] = currentPlayer;
  flipDiscs(flippableDiscs, game);

  return true;
};

const flipDiscs = (flippableDiscs, game) => {
  const { grid, currentPlayer } = game;

  for (const disc of flippableDiscs) {
    const { row, col } = disc;

    grid[row][col] = currentPlayer;
  }

  return game;
};

module.exports = {
  isValidMove,
  makeMove,
};
