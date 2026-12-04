
// # Intuition
// <!-- Describe your first thoughts on how to solve this problem. -->

// # Approach
// <!-- Describe your approach to solving the problem. -->

// # Complexity
// - Time complexity:
// <!-- Add your time complexity here, e.g. $$O(n)$$ -->

// - Space complexity:
// <!-- Add your space complexity here, e.g. $$O(n)$$ -->



/**
 * @return {null|boolean|number|string|Array|Object}
 */
Array.prototype.last = function() {
     if(this.length===0){
        return -1;
    }

    return this[this.length-1]
};

// /**
//  * const arr = [1, 2, 3];
//  * arr.last(); // 3
//  */