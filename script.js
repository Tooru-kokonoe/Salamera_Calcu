const display = document.getElementById('display');
const prevOp = document.getElementById('previous-op');

function appendToDisplay(input) {
    if (display.innerText === '0' || display.innerText === 'Error') {
        display.innerText = input;
    } else {
        display.innerText += input;
    }
}

function clearDisplay() {
    display.innerText = '0';
    prevOp.innerText = '';
}

function deleteLast() {
    if (display.innerText.length > 1) {
        display.innerText = display.innerText.slice(0, -1);
    } else {
        display.innerText = '0';
    }
}

function calculate() {
    try {

        const expression = display.innerText;
        
        const result = eval(expression.replace('×', '*').replace('÷', '/'));
        
        if (!isFinite(result)) {
            display.innerText = "Error";
        } else {
            prevOp.innerText = expression + " =";
            display.innerText = Number.isInteger(result) ? result : result.toFixed(4);
        }
    } catch (e) {
        display.innerText = "Error";
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendToDisplay(e.key);
    if (['+', '-', '*', '/'].includes(e.key)) appendToDisplay(e.key);
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Backspace') deleteLast();
    if (e.key === 'Escape') clearDisplay();
});