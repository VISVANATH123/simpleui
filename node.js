
const countDisplay = document.getElementById('count-display');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const clearBtn = document.getElementById('clear-btn');
const errorMessage = document.getElementById('error-message');

let count = 0;

incrementBtn.addEventListener('click', () => {
    count++; 
    countDisplay.textContent = count; 
    errorMessage.style.visibility = 'hidden'; 
});

decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--; 
        countDisplay.textContent = count; 
    } else {
        errorMessage.style.visibility = 'visible';
    }
});

clearBtn.addEventListener('click', () => {
    count = 0; 
    countDisplay.textContent = count; 
    errorMessage.style.visibility = 'hidden'; 
});