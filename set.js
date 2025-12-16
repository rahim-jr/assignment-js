setofthings = (arr) => {
  let unique = new Set(arr);
  return unique;
};

arr = [];

for (let i = 1; i <= 9; i++) {
  arr.push(i);
  for (let j = 1; j <= 5; j++) {
    arr.push(j);
  }
}

console.log(arr); // Duplicate list
console.log(setofthings(arr)); // set of numbers duplicate removed
