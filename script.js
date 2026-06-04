function cal(digit, value=0) {
    console.log(digit, value);
    const displayInput = document.getElementById('display');
    if(displayInput.innerHTML == 0) {
        displayInput.textContent = value;
    } else {
        displayInput.textContent += value;
    }
    
    }

function equ(digit) {
    console.log(digit);
    const displayInput = document.getElementById('display');
    if(eval(displayInput.textContent)){
        displayInput.textContent = eval(displayInput.textContent);
    }
}
function cle(digit) {
    console.log(digit);
    const displayInput = document.getElementById('display');
    displayInput.textContent = '0';
}   
function del(digit) {
    console.log(digit);
    const displayInput = document.getElementById('display');
    displayInput.textContent = displayInput.textContent.slice(0, -1) || '0';
}
