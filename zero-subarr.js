var zeroFilledSubarray = function(nums) {
    let count = 0;  // current streak of zeros
    let res = 0;    // total subarrays

    for (let num of nums) {
        if (num === 0) {
            count += 1;      // extend zero streak
            res += count;    // each new zero adds count subarrays
        } else {
            count = 0;       // reset streak
        }
    }
    return res;
};
