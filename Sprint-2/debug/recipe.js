// Predict and explain first...
// here we have the recipe instead of ingredients bcz we want to print the ingredients
// line by line.
// so firstly,we changed the recipe with ingredients .
// then we make a for loop that iterate the values from the ingredients and
// print it line by line.
// This program should log out the title, how many it serves and the ingredients.
// Each ingredient should be logged on a new line
// How can you fix it?

const recipe = {
  title: "bruschetta",
  serves: 2,
  ingredients: ["olive oil", "tomatoes", "salt", "pepper"],
};
console.log(`${recipe.tiatle} serves ${recipe.serves}
  ingredients`);
for(let key of recipe.ingredients)
  console.log(key)  

