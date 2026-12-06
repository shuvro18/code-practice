// Problem 7: Count Vowels in a String  [Easy]
// Description: Write a function countVowels(str) that counts and returns the number of vowels (a, e, i, o, u) in a string.
// Example:
// Input: 'hello'   → Output: 2Input: 'javascript' → Output: 3
// Hint: Use a loop or match() with a regular expression.


const countVowels =(str:string)=>{

    const values = str.match(/[aeiou]/gi) ?? [];

    return( values.length+"Input");

    // for(let i=0;i<= str.length; i++){
    //     console.log(i);
    // }

}

console.log(countVowels("hello"));