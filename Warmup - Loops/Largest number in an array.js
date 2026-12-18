// Write a function that returns the largest number in an array.
function largestNumber(arr) {
  let largest = -Infinity
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      largest = arr[i]
    }
  }

  return largest
}

const arr = [10000, 22, 333, 4444]
console.log(largestNumber(arr))
