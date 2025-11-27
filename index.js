//q1
let x = Number("123") + 7;
console.log(x);

//q2
let check = 0;
if (check == 1) {
    console.log("valid");

} else {
    console.log("invalid");

}

//q3
let array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
for (let i = 0; i < 10; i += 2) {
    console.log(array[i]);
}

//q4
let arr = [1, 2, 3, 4, 5];
let even = arr.filter(num => num % 2 === 0);
console.log(even);

//q5
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged);

//q6
let day = 3;

switch(day) {
  case 1:
    console.log("sunday");
    break;
  case 2:
    console.log("monday");
    break;
  case 3:
    console.log("tuesday");
    break;
  case 4:
    console.log("wednesday");
    break;
  case 5:
    console.log("thursday");
    break;
  case 6:
    console.log("friday");
    break;
  case 7:
    console.log("saturday");
    break;
  default:
    console.log("invalid");
}

//q7
let array7 = ["a", "ab", "abc"];
let lengths = array7.map(str => str.length);
console.log(lengths);

//q8
function checkDivisible(num8) {
  if (num8 % 3 === 0 && num8 % 5 === 0) {
    return "Divisible by both";
  } else {
    return "Not divisible by both";
  }
}
console.log(checkDivisible(15));

//q9
const square = n => n * n;
console.log(square(5));

//q10
function user(name ,age){
    return `your name is : ${name} and your age is ${age}`
}
console.log(user("mohamed",20));

//q11
function sum(num11,Num11){
    return num11+Num11;
}
console.log(sum(1,9));

//q12
function delayedSuccess() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
delayedSuccess().then(console.log);

//q13
function findLargest(array13) {
  return Math.max(...array13);
}
console.log(findLargest([1, 5, 6, 64, 89]));

//q14
const user14 = {
  name: "mohamed",
  age: 20
};
console.log(Object.keys(user14));

//Q15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox")); 

// 1.Difference between forEach and for...of

// forEach: works only on arrays, cannot use break or continue.

// for...of: works on any iterable, supports break and continue.

// 2.Hoisting and Temporal Dead Zone (TDZ)

// Hoisting: variable and function declarations are moved to the top of their scope.

// TDZ: period where let or const variables cannot be accessed before initialization.

// 3.Main differences between == and ===

// checks value only, allows type coercion.

// checks value and type (strict equality).

// 4.How try-catch works and why it is important in async operations

// try-catch handles errors to prevent program crash.

// Important for async operations to catch errors from promises or async/await.

// 5.Difference between type conversion and coercion

// Type conversion: explicit conversion from one type to another.

// Type coercion: implicit conversion done by JavaScript.






