// Этап 1. Создайте функцию, генерирующую массив парных чисел. Пример массива, который должна возвратить функция: [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8].count - количество пар.

function createNumbersArray(count) {
    const arr = [];
    for (let i = 1; i <= count; i++) {
        arr.push(i, i);
    }
    return arr;
}

// Этап 2. Создайте функцию перемешивания массива.Функция принимает в аргументе исходный массив и возвращает перемешанный массив. arr - массив чисел

function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// Этап 3. Используйте две созданные функции для создания массива перемешанными номерами. На основе этого массива вы можете создать DOM-элементы карточек. У каждой карточки будет свой номер из массива произвольных чисел. Вы также можете создать для этого специальную функцию. count - количество пар.
// Этап 4. На основе массива создайте DOM-элементы карточек:
// • Создайте функцию, которая будет создавать карточку с номером из массива произвольных чисел.
// • Добавьте событие клика, в котором будут условия и проверки на совпадение карточек.
function startGame(count) {
    const board = document.querySelector('.game-board');
    const restartContainer = document.querySelector('.restart-container');
    const restartBtn = document.querySelector('.restart-btn');
    
    board.innerHTML = '';
    restartContainer.style.display = 'none';

    const numbers = shuffle(createNumbersArray(count));
    let firstCard = null;
    let secondCard = null;
    let pairsFound = 0;
    const totalPairs = count;

    function createCard(number) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.number = number;
        
        const front = document.createElement('div');
        front.classList.add('card-front');
        
        const back = document.createElement('div');
        back.classList.add('card-back');
        back.textContent = number;
        
        card.appendChild(front);
        card.appendChild(back);

        card.addEventListener('click', () => {
            if (card === firstCard) return;
            if (card.classList.contains('active')) return;

            if (firstCard && secondCard) {
                firstCard.classList.remove('active');
                secondCard.classList.remove('active');
                firstCard = null;
                secondCard = null;
            }

            card.classList.add('active');

            if (!firstCard) {
                firstCard = card;
                return;
            }

            secondCard = card;
            checkForMatch();
        });

        board.appendChild(card);
    }

    function checkForMatch() {
        const isMatch = firstCard.dataset.number === secondCard.dataset.number;
        if (isMatch) {
            disableCards();
        }
    }

    function disableCards() {
        pairsFound++;
        firstCard = null;
        secondCard = null;
        if (pairsFound === totalPairs) {
            restartContainer.style.display = 'block';
        }
    }

    numbers.forEach(num => createCard(num));
}

document.addEventListener('DOMContentLoaded', () => {
    const restartBtn = document.querySelector('.restart-btn');
    startGame(8);
    restartBtn.addEventListener('click', () => {
        startGame(8);
    });
});