let arr1 = [2, 2, 17, 21, 45, 12, 54, 31, 53];
let arr2 = [12, 44, 23, 5];
let arr3 = [];
let j = 0;

for (let i = 0; i < arr1.length + arr2.length; i++) {
    if (i < arr1.length) {
        arr3.push(arr1[i]);
    } else {
        arr3.push(arr2[j]);
        j++;
    }
}
console.log(arr3);