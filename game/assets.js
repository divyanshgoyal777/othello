const r = require("raylib");

const loadTextures = () => ({
  background: r.LoadTexture("./assets/background.png"),
});

const loadSounds = () => ({
  placeDisc: r.LoadSound("./sounds/placeDisc.wav"),
  invalidMove: r.LoadSound("./sounds/invalidMove.wav"),
});

module.exports = { loadTextures, loadSounds };
