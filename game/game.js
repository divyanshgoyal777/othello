const { createGrid } = require("./board");
const { setDefaultDiscs } = require("./logic/gameLogic");

const createGame = (board, players, empty, sounds) => {
  const grid = createGrid(board.rows, board.cols, empty);

  setDefaultDiscs(grid, players);

  return {
    grid,
    currentPlayer: players.black,
    gameOver: false,
    hasPlayed: false,
    isInvalidMove: false,
    sounds,
    blackScore: 2,
    whiteScore: 2,
  };
};

const createGameState = () => ({
  startScreen: "start_screen",
  playing: "playing",
  passTurn: "pass_turn",
  gameOver: "game_over",
  current: "start_screen",
});

module.exports = { createGame, createGameState };
