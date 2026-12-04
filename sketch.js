const r = require("raylib");

const running = () => !r.WindowShouldClose();

const setup = () => {
    const screen = { width: 1000, height: 1000, fps: 60, title: "Othello" };

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(screen.width, screen.height, screen.title);
    r.SetTargetFPS(screen.fps);
    r.InitAudioDevice();

    return { screen };
};

const update = (world) => { };

const draw = (world) => {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawRectangle(100, 100, 100, 100, r.GREEN);

    r.EndDrawing();
};

const teardown = () => r.CloseWindow();

module.exports = { running, setup, update, draw, teardown, };