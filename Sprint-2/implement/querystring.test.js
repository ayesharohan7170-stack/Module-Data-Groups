// In the prep, we implemented a function to parse query strings.
// Unfortunately, it contains several bugs!
// Below is one test case for an edge case the implementation doesn't handle well.
// Fix the implementation for this test, and try to think of as many other edge cases as possible - write tests and fix those too.

const parseQueryString = require("./querystring.js")

test("parses querystring values containing =", () => {
  expect(parseQueryString("equation=x=y+1")).toEqual({
    "equation": "x=y+1",
  });
});
test("handles empty values", () => {
  expect(parseQueryString("name=&age=25")).toEqual({
    name: "",
    age: "25",
  });
});

test("handles multiple key-value pairs", () => {
  expect(parseQueryString("name=John&age=25")).toEqual({
    name: "John",
    age: "25",
  });
});
