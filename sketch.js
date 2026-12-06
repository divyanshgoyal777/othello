const r = require("raylib");
let background = null;
const { createGrid, drawBoard, drawDiscs } = require("./game/board");
const {
  handlePlayingState,
  handlePassTurn,
  handleGameOver,
} = require("./game/statesHandler");
const { getClickedCell } = require("./game/input");
const { drawDetails, drawDiscsCollector } = require("./game/gameUI");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 1400, height: 1050, fps: 60, title: "Othello" };
  const board = { rows: 8, cols: 8, margin: 100 };
  const players = { black: 1, white: 2 };
  const empty = 0;
  const verticalShift = 30;
  const directions = [
    { row: -1, col: -1 },
    { row: -1, col: 0 },
    { row: -1, col: 1 },
    { row: 0, col: -1 },
    { row: 0, col: 1 },
    { row: 1, col: -1 },
    { row: 1, col: 0 },
    { row: 1, col: 1 },
  ];

  board.cellSize = Math.floor(
    Math.min(
      screen.width - 2 * board.margin,
      screen.height - 2 * board.margin,
    ) / board.cols,
  );
  board.width = board.cellSize * board.cols;
  board.height = board.cellSize * board.rows;
  board.x = (screen.width - board.width) / 2;
  board.y = (screen.height - board.height) / 2 + verticalShift;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();
  background = r.LoadTexture("./assets/background.png");

  const grid = createGrid(board.rows, board.cols, empty);

  grid[3][3] = players.white;
  grid[3][4] = players.black;
  grid[4][3] = players.black;
  grid[4][4] = players.white;

  const game = {
    grid,
    currentPlayer: players.black,
    gameOver: false,
    hasPlayed: false,
    isInvalidMove: false,
    placeDiscSound: r.LoadSound("./sounds/placeDisc.wav"),
    invalidMoveSound: r.LoadSound("./sounds/invalidMove.wav"),
  };

  const gameState = {
    startScreen: "start_screen",
    playing: "playing",
    passTurn: "pass_turn",
    gameOver: "game_over",
  };

  gameState.current = gameState.startScreen;

  const discs = {
    discRadius: 30,
    totalWhite: 32,
    totalBlack: 32,
    black: 2,
    white: 2,
    placedBlack: 2,
    placedWhite: 2,
  };

  return {
    screen,
    board,
    players,
    empty,
    directions,
    game,
    discs,
    gameState,
  };
};

const handleStates = (world) => {
  const { game, gameState } = world;

  const position = getClickedCell(world.board);

  switch (gameState.current) {
    case gameState.startScreen:
      gameState.current = gameState.playing;
      break;

    case gameState.playing:
      handlePlayingState(world, position);
      break;

    case gameState.passTurn:
      handlePassTurn(world, position);
      break;

    case gameState.gameOver:
      handleGameOver(game, gameState);
      break;
  }
};

const update = (world) => handleStates(world);

const draw = (world) => {
  const { board, discs, players, empty, game } = world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);
  r.DrawTexture(background, 0, 0, r.WHITE);

  drawDiscsCollector(world);
  drawBoard(board);
  drawDiscs(board, game.grid, discs.discRadius, empty, players);
  drawDetails(world);

  r.EndDrawing();
};

const teardown = () => {
  if (background) {
    r.UnloadTexture(background);
    background = null;
  }

  r.CloseAudioDevice();
  r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
