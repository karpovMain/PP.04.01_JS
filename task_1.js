let result = [];
let n = 0;
let m = 100;
let count = 100;

for (let i = 0; i < count; i++) {
    let range = Math.abs(m - n);
    let numberInRange = Math.round(Math.random() * range);
    let min = Math.min(n, m);
    let randomValue = min + numberInRange;
    result.push(randomValue);
}

console.log(result);
