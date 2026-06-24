// Used const instead of var, because this variable is not expected to change.
const firstName = "Amr";

// Used let instead of var to indicate that this value might be changed later.
let itemCount = 4;

// Used Template literals to easily include JavaScript code inside strings.
const message = `Hi ${firstName}, you have ${itemCount} items.`;

// Used const instead of var, because this variable is not expected to change.
const prices = [10, 20, 30];

// Used the map function to easily apply changes to all the values.
let doubled = prices.map((price) => price * 2);
