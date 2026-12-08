// Predict and explain first...
// here in this code we are printing an object with an index 0
// but the address is not an array ,so we cannot call them with numbered
// positions.

// This code should log out the houseNumber from the address object
// but it isn't working...
// Fix anything that isn't working

// so we are changing the index with 
//  address[0] → address.houseNumber

const address = {
  houseNumber: 42,
  street: "Imaginary Road",
  city: "Manchester",
  country: "England",
  postcode: "XYZ 123",
};

console.log(`My house number is ${(address.houseNumber)}`);
