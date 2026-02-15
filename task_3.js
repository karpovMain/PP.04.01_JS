let n = 0;
let m = 100;

let range = Math.abs(m - n);
let numberInRange1 = Math.round(Math.random() * range);
let numberInRange2 = Math.round(Math.random() * range);
let min = Math.min(n, m);

let firstNumber = min + numberInRange1;
let secondNumber = min + numberInRange2;

console.log('Первое случайное число:', firstNumber);
console.log('Второе случайное число:', secondNumber);

console.log(firstNumber, '>', secondNumber, '=', firstNumber > secondNumber);
console.log(firstNumber, '<', secondNumber, '=', firstNumber < secondNumber);
console.log(firstNumber, '>=', secondNumber, '=', firstNumber >= secondNumber);
console.log(firstNumber, '<=', secondNumber, '=', firstNumber <= secondNumber);
console.log(firstNumber, '===', secondNumber, '=', firstNumber === secondNumber);
console.log(firstNumber, '!==', secondNumber, '=', firstNumber !== secondNumber);