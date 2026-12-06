const { createGrid } = require("../board");
const { checkDirection, getFlippableDiscs } = require("./directionLogic"); // vaishnavi
const { isValidMove, makeMove } = require("./moveLogic"); // vaishnavi
const { countDiscs } = require("./scoreLogic"); // divyansh
const { hasValidMove, manageTurn } = require("./turnLogic"); // divyansh

const setDefaultDiscs = (grid, players) => {
  grid[3][3] = players.white;
  grid[3][4] = players.black;
  grid[4][3] = players.black;
  grid[4][4] = players.white;
};

const reset = (world) => {
  const { game, gameState, discs, board, empty, players } = world;

  game.grid = createGrid(board.rows, board.cols, empty);

  setDefaultDiscs(game.grid, players);
  game.currentPlayer = players.black;
  game.gameOver = false;
  game.hasPlayed = false;
  game.isInvalidMove = false;

  gameState.current = gameState.startScreen;
  game.whiteScore = 2;
  game.blackScore = 2;
  discs.placedBlack = 2;
  discs.placedWhite = 2;
};

module.exports = {
  setDefaultDiscs,
  checkDirection,
  getFlippableDiscs,
  isValidMove,
  makeMove,
  countDiscs,
  hasValidMove,
  manageTurn,
  reset,
};
