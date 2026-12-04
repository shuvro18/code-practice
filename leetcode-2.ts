// 3884. First Matching Character From Both Ends
// Solved
// Easy
// Topics
// premium lock icon
// Companies
// Hint
// You are given a string s of length n consisting of lowercase English letters.

// Return the smallest index i such that s[i] == s[n - i - 1].

// If no such index exists, return -1.


/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s:string) {
   const n = s.length;
    for (let i = 0; i < n; i++) {
        if (s[i] === s[n - i - 1]) {
            return i
        }
    }

    return -1

};

console.log(firstMatchingIndex("abc"));