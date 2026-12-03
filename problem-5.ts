// Problem 5: Check Positive, Negative or Zero  [Easy]
// Description: Write a function checkSign(n) that returns 'positive', 'negative', or 'zero' based on the value of n.
// Example:
// Input: -5  → Output: 'negative'Input: 0   → Output: 'zero'
// Hint: Use if-else if-else statements.

const checkSign = (n: number) => {
  const result = n === 0 ? "zero" : n > 0 ? "positive" : "negative";
  return result;
};

// console.log(checkSign(5));
