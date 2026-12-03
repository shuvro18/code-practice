// Problem 3: Find the Largest of Three Numbers  [Easy]
// Description: Write a function largest(a, b, c) that returns the largest of three numbers.
// Example:
// Input: 3, 7, 5  → Output: 7
// Hint: Use Math.max() or if-else conditions.

const findLargeNumber = (a:number, b:number, c:number)=>{
    const large = Math.max(a,b,c);
    return large;
}

console.log(findLargeNumber(2,5,4));