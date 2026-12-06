const r = require("raylib");
const { createGrid, calcBoardConfig } = require("./game/board");
const {
  handlePlayingState,
  handlePassTurn,
  handleGameOver,
} = require("./game/statesHandler");
const { getClickedCell } = require("./game/input");
const { drawUI } = require("./game/gameUI");
const { reset, setDefaultDiscs } = require("./game/logic/gameLogic");

const running = () => !r.WindowShouldClose();

const setup = () => {
  const screen = { width: 1400, height: 1050, fps: 60, title: "Othello" };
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

  calcBoardConfig(board, screen, 30);

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(screen.width, screen.height, screen.title);
  r.SetTargetFPS(screen.fps);
  r.InitAudioDevice();

  const background = r.LoadTexture("./assets/background.png");
  const grid = createGrid(board.rows, board.cols, empty);

  setDefaultDiscs(grid, players);

  const game = {
    grid,
    currentPlayer: players.black,
    gameOver: false,
    hasPlayed: false,
    isInvalidMove: false,
    placeDiscSound: r.LoadSound("./sounds/placeDisc.wav"),
    invalidMoveSound: r.LoadSound("./sounds/invalidMove.wav"),
    blackScore: 2,
    whiteScore: 2,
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
    background,
  };
};

const update = (world) => {
  const { game, gameState } = world;

  const position = getClickedCell(world.board);
  if (r.IsKeyPressed(r.KEY_R) && game.gameOver) {
    reset(world);
  }

  switch (gameState.current) {
    case gameState.startScreen:
      gameState.current = gameState.playing;
      break;

    case gameState.playing:
      handlePlayingState(world, position);
      break;

    case gameState.passTurn:
      handlePassTurn(world);
      break;

    case gameState.gameOver:
      handleGameOver(game, gameState);
      break;
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);
  r.DrawTexture(world.background, 0, 0, r.WHITE);

  drawUI(world);

  r.EndDrawing();
};

const teardown = (background) => {
  if (background) {
    r.UnloadTexture(background);
    background = null;
  }

  r.CloseAudioDevice();
  r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
