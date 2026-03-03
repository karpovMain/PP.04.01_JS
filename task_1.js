function getAge(age) {
    let currentYear = new Date().getFullYear();
    return currentYear - age;
}

console.log(getAge(2000)); 