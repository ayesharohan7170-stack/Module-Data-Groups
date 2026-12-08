const contains = require("./contains.js");
const assert = require("node:assert");

/*
Implement a function called contains that checks an object contains a
particular property

E.g. contains({a: 1, b: 2}, 'a') // returns true
as the object contains a key of 'a'

E.g. contains({a: 1, b: 2}, 'c') // returns false
as the object doesn't contains a key of 'c'
*/
                                 
// Acceptance criteria:

// Given a contains function
// When passed an object and a property name
// Then it should return true if the object contains the property, false otherwise
test("contains returns true when property exists", () => {
    assert.strictEqual(contains({ a: 1, b: 2 }, "a"), true);
});


// Given an empty object
// When passed to contains
// Then it should return false
test("contains on empty object returns false", () => {
    assert.strictEqual(contains({}, "a"), false);
});


// Given an object with properties
// When passed to contains with an existing property name
// Then it should return true
test("contains returns true for an existing property", () => {
    assert.strictEqual(contains({ a: 1, b: 2 }, "b"), true);
});

// Given an object with properties
// When passed to contains with a non-existent property name
// Then it should return false
test("contains returns false for a non-existent property", () => {
    assert.strictEqual(contains({ a: 1, b: 2 }, "c"), false);
});

// Given invalid parameters like an array
// When passed to contains
// Then it should return false or throw an error
test("contains returns false when passed an array", () => {
    assert.strictEqual(contains([], "a"), false);
});

test("contains returns false when passed null", () => {
    assert.strictEqual(contains(null, "a"), false);
});

