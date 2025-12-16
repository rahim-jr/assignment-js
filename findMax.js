function findMax(arr) {
  let max = arr[0];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

arr = [10, 1, 3, 5, 6, 7, 29, 3, 45, 6, 55, 99, 3, 4, 5, 7];

console.log(findMax(arr));
