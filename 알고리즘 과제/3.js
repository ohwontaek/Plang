function solution(nums1, nums2) {
  const set1 = new Set(nums1);
  const result = new Set();

  for (let num of nums2) {
    if (set1.has(num)) {
      result.add(num);
    }
  }

  return Array.from(result);
}

console.log(solution([1,2,2,1], [2,2]));      // [2]
console.log(solution([4,9,5], [9,4,9,8,4]));  // [4,9]