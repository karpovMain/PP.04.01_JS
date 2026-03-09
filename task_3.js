function filter(object, key, value) {
    return object.filter(item => item[key] === value);
}

let object = [
    {name: 'Василий', surname: 'Васильев'},
    {name: 'Иван', surname: 'Иванов'},
    {name: 'Пётр', surname: 'Петров'},
]

let result = filter(object, 'name', 'Иван');
console.log(result); 

