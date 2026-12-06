const r = require("raylib");
const {
  isValidMove,
  makeMove,
  manageTurn,
  countDiscs,
} = require("./logic/gameLogic");

const updateDiscs = (game, players, discs) => {
  const count = countDiscs(players, game);

  discs.blackScore = count.blackScore;
  discs.whiteScore = count.whiteScore;
  discs.blackRemaining = discs.totalBlack - discs.placedBlack;
  discs.whiteRemaining = discs.totalWhite - discs.placedWhite;
};

const updatePlacedDiscs = (currentPlayer, players, discs) => {
  if (currentPlayer === players.black) {
    discs.placedBlack++;
  } else {
    discs.placedWhite++;
  }
};

const handlePlayingState = (world, position) => {
  const { game, gameState, directions, empty, players, discs } = world;

  updateDiscs(game, players, discs);

  if (position === null || game.gameOver) {
    return;
  }

  const currentPlayer = game.currentPlayer;

  game.hasPlayed = makeMove(game, position, directions, empty, players);

  if (game.hasPlayed) {
    updatePlacedDiscs(currentPlayer, players, discs);
    updateDiscs(game, players, discs);

    gameState.current = gameState.passTurn;
    game.isInvalidMove = false;
  } else {
    r.PlaySound(game.invalidMoveSound);
    game.isInvalidMove = true;
  }
};

const handleGameOver = (game, gameState) => {
  game.gameOver = true;
  gameState.current = gameState.startScreen;
};

const handlePassTurn = (world) => {
  const { game, gameState } = world;

  if (game.hasPlayed) {
    manageTurn(world);
    gameState.current = gameState.playing;
    game.hasPlayed = false;
  }
  if (game.gameOver) gameState.current = gameState.gameOver;
};

module.exports = { handlePlayingState, handleGameOver, handlePassTurn };
