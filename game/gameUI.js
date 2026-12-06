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

const drawDiscStack = (x, y, count, color) => {
  const discWidth = 110;
  const discHeight = 20;
  const gap = 2;

  for (let i = 0; i < count; i++) {
    const discY = y + i * (discHeight + gap);

    r.DrawRectangle(x, discY, discWidth, discHeight, color);
  }
};

const drawDiscsCollector = (world) => {
  const { discs } = world;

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

  const blackRemaining = discs.totalBlack - discs.black;
  const whiteRemaining = discs.totalWhite - discs.white;

  drawDiscStack(205, 247, blackRemaining, r.DARKGRAY);
  drawDiscStack(1085, 247, whiteRemaining, r.WHITE);
};

module.exports = { drawResult, drawDetails, drawDiscStack, drawDiscsCollector };
