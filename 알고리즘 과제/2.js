function solution(s) {
  const set = new Set();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }
    set.add(s[right]);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  return maxLength;
}

console.log(solution("abcabcbb")); // 3
console.log(solution("bbbbb"));    // 1
console.log(solution("pwwkew"));   // 3
console.log(solution(""));         // 0