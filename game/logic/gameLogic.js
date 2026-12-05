const { checkDirection, getFlippableDiscs } = require("./directionLogic"); // vaishnavi
const { isValidMove, makeMove } = require("./moveLogic"); // vaishnavi
const { countDiscs } = require("./scoreLogic"); // divyansh
const { hasValidMove, isGameOver, manageTurn } = require("./turnLogic"); // divyansh

module.exports = {
  checkDirection,
  getFlippableDiscs,
  isValidMove,
  makeMove,
  countDiscs,
  hasValidMove,
  isGameOver,
  manageTurn,
};
