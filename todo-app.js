(function() {
//создаем и возвращаем заголовок приложения
function createAppTitle(title) {
    let appTitle = document.createElement('h2');
    appTitle.innerHTML = title;
    return appTitle;
}

//создаем и возвращаем форму для создания дела
function createTodoItemForm() {
    let form = document.createElement('form');
    let input = document.createElement('input');
    let buttonWrapper = document.createElement('div');
    let button = document.createElement('button');

    form.classList.add('input-group', 'mb-3');
    input.classList.add('form-control');
    input.placeholder = 'Введите название нового дела';
    buttonWrapper.classList.add('input-group-append');
    button.classList.add('btn', 'btn-primary');
    button.textContent = 'Добавить дело';
    
    buttonWrapper.append(button);
    form.append(input);
    form.append(buttonWrapper);

    return {
        form,
        input,
        button
    };
}

//создаем и возвращаем список элементов
function createTodoList() {
    let list = document.createElement('ul');
    list.classList.add('list-group');
    return list;
}

//функция принимает объект {name, done}
function createTodoItem(todoData) {
    let item = document.createElement('li');
    //кнопки помещаем в элемент, который красиво покажет их в одной группе
    let buttonGroup = document.createElement('div');
    let doneButton = document.createElement('button');
    let deleteButton = document.createElement('button');

    //устанавливаем стили для элемента списка, а так же для размещения кнопок в его правой части с помощью flex
    item.classList.add('list-group-item', 'd-flex', 'justify-content-between', 'align-items-center'); 
    //используем name из переданного объекта 
    item.textContent = todoData.name;

    //проверяем статус done
    if (todoData.done) {
        item.classList.add('list-group-item-success');
    }

    buttonGroup.classList.add('btn-group', 'btn-group-sm');
    doneButton.classList.add('btn', 'btn-success');
    doneButton.textContent = 'Готово';
    deleteButton.classList.add('btn', 'btn-danger');
    deleteButton.textContent = 'Удалить';
    
    //вкладываем кнопки в отдельный элемент, чтобы они объединились в один блок
    buttonGroup.append(doneButton);
    buttonGroup.append(deleteButton);
    item.append(buttonGroup);

    //приложению нужен доступ к самому элементу и кнопкам, чтобы обрабатывать события нажатия
    return {
        item,
        doneButton,
        deleteButton
    };
}

//генерируем уникальный id для каждого дела
function generateId(todosArray) {
    if (todosArray.length === 0) {
        return 1;
    }

    let maxId = Math.max(...todosArray.map(todo => todo.id));
    return maxId + 1;
}

//функция для записи данных в LocalStorage
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

//функция для чтения данных из LocalStorage
function loadFromLocalStorage(key) {
    let data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

//функция отрисовки дел из массива 
function renderTodos(todosArray, todoList, storageKey) {
    //очистка списка
    todoList.innerHTML = '';
    
    //отрисовка каждого дела из массива
    todosArray.forEach(todo => {
        let todoItem = createTodoItem(todo);
        
        //добавление обработчиков на кнопки
        todoItem.doneButton.addEventListener('click', function() {
            todoItem.item.classList.toggle('list-group-item-success');
            //обновление статуса в массиве
            let todoItemData = todosArray.find(t => t.id === todo.id);
            if (todoItemData) {
                todoItemData.done = !todoItemData.done;
            }
            //сохранение в LocalStorage
            saveToLocalStorage(storageKey, todosArray);
        });
        
        todoItem.deleteButton.addEventListener('click', function() {
            if (confirm('Вы уверены?')) {
                todoItem.item.remove();
                //удаление из массива
                let index = todosArray.findIndex(t => t.id === todo.id);
                if (index !== -1) {
                    todosArray.splice(index, 1);
                }
                //сохранение в LocalStorage
                saveToLocalStorage(storageKey, todosArray);
            }
        });
        
        todoList.append(todoItem.item);
    });
}

function createTodoApp(container, title = 'Список дел', listName = 'default') {
    let todoAppTitle = createAppTitle(title);
    let todoItemForm = createTodoItemForm();
    let todoList = createTodoList();

    container.append(todoAppTitle);
    container.append(todoItemForm.form);
    container.append(todoList);

    //массив для хранения дел
    let todosArray = [];
    
    //формирование уникальных ключей для LocalStorage 
    let storageKey = `todos_${listName}`;

    //установка атрибута disabled при загрузке, так как поле ввода пустое 
    todoItemForm.button.disabled = true;

    //если в поле для ввода что-то введено, то кнопка становится активной, если поле очищено, то кнопка снова отключается
    todoItemForm.input.addEventListener('input', function() {
        todoItemForm.button.disabled = !this.value.trim().length;
    });

    //проверка LocalStorage при загрузке
    let savedTodos = loadFromLocalStorage(storageKey);
    if (savedTodos && savedTodos.length > 0) {
        todosArray = savedTodos;
        renderTodos(todosArray, todoList, storageKey);
    }

    //браузер создает событие submit на форме по нажатию на Enter или на кнопку создания дела
    todoItemForm.form.addEventListener('submit', function(e) {
        //эта строчка необходима, чтобы предотвратить стандартное действие браузера 
        //в данном случае мы не хотим, чтобы страница перезагружалась при отправке формы
        e.preventDefault();

        //игнорируем создание элемента, если пользователь ничего не ввел в поле
        if (!todoItemForm.input.value) {
            return;
        }

        //передача в функцию объект с id, name и done 
        let newTodo = {
            id: generateId(todosArray),
            name: todoItemForm.input.value,
            done: false
        };

        //добавляем объект в массив 
        todosArray.push(newTodo);

        //создаем DOM-элемент
        let todoItem = createTodoItem(newTodo);  

        //добавляем обработчики на кнопки
        todoItem.doneButton.addEventListener('click', function() {
            todoItem.item.classList.toggle('list-group-item-success');
            //обновляем статус в массиве
            let todo = todosArray.find(t => t.id === newTodo.id);
            if (todo) {
                todo.done = !todo.done;
            }
            //сохраняем в LocalStorage
            saveToLocalStorage(storageKey, todosArray);
        });
        
        todoItem.deleteButton.addEventListener('click', function() {
            if (confirm('Вы уверены?')) {
                todoItem.item.remove();
                //удаляем из массива
                let index = todosArray.findIndex(t => t.id === newTodo.id);
                if (index !== -1) {
                    todosArray.splice(index, 1);
                }
                //сохраняем в LocalStorage
                saveToLocalStorage(storageKey, todosArray);
            }
        });

        //создаем и добавляем в список новое дело с названием из поля для ввода  
        todoList.append(todoItem.item);

        //обнуляем значение в поле, чтобы не пришлось стирать его вручную 
        todoItemForm.input.value = '';

        //после очистки поля кнопку снова нужно заблокировать 
        todoItemForm.button.disabled = true;
        
        //сохраняем в LocalStorage после добавления нового дела
        saveToLocalStorage(storageKey, todosArray);

        console.log('Текущий массив дел:', todosArray);
        console.log('LocalStorage:', localStorage.getItem(storageKey));
    });
}

window.createTodoApp = createTodoApp;
})();