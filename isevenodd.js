function isEvenOdd(num) {
  if (num == 0) return "Zero";
  return num % 2 === 0 ? "Even" : "Odd";
}

console.log(isEvenOdd(4));
console.log(isEvenOdd(5));
console.log(isEvenOdd(0));
