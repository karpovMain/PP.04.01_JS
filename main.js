let currentSort = {
    field: null,
    direction: 'asc'
};

// Этап 2. Создайте массив объектов студентов.Добавьте в него объекты студентов, например 5 студентов.
const studentsList = [
    {
        surname: "Иванов",
        name: "Иван",
        patronymic: "Иванович",
        birthDate: new Date("2001-05-15"),
        startYear: 2020,
        faculty: "Информатика"
    },
    {
        surname: "Петров",
        name: "Пётр",
        patronymic: "Петрович",
        birthDate: new Date("2002-08-20"),
        startYear: 2021,
        faculty: "Математика"
    },
    {
        surname: "Сидоров",
        name: "Алексей",
        patronymic: "Сергеевич",
        birthDate: new Date("2000-12-01"),
        startYear: 2019,
        faculty: "Информатика"
    },
    {
        surname: "Кузнецова",
        name: "Анна",
        patronymic: "Владимировна",
        birthDate: new Date("2003-03-10"),
        startYear: 2022,
        faculty: "Экономика"
    },
    {
        surname: "Смирнов",
        name: "Дмитрий",
        patronymic: "Александрович",
        birthDate: new Date("2001-11-25"),
        startYear: 2020,
        faculty: "Математика"
    }
];

// Этап 3. Создайте функцию вывода одного студента в таблицу, по аналогии с тем, как вы делали вывод одного дела в модуле 8. Функция должна вернуть html элемент с информацией и пользователе.У функции должен быть один аргумент - объект студента.

function getStudentItem(studentObj) {
    const tr = document.createElement('tr');

    // ячейка фио
    const tdFio = document.createElement('td');
    tdFio.textContent = `${studentObj.surname} ${studentObj.name} ${studentObj.patronymic}`;
    tr.appendChild(tdFio);

    // ячейка факультета
    const tdFaculty = document.createElement('td');
    tdFaculty.textContent = studentObj.faculty;
    tr.appendChild(tdFaculty);

    // ячейка даты рождения и возраста
    const tdBirth = document.createElement('td');
    const birthDate = studentObj.birthDate;
    const dateStr = birthDate.toLocaleDateString('ru-RU');
    const age = calculateAge(birthDate);
    tdBirth.textContent = `${dateStr} (${age} лет)`;
    tr.appendChild(tdBirth);

    // ячейка года обучения и курс
    const tdStudy = document.createElement('td');
    const endYear = studentObj.startYear + 4;
    const studyRange = `${studentObj.startYear}-${endYear}`;
    const courseStatus = getCourseStatus(studentObj.startYear, endYear);
    tdStudy.textContent = `${studyRange} (${courseStatus})`;
    tr.appendChild(tdStudy);

    return tr;
}

// Этап 4. Создайте функцию отрисовки всех студентов. Аргументом функции будет массив студентов.Функция должна использовать ранее созданную функцию создания одной записи для студента.Цикл поможет вам создать список студентов.Каждый раз при изменении списка студента вы будете вызывать эту функцию для отрисовки таблицы.

function renderStudentsTable(studentsArray) {
    // находим tbody в таблице
    const tableBody = document.getElementById('studentsTableBody');
    
    // очищаем таблицу 
    tableBody.innerHTML = '';
    
    // проходим по массиву и добавляем каждого студента 
    studentsArray.forEach(student => {
        const studentRow = getStudentItem(student);
        tableBody.appendChild(studentRow);
    });
}

// Этап 5. К форме добавления студента добавьте слушатель события отправки формы, в котором будет проверка введенных данных.Если проверка пройдет успешно, добавляйте объект с данными студентов в массив студентов и запустите функцию отрисовки таблицы студентов, созданную на этапе 4.

const addStudentForm = document.getElementById('addStudentForm');
const errorMessagesBlock = document.getElementById('errorMessages');

addStudentForm.addEventListener('submit', function(e) {
    // предотвращаем перезагрузку страницы
    e.preventDefault();
    
    // очищаем предыдущие ошибки
    errorMessagesBlock.innerHTML = '';
    const errors = [];
    
    // получаем значения из полей
    const surname = document.getElementById('surname').value.trim();
    const name = document.getElementById('name').value.trim();
    const patronymic = document.getElementById('patronymic').value.trim();
    const birthDateInput = document.getElementById('birthDate').valueAsDate;
    const startYearInput = document.getElementById('startYear').value;
    const faculty = document.getElementById('faculty').value.trim();
    
    // получаем текущую дату для валидации
    const today = new Date();
    const currentYear = today.getFullYear();
    
    // ВАЛИДАЦИЯ
    
    // проверка: все поля заполнены
    if (!surname) errors.push('Фамилия обязательна для заполнения');
    if (!name) errors.push('Имя обязательно для заполнения');
    if (!patronymic) errors.push('Отчество обязательно для заполнения');
    if (!faculty) errors.push('Факультет обязателен для заполнения');
    
    // проверка даты рождения 
    const minBirthDate = new Date('1900-01-01');
    if (!birthDateInput) {
        errors.push('Дата рождения обязательна для заполнения');
    } else if (birthDateInput < minBirthDate) {
        errors.push('Дата рождения должна быть не раньше 01.01.1900');
    } else if (birthDateInput > today) {
        errors.push('Дата рождения не может быть в будущем');
    }
    
    // проверка года начала обучения
    const startYear = startYearInput ? Number(startYearInput) : null;
    if (!startYearInput) {
        errors.push('Год начала обучения обязателен для заполнения');
    } else if (startYear < 2000) {
        errors.push('Год начала обучения должен быть не раньше 2000');
    } else if (startYear > currentYear) {
        errors.push('Год начала обучения не может быть больше текущего года');
    }
    
    // обратботка результатов валидации
    
    if (errors.length > 0) {
        errors.forEach(errorText => {
            const li = document.createElement('li');
            li.textContent = errorText;
            errorMessagesBlock.appendChild(li);
        });
    } else {
        const newStudent = {
            surname: surname,
            name: name,
            patronymic: patronymic,
            birthDate: birthDateInput,
            startYear: startYear,
            faculty: faculty
        };
        
        studentsList.push(newStudent);
        applyFiltersAndSort();
        renderStudentsTable(studentsList);
        
        addStudentForm.reset();
    }
});

// Этап 6. Создайте функцию сортировки массива студентов и добавьте события кликов на соответствующие колонки.

function sortStudents(studentsArray, field, direction) {
    // создаём копию массива, чтобы не менять оригинал
    const sortedArray = [...studentsArray];
    
    sortedArray.sort((a, b) => {
        let valueA, valueB;
        
        // получаем значения для сравнения в зависимости от поля
        switch(field) {
            case 'fio':
                valueA = `${a.surname} ${a.name} ${a.patronymic}`.toLowerCase();
                valueB = `${b.surname} ${b.name} ${b.patronymic}`.toLowerCase();
                break;
            case 'faculty':
                valueA = a.faculty.toLowerCase();
                valueB = b.faculty.toLowerCase();
                break;
            case 'birthDate':
                valueA = a.birthDate.getTime();
                valueB = b.birthDate.getTime();
                break;
            case 'startYear':
                valueA = a.startYear;
                valueB = b.startYear;
                break;
            default:
                return 0;
        }
        
        // сравниваем значения
        let comparison = 0;
        if (valueA < valueB) {
            comparison = -1;
        } else if (valueA > valueB) {
            comparison = 1;
        }
        
        // меняем направление сортировки
        return direction === 'asc' ? comparison : -comparison;
    });
    
    return sortedArray;
}

// Этап 7. Создайте функцию фильтрации массива студентов и добавьте события для элементов формы.

function filterStudents(studentsArray) {
    // Получаем значения фильтров
    const filterFIO = document.getElementById('filterFIO').value.trim().toLowerCase();
    const filterFaculty = document.getElementById('filterFaculty').value.trim().toLowerCase();
    const filterStartYear = document.getElementById('filterStartYear').value;
    const filterEndYear = document.getElementById('filterEndYear').value;
    
    // Фильтруем массив (создаём копию)
    const filteredStudents = studentsArray.filter(student => {
        // Фильтр по Ф.И.О. (поиск подстроки)
        const fio = `${student.surname} ${student.name} ${student.patronymic}`.toLowerCase();
        if (filterFIO && !fio.includes(filterFIO)) {
            return false;
        }
        
        // Фильтр по факультету (поиск подстроки)
        if (filterFaculty && !student.faculty.toLowerCase().includes(filterFaculty)) {
            return false;
        }
        
        // Фильтр по году начала обучения (точное совпадение)
        if (filterStartYear && student.startYear !== Number(filterStartYear)) {
            return false;
        }
        
        // Фильтр по году окончания обучения (точное совпадение)
        const endYear = student.startYear + 4;
        if (filterEndYear && endYear !== Number(filterEndYear)) {
            return false;
        }
        
        return true;
    });
    
    return filteredStudents;
}

// функция применения фильтров и сортировки
function applyFiltersAndSort() {
    let resultStudents = filterStudents(studentsList);
    
    if (currentSort.field) {
        resultStudents = sortStudents(resultStudents, currentSort.field, currentSort.direction);
    }
    
    renderStudentsTable(resultStudents);
}

// добавляем обработчики клика на заголовки таблицы
const tableHeaders = document.querySelectorAll('.table-header-cell');
tableHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const field = this.getAttribute('data-sort');
        
        if (currentSort.field === field) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.field = field;
            currentSort.direction = 'asc';
        }
        
        // применяем фильтры и сортировку
        applyFiltersAndSort();
    });
});

const filterFIO = document.getElementById('filterFIO');
const filterFaculty = document.getElementById('filterFaculty');
const filterStartYear = document.getElementById('filterStartYear');
const filterEndYear = document.getElementById('filterEndYear');

// используем событие 'input' для реакции на каждое изменение
filterFIO.addEventListener('input', applyFiltersAndSort);
filterFaculty.addEventListener('input', applyFiltersAndSort);
filterStartYear.addEventListener('input', applyFiltersAndSort);
filterEndYear.addEventListener('input', applyFiltersAndSort);

// вспомогательные функции для расчётов
function calculateAge(birthDate) {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}

function getCourseStatus(startYear, endYear) {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();

    if (currentYear > endYear || (currentYear === endYear && currentMonth >= 8)) {
        return "закончил";
    }

    let course = currentYear - startYear + 1;
    if (currentMonth < 8) {
        course--;
    }
    
    if (course < 1) course = 1;
    if (course > 4) course = 4;

    return `${course} курс`;
}

applyFiltersAndSort();