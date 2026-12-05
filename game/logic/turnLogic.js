const { isValidMove } = require("./moveLogic");

const hasValidMove = (world, player) => {
  const { grid } = world.game;
  const { game, directions, empty } = world;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[row].length; col++) {
      if (
        isValidMove(
          { ...game, currentPlayer: player },
          { row, col },
          directions,
          empty,
        )
      )
        return true;
    }
  }

  return false;
};

const isGameOver = (world) => {
  return !hasValidMove(world);
};

const manageTurn = (world) => {
  const { currentPlayer } = world.game;
  const { black, white } = world.players;

  const opponent = currentPlayer === black ? white : black;

  const opponentHasMove = hasValidMove(world, opponent);

  if (opponentHasMove) {
    world.game.currentPlayer = opponent;

    return { nextPlayer: opponent, skipped: false, gameOver: false };
  }

  const currentPlayerHasMove = hasValidMove(world, currentPlayer);

  if (currentPlayerHasMove) {
    return { nextPlayer: currentPlayer, skipped: true, gameOver: false };
  }

  world.game.gameOver = true;

  return { nextPlayer: null, skipped: false, gameOver: true };
};

module.exports = {
  hasValidMove,
  manageTurn,
  isGameOver,
};
