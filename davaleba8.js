// ARRAY 
// 1
let arr = [1, [2, 3, [4, 5]], 5, [2, [3, 6]]];
let flat = arr.flat(Infinity);

let unique = [];
for (let i = 0; i < flat.length; i++) {
  let found = false;
  for (let j = 0; j < unique.length; j++) {
    if (unique[j] === flat[i]) { found = true; break; }
  }
  if (!found) unique.push(flat[i]);
}
for (let i = 0; i < unique.length - 1; i++) {
}
console.log(unique);

// 2
let products = [
  {name: "Phone",  price: 1200, rating: 4.5},
  {name: "Laptop", price: 2500, rating: 4.8},
  {name: "Book",   price: 30,   rating: 4.9},
  {name: "TV",     price: 800,  rating: 4.0}
];

let best = products
  .filter(p => p.price < 1000)
  .reduce((top, p) => p.rating > top.rating ? p:top);

console.log(best);


// 3
let sentence = "dog cat dog bird cat dog fish bird";

let counts = sentence.split(" ").reduce((acc, word) => {
  acc[word] = (acc[word] || 0) + 1;
  return acc;
}, {});
console.log("მეორდება : ", counts);

let maxWord = "";
let maxCount = 0;

for (let word in counts) {
  if (counts[word] > maxCount) {
    maxCount = counts[word];
    maxWord = word;
  }
}
console.log(maxWord, "-->", maxCount + "", "- ჯერ");



// ForLoop
// 1
function countChar(str, char) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === char) count++;
  }
  return count;
}
console.log(countChar("banana", "a"));
console.log(countChar("hello world", "l"));


// 2
function isPalindrome(str) {
  let s = str.toLowerCase();
  let reversed = s.split("").reverse().join("");
  return s === reversed;
}

console.log(isPalindrome("ana"));
console.log(isPalindrome("abba"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("gig"));  


// 3
function mergeUniqueSum(arr1, arr2) {
  let merged = arr1.concat(arr2);
  let unique = [...new Set(merged)];
  let sum = unique.reduce((acc, n) => acc + n, 0);
  return { unique, sum };
}

let result = mergeUniqueSum([1, 2, 3, 4], [3, 4, 5, 6]);
console.log(result.unique);
console.log(result.sum);


// 4
function factorial(n) {
  if (n < 0) return;
  if (n === 0 || n === 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(0));
console.log(factorial(5));
console.log(factorial(7));


// 5
// ეს რაღაცატომ გამიჭირდა და ვერ გავაკეთე ://