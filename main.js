const API_URL = 'http://localhost:3000/api/students';

let studentsList = []; // массив пустой, заполняется с сервера
let currentSort = {
    field: null,
    direction: 'asc'
};

// вспомогательные функции 
function calculateAge(birthDate) {
    const today = new Date();
    const bDate = typeof birthDate === 'string' ? new Date(birthDate) : birthDate;
    let age = today.getFullYear() - bDate.getFullYear();
    const m = today.getMonth() - bDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < bDate.getDate())) {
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

// функции отрисовки 
function getStudentItem(studentObj) {
    const tr = document.createElement('tr');
    
    // фио
    const tdFio = document.createElement('td');
    tdFio.textContent = `${studentObj.surname} ${studentObj.name} ${studentObj.patronymic}`;
    tr.appendChild(tdFio);

    // факультет
    const tdFaculty = document.createElement('td');
    tdFaculty.textContent = studentObj.faculty;
    tr.appendChild(tdFaculty);

    // даты рождения и возраст
    const tdBirth = document.createElement('td');
    const birthDate = typeof studentObj.birthDate === 'string' ? new Date(studentObj.birthDate) : studentObj.birthDate;
    const dateStr = birthDate.toLocaleDateString('ru-RU');
    const age = calculateAge(birthDate);
    tdBirth.textContent = `${dateStr} (${age} лет)`;
    tr.appendChild(tdBirth);

    // годы обучения 
    const tdStudy = document.createElement('td');
    const endYear = studentObj.startYear + 4;
    const studyRange = `${studentObj.startYear}-${endYear}`;
    const courseStatus = getCourseStatus(studentObj.startYear, endYear);
    tdStudy.textContent = `${studyRange} (${courseStatus})`;
    tr.appendChild(tdStudy);

    // удаление
    const tdActions = document.createElement('td');
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.dataset.id = studentObj.id; 
    deleteBtn.style.cursor = 'pointer';
    deleteBtn.style.backgroundColor = '#ff4d4d';
    deleteBtn.style.color = 'white';
    deleteBtn.style.border = 'none';
    deleteBtn.style.padding = '5px 10px';
    deleteBtn.style.borderRadius = '4px';
    
    deleteBtn.addEventListener('click', () => handleDeleteStudent(studentObj.id));
    tdActions.appendChild(deleteBtn);
    tr.appendChild(tdActions);

    return tr;
}

function renderStudentsTable(studentsArray) {
    const tableBody = document.getElementById('studentsTableBody');
    tableBody.innerHTML = '';
    studentsArray.forEach(student => {
        const studentRow = getStudentItem(student);
        tableBody.appendChild(studentRow);
    });
}

// загрузка студентов с сервера
async function loadStudents() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Ошибка загрузки');
        const data = await response.json();
        studentsList = data;
        applyFiltersAndSort();
    } catch (error) {
        console.error('Не удалось загрузить студентов:', error);
        alert('Ошибка подключения к серверу. Убедитесь, что сервер запущен.');
    }
}

// добавление студента
async function handleAddStudent(newStudentData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newStudentData)
        });
        
        if (!response.ok) {
            const errData = await response.json();
            throw new Error(errData.errors ? errData.errors.map(e => e.message).join(', ') : 'Ошибка добавления');
        }
        
        await loadStudents(); 
        return true;
    } catch (error) {
        alert(error.message);
        return false;
    }
}

// удаление студента
async function handleDeleteStudent(id) {
    if (!confirm('Вы уверены, что хотите удалить этого студента?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Ошибка удаления');
        
        await loadStudents();
    } catch (error) {
        alert('Не удалось удалить студента: ' + error.message);
    }
}

// обработчики событий

const addStudentForm = document.getElementById('addStudentForm');
const errorMessagesBlock = document.getElementById('errorMessages');

addStudentForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    errorMessagesBlock.innerHTML = '';
    const errors = [];

    const surname = document.getElementById('surname').value.trim();
    const name = document.getElementById('name').value.trim();
    const patronymic = document.getElementById('patronymic').value.trim();
    const birthDateInput = document.getElementById('birthDate').valueAsDate;
    const startYearInput = document.getElementById('startYear').value;
    const faculty = document.getElementById('faculty').value.trim();

    const today = new Date();
    const currentYear = today.getFullYear();

    // валидация
    if (!surname) errors.push('Фамилия обязательна');
    if (!name) errors.push('Имя обязательно');
    if (!patronymic) errors.push('Отчество обязательно');
    if (!faculty) errors.push('Факультет обязателен');

    if (!birthDateInput) {
        errors.push('Дата рождения обязательна');
    } else if (birthDateInput > today) {
        errors.push('Дата рождения не может быть в будущем');
    }

    const startYear = startYearInput ? Number(startYearInput) : null;
    if (!startYearInput) {
        errors.push('Год начала обучения обязателен');
    } else if (startYear < 2000 || startYear > currentYear) {
        errors.push('Некорректный год начала обучения');
    }

    if (errors.length > 0) {
        errors.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            errorMessagesBlock.appendChild(li);
        });
    } else {
        const newStudent = {
            surname,
            name,
            patronymic,
            birthDate: birthDateInput.toISOString(), 
            startYear,
            faculty
        };
        
        const success = await handleAddStudent(newStudent);
        if (success) {
            addStudentForm.reset();
        }
    }
});

// фильтры и сортировка
function filterStudents(studentsArray) {
    const filterFIO = document.getElementById('filterFIO').value.trim().toLowerCase();
    const filterFaculty = document.getElementById('filterFaculty').value.trim().toLowerCase();
    const filterStartYear = document.getElementById('filterStartYear').value;
    const filterEndYear = document.getElementById('filterEndYear').value;

    return studentsArray.filter(student => {
        const fio = `${student.surname} ${student.name} ${student.patronymic}`.toLowerCase();
        if (filterFIO && !fio.includes(filterFIO)) return false;
        if (filterFaculty && !student.faculty.toLowerCase().includes(filterFaculty)) return false;
        if (filterStartYear && student.startYear !== Number(filterStartYear)) return false;
        
        const endYear = student.startYear + 4;
        if (filterEndYear && endYear !== Number(filterEndYear)) return false;

        return true;
    });
}

function sortStudents(studentsArray, field, direction) {
    const sortedArray = [...studentsArray];
    sortedArray.sort((a, b) => {
        let valueA, valueB;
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
                valueA = new Date(a.birthDate).getTime();
                valueB = new Date(b.birthDate).getTime();
                break;
            case 'startYear':
                valueA = a.startYear;
                valueB = b.startYear;
                break;
            default: return 0;
        }
        let comparison = valueA < valueB ? -1 : (valueA > valueB ? 1 : 0);
        return direction === 'asc' ? comparison : -comparison;
    });
    return sortedArray;
}

function applyFiltersAndSort() {
    let resultStudents = filterStudents(studentsList);
    if (currentSort.field) {
        resultStudents = sortStudents(resultStudents, currentSort.field, currentSort.direction);
    }
    renderStudentsTable(resultStudents);
}

// сортировка по клику на заголовки
const tableHeaders = document.querySelectorAll('.table-header-cell');
tableHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const field = this.getAttribute('data-sort');
        if (!field) return;
        if (currentSort.field === field) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.field = field;
            currentSort.direction = 'asc';
        }
        applyFiltersAndSort();
    });
});

// фильтры
['filterFIO', 'filterFaculty', 'filterStartYear', 'filterEndYear'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener('input', applyFiltersAndSort);
});

loadStudents();