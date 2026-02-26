let count = 5; 
let array = [];

for (let i = 0; i < count; i++) {
    array.push(i + 1);
}

for (let i = 0; i < array.length; i++) {
    let temp = array[i];
    let j = Math.floor(Math.random() * count);
    array[i] = array[j];
    array[j] = temp;
}

console.log(array); 