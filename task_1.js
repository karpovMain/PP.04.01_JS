function getOlderUser(user1, user2) {
    if (user1.age > user2.age) {
        return user1.name;
    } else if (user2.age > user1.age) {
        return user2.name;
    } else {
        return 'Оба пользователя одного возраста';
    }
}

let user1 = {
    name: 'Игорь',
    age: 17
};

let user2 = {
    name: 'Оля',
    age: 21
};

let result = getOlderUser(user1, user2);
console.log(result); 