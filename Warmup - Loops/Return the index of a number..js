// Write a function that searches for an element in an array and returns its index if found, or -1.
function searchElement(n, arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == n) {
      return 1
    }
  }
  return -1
}

let arr = [2, 4, 5, 7, 2, 8, 9, 10]

let result = searchElement(7, arr)

console.log(result)
