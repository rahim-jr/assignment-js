function findOddNumbers(arr) {
  let oddNumbers = [];

  arr.forEach((num) => {
    if (num & 1) oddNumbers.push(num);
  });
  return oddNumbers;
}

arr = [];

for (let i = 1; i <= 99; i++) {
  arr.push(i);
}

console.log(findOddNumbers(arr));
