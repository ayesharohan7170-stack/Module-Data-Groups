const invert = require("./invert.js");

test("swaps keys and values", () => {
  expect(invert({ a: 1, b: 2 })).toEqual({ "1": "a", "2": "b" });
});