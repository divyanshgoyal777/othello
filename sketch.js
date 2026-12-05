const r = require("raylib");
const { createGrid, drawBoard, drawDiscs } = require("./game/board");
const { getClickedCell } = require("./game/input");
const {
  isValidMove,
  makeMove,
  manageTurn,
  hasValidMove,
} = require("./game/logic/gameLogic");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 1000, height: 1000, fps: 60, title: "Othello" };
  const board = { rows: 8, cols: 8, margin: 100 };
  const players = { black: 1, white: 2 };
  const empty = 0;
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
  board.y = (screen.height - board.height) / 2;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  const discRadius = 35;
  const grid = createGrid(board.rows, board.cols, empty);

  grid[3][3] = players.white;
  grid[3][4] = players.black;
  grid[4][3] = players.black;
  grid[4][4] = players.white;

  const state = {
    grid,
    currentPlayer: players.black,
    gameOver: false,
    hasPlayed: false,
  };

  return { screen, board, discRadius, players, empty, directions, state };
};

const update = (world) => {
  const { empty, directions, state } = world;
  const position = getClickedCell(world.board);

  if (position === null || state.gameOver) return;

  if (isValidMove(state, position, directions, empty)) {
    state.hasPlayed = makeMove(state, position, directions, empty);
  }

  if (state.hasPlayed || !hasValidMove(world)) {
    const turn = manageTurn(world, position);
    state.gameOver = turn.gameOver;
    state.hasPlayed = false;
  }
};

const draw = (world) => {
  const { screen, board, discRadius, players, empty, directions, state } =
    world;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  drawBoard(board);
  drawDiscs(board, state.grid, discRadius, empty, players);

  r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown };
