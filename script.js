function longestSubarray(nums, k) {
    let maxLength = 0;
    let n = nums.length;

    for (let start = 0; start < n; start++) {
        let sum = 0;
        for (let end = start; end < n; end++) {
            sum += nums[end]; 
            if (sum <= k) {
                let length = end - start + 1;
                maxLength = Math.max(maxLength, length);
            }
        }
    }

    return maxLength;
}
let nums = [2, 1, 5, 1, 3, 2];
let k = 8;
console.log(longestSubarray(nums, k));