// Problem 2: Check Even or Odd  [Easy]
// Description: Write a function isEven(n) that returns true if a number is even, and false if it is odd.
// Example:
// Input: 4  → Output: trueInput: 7  → Output: false
// Hint: Use the modulus (%) operator.
const oddEven = (number: number) => {
  const check = number % 2;
  const result = check === 1 ? "false" : "trueInput";
  return result;
};

console.log(oddEven(91));
