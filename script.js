// Sorting an array of numbers in ascending order
// const array1 = [2, 3, 1, 4, 6, 10, 7];
// array1.sort(function (a, b) {
//   return a - b;
// });
// console.log(array1);

// Array methods
// Items to test various methods
const universalArray = [7, 45, 12, 68, 92];
const fruits = ['Banana', 'Orange', 'Apple', 'Mango'];
fruits[4] = 'Orange'; // Adding a new element at index 4
const string = 'I love JavaScript';

// forEach
function myFunction(value, index, array) {
  console.log('-------------------')
  console.log(value);
  console.log(index);
  console.log(array);
  console.log('-------------------');
}
universalArray.forEach(myFunction);

// Map
// => Map returns a new array but forEach does not
function myFunction1(value) {
  return value * 2;
};

const newArray1 = universalArray.map(myFunction1);
console.log(newArray1);

// Filter
// => Filter returns a new array based on a condition
function myFunction2(value) {
  return value > 30;
}
const newArray2 = universalArray.filter(myFunction2);
console.log(newArray2);

// Reduce
// => Reduce returns a single value after iterating through the array
function myFunction3(total, value) {
  return total + value;
}
const newValue = universalArray.reduce(myFunction3, 43);
console.log(newValue);

// Every
// => Every returns true if all values satisfy the condition
function myFunction4(value, index, array) {
  return value > 10;
}
const allOver10 = universalArray.every(myFunction4);
console.log(allOver10);

// Some
// => Some returns true if at least one value satisfies the condition
function myFunction5(value, index, array) {
  return value > 10;
}
const someOver10 = universalArray.some(myFunction5);
console.log(someOver10);

// IndexOf
// => IndexOf returns the first index of the specified value
const index = fruits.indexOf('Orange');
console.log(index);

// LastIndexOf
// => LastIndexOf returns the last index of the specified value
const lastIndex = fruits.lastIndexOf('Orange');
console.log(lastIndex);

// Find
// => Find returns the first value that satisfies the condition
function myFunction6(value) {
  return value > 90;
}
const firstOver90 = universalArray.find(myFunction6);
console.log(firstOver90);

// FindIndex
// => FindIndex returns the index of the first value that satisfies the condition
function myFunction7(value) {
  return value > 90;
}
const firstIndexOver90 = universalArray.findIndex(myFunction7);
console.log(firstIndexOver90);

// From
// => From creates an array from an iterable object
const arrayFromString = Array.from(string);
console.log(arrayFromString);

// Keys
// => Keys returns an array iterator object with the keys of the array
const keys = fruits.keys();
console.log(keys);