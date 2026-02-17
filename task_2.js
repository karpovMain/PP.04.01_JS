let userName = 'НиКИтА';
let userSurname = 'Карпов';

let firstUserName = userName.substring(0, 1).toUpperCase();
let lastUserName = userName.substring(1).toLowerCase();
let fullUserName = firstUserName + lastUserName;

let firstUserSurname = userSurname.substring(0, 1).toUpperCase();
let lastUserSurname = userSurname.substring(1).toLowerCase();
let fullUserSurname = firstUserSurname + lastUserSurname;

console.log(fullUserName);
console.log(fullUserSurname);

userName === fullUserName 
    ? console.log('Имя осталось без изменений') 
    : console.log('Имя было преобразовано');

userSurname === fullUserSurname 
    ? console.log('Фамилия осталась без изменений') 
    : console.log('Фамилия была преобразована');