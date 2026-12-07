const r = require("raylib");
const { getFlippableDiscs } = require("./directionLogic");

const isValidMove = (game, position, directions, empty, players) => {
  const { row, col } = position;

  if (game.grid[row][col] !== empty) return false;

  const flippableDiscs = getFlippableDiscs(game, position, directions, players);

  return flippableDiscs.length > 0;
};

const makeMove = (game, position, directions, empty, players) => {
  const { grid, currentPlayer } = game;

  if (!isValidMove(game, position, directions, empty, players)) return false;

  const { row, col } = position;

  const flippableDiscs = getFlippableDiscs(game, position, directions, players);

  grid[row][col] = currentPlayer;

  r.PlaySound(game.sounds.placeDisc);

  game.placeDiscTime = r.GetTime();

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
