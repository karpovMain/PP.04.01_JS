document.addEventListener('DOMContentLoaded', function() {
    let allStudents = [
        {name: 'Валя', age: 11},
        {name: 'Таня', age: 24},
        {name: 'Рома', age: 21},    
        {name: 'Надя', age: 34},
        {name: 'Антон', age: 7},
    ]   

    function createStudentsList(allStudents) {
        let studentList = document.createElement('ul');
        
        for (let student of allStudents) {
            let studentItem = document.createElement('li');

            let studentHeading = document.createElement('h2');
            studentHeading.textContent = student.name;

            let ageSpan = document.createElement('span');
            ageSpan.textContent = `Возраст: ${student.age} лет`; 

            studentItem.appendChild(studentHeading);
            studentItem.appendChild(ageSpan);
            studentList.appendChild(studentItem);
        }
        document.body.appendChild(studentList);
    }

    let button = document.querySelector('button');
    button.addEventListener('click', function() {
        createStudentsList(allStudents);
    });
});