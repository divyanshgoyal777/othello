const r = require("raylib");
const {
  isValidMove,
  makeMove,
  manageTurn,
  countDiscs,
} = require("./logic/gameLogic");

const updateDiscs = (world) => {
  const { game, players, discs } = world;

  const count = countDiscs(players, game);

  discs.black = count.black;
  discs.white = count.white;
};

const handlePlayingState = (world, position) => {
  const { game, gameState, directions, empty, players } = world;
  updateDiscs(world);

  if (position === null || game.gameOver) {
    gameState.current = gameState.startScreen;
  } else if (isValidMove(game, position, directions, empty, players)) {
    game.hasPlayed = makeMove(game, position, directions, empty, players);
    updateDiscs(world);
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

const handlePassTurn = (world, position) => {
  const { game, gameState } = world;

  if (game.hasPlayed) {
    manageTurn(world, position);
    gameState.current = gameState.playing;
    game.hasPlayed = false;
  }
  if (game.gameOver) gameState.current = gameState.gameOver;
};

module.exports = { handlePlayingState, handleGameOver, handlePassTurn };
