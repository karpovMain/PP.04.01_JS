document.addEventListener('DOMContentLoaded', function() {
    let student = {
        name: 'Игорь',
        age: 17
    };

    function createStudentCard(student) {
        let cardDiv = document.createElement('div');

        let nameHeading = document.createElement('h2');
        nameHeading.textContent = student.name;

        let ageSpan = document.createElement('span');
        ageSpan.textContent = `Возраст: ${student.age} лет`;

        cardDiv.appendChild(nameHeading);
        cardDiv.appendChild(ageSpan);

        document.body.appendChild(cardDiv);
    }

    createStudentCard(student);
});