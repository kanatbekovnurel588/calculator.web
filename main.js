const display = document.querySelector('input[name="display"]');
const buttons = document.querySelectorAll('input[type="button"]');
const operators = ['+', '-', '*', '/', '.'];

// Основная функция обработки нажатий
function handleInput(value) {
    if (display.value === 'Ошибка') {
        display.value = '';
    }

    if (value === 'AC') {
        display.value = '';
    } else if (value === 'DEL') {
        display.value = display.value.toString().slice(0, -1);
    } else if (value === '=') {
        if (display.value === '') return;
        try {
            const result = eval(display.value);
            if (!isFinite(result)) {
                display.value = 'Ошибка';
            } else {
                display.value = result;
            }
        } catch {
            display.value = 'Ошибка';
        }
    } else {
        // Защита от двух операторов подряд (например, 5++5)
        const lastChar = display.value.slice(-1);
        if (operators.includes(value) && operators.includes(lastChar)) {
            display.value = display.value.slice(0, -1) + value;
            return;
        }
        display.value += value;
    }
}

// Клики по кнопкам на экране
buttons.forEach(button => {
    button.addEventListener('click', () => {
        handleInput(button.value);
    });
});

// Поддержка физической клавиатуры
document.addEventListener('keydown', (event) => {
    const key = event.key;

    if ((key >= '0' && key <= '9') || operators.includes(key)) {
        handleInput(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        handleInput('=');
    } else if (key === 'Backspace') {
        handleInput('DEL');
    } else if (key === 'Escape') {
        handleInput('AC');
    }
});
