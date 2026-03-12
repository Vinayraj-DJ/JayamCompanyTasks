

let counter = 0;


const counterValueElement = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
function updateDisplay() {
    counterValueElement.textContent = counter;
    if (counter === 0) {
        decrementBtn.classList.add('btn-disabled');
        decrementBtn.disabled = true;
    } else {
        decrementBtn.classList.remove('btn-disabled');
        decrementBtn.disabled = false;
    }
}
function increment() {
    counter++;
    updateDisplay();
}
function decrement() {
    if (counter > 0) {
        counter--;
        updateDisplay();
    }
}
function reset() {
    counter = 0;
    updateDisplay();
}
incrementBtn.addEventListener('click', increment);
decrementBtn.addEventListener('click', decrement);
resetBtn.addEventListener('click', reset);
updateDisplay();
