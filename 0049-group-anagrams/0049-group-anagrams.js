/**
 * @param {string[]} strs
 * @return {string[][]}
 */

var groupAnagrams = function (strs) {
  let result = [];

  let visited = [];

  // Step 1: Check whether two words are anagrams
  function isAnagram(a, b) {
    if (a.length !== b.length) {
      return false;
    }

    let count = new Array(26);

    // Initialize all values to zero
    for (let i = 0; i < 26; i++) {
      count[i] = 0;
    }

    // Count characters in first word
    for (let i = 0; i < a.length; i++) {
      let index = a.charCodeAt(i) - 97;
      count[index]++;
    }

    // Subtract characters in second word
    for (let i = 0; i < b.length; i++) {
      let index = b.charCodeAt(i) - 97;
      count[index]--;
    }

    // Check whether all counts are zero
    for (let i = 0; i < 26; i++) {
      if (count[i] !== 0) {
        return false;
      }
    }

    return true;
  }

  // Step 2: Group anagrams
  for (let i = 0; i < strs.length; i++) {
    if (visited[i] === true) {
      continue;
    }

    let group = [];

    group[group.length] = strs[i];

    visited[i] = true;

    // Compare current word with remaining words
    for (let j = i + 1; j < strs.length; j++) {
      if (visited[j] !== true) {
        if (isAnagram(strs[i], strs[j])) {
          group[group.length] = strs[j];

          visited[j] = true;
        }
      }
    }

    result[result.length] = group;
  }

  return result;
};
