// 1. Two Sum
// Easy
// Topics
// premium lock icon
// Companies
// Hint
// You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

// You may assume that each input would have exactly one solution, and you may not use the same element twice.

// You can return the answer in any order.

// Example 1:

// Input: nums = [2,7,11,15], target = 9

// Output: [0,1]

// Explanation:

// The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums: number[], target:number) {
  const index = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    if (current === undefined) continue;
    const needed = target - current;
    const neededIndex = index.get(needed);

    if (neededIndex !== undefined) {
      return [neededIndex, i];
    }
    index.set(current, i);
  }
  return [];
};


console.log(twoSum([2, 7, 11, 15], 9));