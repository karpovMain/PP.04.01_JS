let a = 13.123456789;
let b = 2.123;
let n = 5;

let firstNumber = Math.floor((a % 1) * Math.pow(10, n));
let secondNumber = Math.floor((b % 1) * Math.pow(10, n));

console.log(firstNumber, '>', secondNumber, '=', firstNumber > secondNumber);
console.log(firstNumber, '<', secondNumber, '=', firstNumber < secondNumber);
console.log(firstNumber, '>=', secondNumber, '=', firstNumber >= secondNumber);
console.log(firstNumber, '<=', secondNumber, '=', firstNumber <= secondNumber);
console.log(firstNumber, '===', secondNumber, '=', firstNumber === secondNumber);
console.log(firstNumber, '!==', secondNumber, '=', firstNumber !== secondNumber);