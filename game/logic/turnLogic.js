const { isValidMove } = require("./moveLogic");

const hasValidMove = (world, player) => {
  const { grid } = world.state;
  const { empty } = world;

  for (let row = 0; row < grid.length; row++) {
    for (let column = 0; column < grid[row].length; column++) {
      if (grid[row][column] === empty && isValidMove(grid, row, column, player))
        return true;
    }
  }

  return false;
};

const isGameOver = (world) => {
  const { black, white } = world.players;

  return !hasValidMove(world, black) && !hasValidMove(world, white);
};

const manageTurn = (world) => {
  const { currentPlayer } = world.state;
  const { black, white } = world.players;

  const opponent = currentPlayer === black ? white : black;

  const opponentHasMove = hasValidMove(world, opponent);

  if (opponentHasMove) {
    world.state.currentPlayer = opponent;

    return { nextPlayer: opponent, skipped: false, gameOver: false };
  }

  const currentPlayerHasMove = hasValidMove(world, currentPlayer);

  if (currentPlayerHasMove) {
    return { nextPlayer: currentPlayer, skipped: true, gameOver: false };
  }

  world.state.gameOver = true;

  return { nextPlayer: null, skipped: false, gameOver: true };
};

module.exports = {
  hasValidMove,
  manageTurn,
  isGameOver,
};
