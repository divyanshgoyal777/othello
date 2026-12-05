const countDiscs = (players, game) => {
  const { grid } = game;
  const { white, black } = players;

  let countWhite = 0;
  let countBlack = 0;

  for (const row of grid) {
    for (const cell of row) {
      if (cell === white) countWhite++;
      else if (cell === black) countBlack++;
    }
  }

  return { white: countWhite, black: countBlack };
};

module.exports = {
  countDiscs,
};
