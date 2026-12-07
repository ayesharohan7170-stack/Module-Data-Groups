// Predict and explain first...
// it will give us an typeerror bcz for...of works with arrays and here we have an objects
// an plane object cannot be iterable  so js don't know how to ste through it.
// so here we are going to add Object.values with author then it get the values from the
// author and we can print the values.

// This program attempts to log out all the property values in the object.
// But it isn't working. Explain why first and then fix the problem

const author = {
  firstName: "Zadie",
  lastName: "Smith",
  occupation: "writer",
  age: 40,
  alive: true,
};

for (let value of Object.values(author)) {
  console.log(value);
}
