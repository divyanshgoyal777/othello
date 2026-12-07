const createConfig = () => {
  const screen = { width: 1400, height: 1050, fps: 60, title: "Othello" };
  const board = { rows: 8, cols: 8, margin: 100 };
  const players = { black: 1, white: 2 };
  const discs = {
    discRadius: 30,
    totalWhite: 32,
    totalBlack: 32,
    placedBlack: 2,
    placedWhite: 2,
  };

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

  return { screen, board, players, discs, directions, empty: 0 };
};

module.exports = { createConfig };
