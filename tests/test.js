const { isEqual } = require("./deep_equality");

const getSymbol = function (isPassed) {
  return isPassed ? "✅" : "❌";
};

const getMessage = function (description, isPassed, result, expected) {
  const failureMsg = `\nActual: ${result}\nExpected: ${expected}`;
  const message = isPassed ? description : `${description}${failureMsg}`;

  return `${getSymbol(isPassed)} | ${message}`;
};

const test = (description, fn, input, expected) => {
  const result = fn(input);
  const isPassed = isEqual(result, expected);
  const message = getMessage(description, isPassed, result, expected);

  console.log(message);
};

module.exports = { test };
