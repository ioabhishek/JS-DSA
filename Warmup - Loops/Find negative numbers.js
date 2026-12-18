// Write a function that returns a number of negative Numbers in an array.
function negativeNumbers(arr) {
  let count = 0
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) count++
  }

  return count
}

const arr = [1, 2, -2, 4, -5, -6, -8, 0]
console.log(negativeNumbers(arr))
