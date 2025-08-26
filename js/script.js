document.addEventListener('DOMContentLoaded', function() {
            // العناصر الأساسية
            const previousOperandElement = document.querySelector('.previous-operand');
            const currentOperandElement = document.querySelector('.current-operand');
            const clearButton = document.querySelector('.clear');
            const deleteButton = document.querySelector('.delete');
            const equalsButton = document.querySelector('.equals');
            const numberButtons = document.querySelectorAll('.buttons button:not(.operator):not(.clear):not(.delete):not(.equals):not(.memory)');
            const operatorButtons = document.querySelectorAll('.operator');
            const memoryButtons = document.querySelectorAll('.memory');
            
            // المتغيرات
            let currentOperand = '0';
            let previousOperand = '';
            let operation = undefined;
            let shouldResetScreen = false;
            let memory = 0;
            let newCalculation = true;
            
            // تحديث الشاشة
            function updateDisplay() {
                currentOperandElement.textContent = currentOperand;
                if (operation != null) {
                    previousOperandElement.textContent = `${previousOperand} ${getOperationSymbol(operation)}`;
                } else {
                    previousOperandElement.textContent = previousOperand;
                }
            }
            
            // إضافة رقم
            function appendNumber(number) {
                if (newCalculation) {
                    currentOperand = '';
                    previousOperand = '';
                    operation = undefined;
                    newCalculation = false;
                }
                
                if (shouldResetScreen) {
                    currentOperand = '';
                    shouldResetScreen = false;
                }
                
                if (number === '.' && currentOperand.includes('.')) return;
                if (currentOperand === '0' && number !== '.') {
                    currentOperand = number;
                } else {
                    currentOperand += number;
                }
            }
            
            // اختيار العملية
            function chooseOperation(op) {
                if (currentOperand === '') return;
                
                if (previousOperand !== '') {
                    calculate();
                }
                
                operation = op;
                previousOperand = currentOperand;
                shouldResetScreen = true;
                newCalculation = false;
            }
            
            // إجراء العمليات الحسابية
            function calculate() {
                let computation;
                const prev = parseFloat(previousOperand);
                const current = parseFloat(currentOperand);
                
                if (isNaN(prev) || isNaN(current)) return;
                
                switch (operation) {
                    case '+':
                        computation = prev + current;
                        break;
                    case '-':
                        computation = prev - current;
                        break;
                    case '×':
                        computation = prev * current;
                        break;
                    case '÷':
                        if (current === 0) {
                            computation = 'خطأ: القسمة على صفر';
                        } else {
                            computation = prev / current;
                        }
                        break;
                    case '%':
                        computation = prev % current;
                        break;
                    case '√':
                        computation = Math.sqrt(current);
                        break;
                    default:
                        return;
                }
                
                currentOperand = computation.toString();
                operation = undefined;
                previousOperand = '';
                newCalculation = true;
            }
            
            // مسح الشاشة
            function clear() {
                currentOperand = '0';
                previousOperand = '';
                operation = undefined;
                newCalculation = true;
            }
            
            // حذف آخر رقم
            function deleteNumber() {
                if (currentOperand.length === 1) {
                    currentOperand = '0';
                } else {
                    currentOperand = currentOperand.slice(0, -1);
                }
            }
            
            // الحصول على رمز العملية
            function getOperationSymbol(op) {
                switch (op) {
                    case '+': return '+';
                    case '-': return '-';
                    case '×': return '×';
                    case '÷': return '÷';
                    case '%': return '%';
                    case '√': return '√';
                    default: return '';
                }
            }
            
            // وظائف الذاكرة
            function handleMemory(action) {
                const current = parseFloat(currentOperand);
                if (isNaN(current)) return;
                
                switch (action) {
                    case 'MC':
                        memory = 0;
                        break;
                    case 'MR':
                        currentOperand = memory.toString();
                        break;
                    case 'M+':
                        memory += current;
                        break;
                    case 'M-':
                        memory -= current;
                        break;
                }
                
                newCalculation = true;
            }
            
            // إضافة المستمعين للأحداث
            numberButtons.forEach(button => {
                button.addEventListener('click', () => {
                    appendNumber(button.textContent);
                    updateDisplay();
                });
            });
            
            operatorButtons.forEach(button => {
                button.addEventListener('click', () => {
                    chooseOperation(button.textContent);
                    updateDisplay();
                });
            });
            
            equalsButton.addEventListener('click', () => {
                calculate();
                updateDisplay();
            });
            
            clearButton.addEventListener('click', () => {
                clear();
                updateDisplay();
            });
            
            deleteButton.addEventListener('click', () => {
                deleteNumber();
                updateDisplay();
            });
            
            memoryButtons.forEach(button => {
                button.addEventListener('click', () => {
                    handleMemory(button.textContent);
                    updateDisplay();
                });
            });
            
            // دعم لوحة المفاتيح
            document.addEventListener('keydown', (e) => {
                if (/[0-9]/.test(e.key)) {
                    appendNumber(e.key);
                } else if (e.key === '.') {
                    appendNumber('.');
                } else if (e.key === '+' || e.key === '-') {
                    chooseOperation(e.key);
                } else if (e.key === '*' || e.key === 'x') {
                    chooseOperation('×');
                } else if (e.key === '/') {
                    chooseOperation('÷');
                } else if (e.key === 'Enter' || e.key === '=') {
                    e.preventDefault();
                    calculate();
                } else if (e.key === 'Backspace') {
                    deleteNumber();
                } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
                    clear();
                } else if (e.key === '%') {
                    chooseOperation('%');
                }
                updateDisplay();
            });
            
            // التهيئة الأولية
            updateDisplay();
        });