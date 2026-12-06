// Problem 8: Check Palindrome  [Easy]
// Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
// Example:
// Input: 'racecar'  → Output: trueInput: 'hello'    → Output: false
// Hint: Compare the string to its reverse.

const isPalindrome=(str:string)=>{
    const reverse = str.split("").reverse().join("");
    const start = str;
    if(reverse === start){
        return "trueInput";
    }else{
        return false
    }
    
}

console.log(isPalindrome("racecar"));