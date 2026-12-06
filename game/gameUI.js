const r = require("raylib");
const { drawBoard, drawDiscs } = require("./board");

const drawCollectors = () => {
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
};

const drawScores = (board, world) => {
  r.DrawRectangleRounded(
    { x: 60, y: board.height + 135, width: 240, height: 65 },
    0.3,
    10,
    r.Color(35, 40, 45, 255),
  );

  r.DrawText(
    `Black: ${world.game.blackScore}`,
    100,
    board.height + 150,
    40,
    r.WHITE,
  );

  r.DrawRectangleRounded(
    { x: 1110, y: board.height + 135, width: 240, height: 65 },
    0.3,
    10,
    r.Color(35, 40, 45, 255),
  );

  r.DrawText(
    `White: ${world.game.whiteScore}`,
    1150,
    board.height + 150,
    40,
    r.WHITE,
  );
};

const drawTitle = (board) => {
  r.DrawText(
    "Othello",
    board.width - r.MeasureText("Othello", 100) + 35,
    7,
    100,
    r.WHITE,
  );
  r.DrawText(
    "Othello",
    board.width - r.MeasureText("Othello", 100) + 30,
    10,
    100,
    r.BLACK,
  );

  r.DrawText("A MINUTE TO LEARN... A LIFETIME TO MASTER", 332, 98, 30, r.WHITE);

  r.DrawText(
    "A MINUTE TO LEARN... A LIFETIME TO MASTER",
    330,
    100,
    30,
    r.BLACK,
  );
};

const drawInvalidMove = (game) => {
  if (game.isInvalidMove) {
    r.DrawRectangleRounded(
      { x: 1040, y: 10, width: 350, height: 70 },
      5,
      10,
      r.WHITE,
    );
    r.DrawText("Invalid Move!", 1090, 25, 40, r.RED);
  }
};

const drawTurn = (player) => {
  r.DrawRectangleRounded(
    { x: 10, y: 10, width: 350, height: 70 },
    5,
    10,
    r.BLACK,
  );
  r.DrawText(`${player}'s Turn :)`, 30, 25, 40, r.WHITE);
};

const drawCard = (card) => {
  r.DrawRectangle(0, 0, 1400, 1050, { r: 0, g: 0, b: 0, a: 170 });

  r.DrawRectangleRounded(
    { ...card, x: card.x + 6, y: card.y + 8 },
    0.08,
    20,
    r.Color(0, 0, 0, 120),
  );
  r.DrawRectangleRounded(card, 0.08, 20, r.Color(35, 40, 45, 255));
  r.DrawRectangleRoundedLines(card, 0.08, 20, 3, r.Color(90, 100, 110, 255));
};

const drawRestart = (card) => {
  const restart = "Press 'R' for restart the game";
  const restartWidth = r.MeasureText(restart, 25);

  r.DrawText(
    restart,
    card.x + (card.width - restartWidth) / 2,
    card.y + 310,
    25,
    r.GOLD,
  );
};

const drawScoresCard = (card, black, white) => {
  const scoreY = card.y + 200;
  const scoreWidth = 220;
  const scoreHeight = 90;

  r.DrawRectangleRounded(
    {
      x: card.x + 55,
      y: scoreY,
      width: scoreWidth,
      height: scoreHeight,
    },
    0.15,
    12,
    r.Color(15, 18, 22, 255),
  );

  r.DrawText(
    "BLACK",
    card.x + 80,
    scoreY + 12,
    22,
    r.Color(160, 160, 160, 255),
  );

  r.DrawText(`${black}`, card.x + 80, scoreY + 38, 40, r.WHITE);

  r.DrawRectangleRounded(
    {
      x: card.x + 345,
      y: scoreY,
      width: scoreWidth,
      height: scoreHeight,
    },
    0.15,
    12,
    r.Color(220, 220, 220, 255),
  );

  r.DrawText("WHITE", card.x + 370, scoreY + 12, 22, r.Color(90, 90, 90, 255));

  r.DrawText(
    `${white}`,
    card.x + 370,
    scoreY + 38,
    40,
    r.Color(20, 20, 20, 255),
  );
};

const drawWinner = (winner, card, winnerColor) => {
  const winnerWidth = r.MeasureText(winner, 65);

  r.DrawText(
    winner,
    card.x + (card.width - winnerWidth) / 2,
    card.y + 90,
    65,
    winnerColor,
  );
};

const drawCardTitle = (card) => {
  const title = "GAME FINISHED";
  const titleWidth = r.MeasureText(title, 35);

  r.DrawText(
    title,
    card.x + (card.width - titleWidth) / 2,
    card.y + 30,
    35,
    r.Color(180, 190, 200, 255),
  );
};

const drawResult = (world) => {
  const { blackScore, whiteScore } = world.game;
  const isTied = blackScore === whiteScore;
  const winner = isTied
    ? "It's a Tie!"
    : blackScore > whiteScore
      ? "Black Wins!"
      : "White Wins!";
  const winnerColor = isTied
    ? r.GOLD
    : blackScore > whiteScore
      ? r.BLACK
      : r.WHITE;
  const card = { x: 390, y: 350, width: 620, height: 350 };

  drawCard(card);
  drawCardTitle(card);
  drawWinner(winner, card, winnerColor);
  drawScoresCard(card, blackScore, whiteScore);
  drawRestart(card);
};

const drawDetails = (world) => {
  const { game, board } = world;
  const player = game.currentPlayer === 1 ? "Black" : "White";

  drawTurn(player);
  drawInvalidMove(game);
  drawTitle(board);
  drawScores(board, world);

  if (game.gameOver) {
    drawResult(world);
  }
};

const drawDisc = (x, y) => {
  r.DrawRectangle(x, y, 110, 10, { r: 40, g: 40, b: 40, a: 255 });
  r.DrawRectangle(x, y + 10, 110, 10, r.WHITE);
  r.DrawRectangleLinesEx({ x: x, y: y, width: 110, height: 20 }, 2, {
    r: 70,
    g: 70,
    b: 70,
    a: 255,
  });
};

const drawDiscStack = (x, y, count) => {
  const discHeight = 20;
  const gap = 2;

  for (let i = 0; i < count; i++) {
    const discY = y + i * (discHeight + gap);

    drawDisc(x, discY);
  }
};

const drawDiscsCollector = (world) => {
  const { discs } = world;

  drawCollectors();

  drawDiscStack(205, 240, discs.blackRemaining);
  drawDiscStack(1085, 240, discs.whiteRemaining);
};

const drawUI = (world) => {
  const { board, discs, players, empty, game } = world;

  drawDiscsCollector(world);
  drawBoard(board);
  drawDiscs(board, game.grid, discs.discRadius, empty, players);
  drawDetails(world);
};

module.exports = {
  drawUI,
};
