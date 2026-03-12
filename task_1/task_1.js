document.addEventListener('DOMContentLoaded', function() {
    function createStudentCard(name, age) {
        let cardDiv = document.createElement('div');

        let nameHeading = document.createElement('h2');
        nameHeading.textContent = name;

        let ageSpan = document.createElement('span');
        ageSpan.textContent = `Возраст: ${age} лет`;

        cardDiv.appendChild(nameHeading);
        cardDiv.appendChild(ageSpan);

        document.body.appendChild(cardDiv);
    }

    createStudentCard('Игорь', 17);
});