const r = require("raylib");

const drawResult = (world) => {
  const isTied = world.discs.black === world.discs.white;
  const winner = isTied
    ? "Game Tied!"
    : world.discs.black > world.discs.white
      ? "Black Won!"
      : "White Won!";

  r.DrawText("Game Finish!", 420, 450, 100, r.RED);
  r.DrawText(`${winner}`, 450, 550, 100, r.RED);
};

const drawDetails = (world) => {
  const { game, board } = world;
  const player = game.currentPlayer === 1 ? "Black" : "White";

  r.DrawText(`${player}'s Turn :)`, 10, 10, 40, r.BLACK);

  if (game.isInvalidMove) {
    r.DrawText("Invalid Move!", 10, 60, 40, r.RED);
  }

  r.DrawText(
    "Othello",
    board.width - r.MeasureText("Othello", 100) + 30,
    20,
    100,
    r.BLACK,
  );
  r.DrawText(
    `Black: ${world.discs.black}`,
    100,
    board.height + 150,
    40,
    r.BLACK,
  );
  r.DrawText(
    `White: ${world.discs.white}`,
    1150,
    board.height + 150,
    40,
    r.BLACK,
  );

  if (game.gameOver) {
    drawResult(world);
  }
};

const drawDiscStack = () => {
  r.DrawRectangle(150, 247, 110, 7, r.WHITE);
  r.DrawRectangle(150, 240, 110, 7, r.GRAY);
};

const drawDiscsCollector = (world) => {
  r.DrawRectangleRounded(
    { x: 135, y: 130, width: 250, height: 850 },
    2,
    50,
    r.BLACK,
  );
  r.DrawRectangleRounded(
    { x: 1015, y: 130, width: 250, height: 850 },
    2,
    50,
    r.BLACK,
  );
  drawDiscStack();
};

module.exports = { drawResult, drawDetails, drawDiscStack, drawDiscsCollector };
