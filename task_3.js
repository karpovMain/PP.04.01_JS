let array = [];
let n = 3;
let index = -1;

for (let i = 0; i < 10; i++) {
    array.push(Math.floor(Math.random() * 10));
}

for (let i = 0; i < array.length; i++) {
    if (array[i] === n) {
        index = i;
        break;
    }
}

console.log(`Массив: ${array}`);
index >= 0 ? console.log(`Число ${n} находится в массиве по индексу ${index}`) : console.log(`Число ${n} не найдено в массиве`);