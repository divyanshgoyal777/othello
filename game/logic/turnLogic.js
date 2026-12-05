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
          world.players,
        )
      )
        return true;
    }
  }

  return false;
};

const manageTurn = (world) => {
  const { currentPlayer } = world.game;
  const { black, white } = world.players;
  const opponent = currentPlayer === black ? white : black;
  const opponentHasMove = hasValidMove(world, opponent);

  if (opponentHasMove) {
    world.game.currentPlayer = opponent;
    return;
  }

  const currentPlayerHasMove = hasValidMove(world, currentPlayer);

  if (currentPlayerHasMove) {
    return;
  }

  world.game.gameOver = true;

  return;
};

module.exports = {
  hasValidMove,
  manageTurn,
};
