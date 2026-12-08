// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}
module.exports = invert;

// a) What is the current return value when invert is called with { a : 1 }
// it returns { key: 1 }
// b) What is the current return value when invert is called with { a: 1, b: 2 }
// it returns { key: 2 }
// c) What is the target return value when invert is called with {a : 1, b: 2}
// The target value is{ "1": "a", "2": "b" }
// c) What does Object.entries return? Why is it needed in this program?
// it turn's an object i nto key ana value like [key,value]with this we can loop over them.
// d) Explain why the current return value is different from the target output
// .key creates a property called "key" instead of using the variable, and nothing is swapped.
// e) Fix the implementation of invert (and write tests to prove it's fixed!)
// const invert = require("./invert.js");
