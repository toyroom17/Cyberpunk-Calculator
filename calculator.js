class Calculator {
    constructor(previousOperandElement, currentOperandElement) {
        this.previousOperandElement = previousOperandElement;
        this.currentOperandElement = currentOperandElement;
        this.clear();
    }

    clear() {
        this.currentOperand = '';
        this.previousOperand = '';
        this.operator = undefined;
        this.updateDisplay();
    }

    delete() {
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        this.currentOperand = this.currentOperand.toString() + number.toString();
        this.updateDisplay();
    }

    chooseOperator(operator) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operator = operator;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operator) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '*':
                computation = prev * current;
                break;
            case '/':
                if (current === 0) {
                    alert('Cannot divide by zero!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        // Round to avoid floating point errors
        computation = Math.round(computation * 100000000) / 100000000;

        return computation;
    }

    updateDisplay() {
        this.currentOperandElement.innerText = this.currentOperand || '0';
        if (this.operator != null) {
            this.previousOperandElement.innerText = `${this.previousOperand} ${this.operator}`;
        } else {
            this.previousOperandElement.innerText = '';
        }
    }

    getDisplayValue() {
        if (this.operator != null) {
            return `${this.previousOperand} ${this.operator} ${this.currentOperand}`;
        } else if (this.previousOperand) {
            return this.previousOperand;
        }
        return this.currentOperand;
    }
}

class CalculatorHistory {
    constructor(historyListElement, clearHistoryButtonElement) {
        this.historyListElement = historyListElement;
        this.clearHistoryButtonElement = clearHistoryButtonElement;
        this.history = JSON.parse(localStorage.getItem('calculatorHistory')) || [];
        this.render();
    }

    addEntry(expression, result) {
        this.history.unshift({ expression, result });
        // Keep only last 20 entries
        if (this.history.length > 20) {
            this.history.pop();
        }
        this.saveToStorage();
        this.render();
    }

    clear() {
        this.history = [];
        this.saveToStorage();
        this.render();
    }

    saveToStorage() {
        localStorage.setItem('calculatorHistory', JSON.stringify(this.history));
    }

    render() {
        if (this.history.length === 0) {
            this.historyListElement.innerHTML = '<p class="history-empty">No calculations yet...</p>';
            return;
        }

        this.historyListElement.innerHTML = this.history
            .map(entry => `<div class="history-item">${entry.expression} = <strong>${entry.result}</strong></div>`)
            .join('');
    }
}

// Initialize calculator and history
const previousOperandElement = document.getElementById('previousOperand');
const currentOperandElement = document.getElementById('currentOperand');
const historyListElement = document.getElementById('historyList');
const clearHistoryButtonElement = document.getElementById('clearHistoryBtn');

const calculator = new Calculator(previousOperandElement, currentOperandElement);
const history = new CalculatorHistory(historyListElement, clearHistoryButtonElement);

// Button event listeners
const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-action="equals"]');
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');

// Number buttons
numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.getAttribute('data-number'));
    });
});

// Operator buttons
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperator(button.getAttribute('data-operator'));
    });
});

// Equals button
equalsButton.addEventListener('click', () => {
    const result = calculator.compute();
    if (result !== undefined) {
        const expression = calculator.getDisplayValue();
        history.addEntry(expression, result);
        calculator.currentOperand = result;
        calculator.operator = undefined;
        calculator.previousOperand = '';
        calculator.updateDisplay();
    }
});

// Clear button
clearButton.addEventListener('click', () => {
    calculator.clear();
});

// Delete button
deleteButton.addEventListener('click', () => {
    calculator.delete();
});

// Clear history button
clearHistoryButtonElement.addEventListener('click', () => {
    history.clear();
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    // Numbers (0-9)
    if (/^[0-9]$/.test(e.key)) {
        calculator.appendNumber(e.key);
    }
    
    // Decimal point
    if (e.key === '.') {
        e.preventDefault();
        calculator.appendNumber('.');
    }
    
    // Operators
    if (e.key === '+' || e.key === '-') {
        e.preventDefault();
        calculator.chooseOperator(e.key);
    }
    
    if (e.key === '*') {
        e.preventDefault();
        calculator.chooseOperator('*');
    }
    
    if (e.key === '/' ) {
        e.preventDefault();
        calculator.chooseOperator('/');
    }
    
    // Enter for equals
    if (e.key === 'Enter') {
        e.preventDefault();
        const result = calculator.compute();
        if (result !== undefined) {
            const expression = calculator.getDisplayValue();
            history.addEntry(expression, result);
            calculator.currentOperand = result;
            calculator.operator = undefined;
            calculator.previousOperand = '';
            calculator.updateDisplay();
        }
    }
    
    // Escape or Backspace for clear/delete
    if (e.key === 'Escape') {
        e.preventDefault();
        calculator.clear();
    }
    
    if (e.key === 'Backspace') {
        e.preventDefault();
        calculator.delete();
    }
});
