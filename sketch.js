const r = require("raylib");
const { calcBoardConfig } = require("./game/board");
const {
  handlePlayingState,
  handlePassTurn,
  handleGameOver,
} = require("./game/statesHandler");
const { getClickedCell } = require("./game/input");
const { drawUI } = require("./game/gameUI");
const { reset } = require("./game/logic/gameLogic");
const { createConfig } = require("./game/config");
const { loadTextures, loadSounds } = require("./game/assets");
const { createGame, createGameState } = require("./game/game");

const running = () => !r.WindowShouldClose();

const initializeRaylib = (config) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(config.screen.width, config.screen.height, config.screen.title);
  r.SetTargetFPS(config.screen.fps);
  r.InitAudioDevice();
};

const setup = () => {
  const config = createConfig();

  calcBoardConfig(config.board, config.screen, 30);
  initializeRaylib(config);

  const textures = loadTextures();
  const sounds = loadSounds();
  const game = createGame(config.board, config.players, config.empty, sounds);
  const gameState = createGameState();

  gameState.current = gameState.startScreen;

  return {
    ...config,
    game,
    gameState,
    background: textures.background,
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
