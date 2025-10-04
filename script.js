const dis1=document.getElementById("dis1");
const dis2=document.getElementById("dis2");
const d1=document.getElementById("d1");
const d2=document.getElementById('d2');
const d3=document.getElementById('d3');
const d4=document.getElementById('d4');
const d5=document.getElementById('d5');
const d6=document.getElementById('d6');
const d7=document.getElementById('d7');
const d8=document.getElementById('d8');
const d9=document.getElementById('d9');
const d0=document.getElementById('d0');
const dp=document.getElementById('dp');
const add=document.getElementById('add');
const mul=document.getElementById('mul');
const sub=document.getElementById('sub');
const div=document.getElementById('div');
const eq=document.getElementById('eq');

let num1 = '';
let num2 = '';
let operator = '';
let strin = '';
let num3 = '';

function updateDisplay() {
    if(!strin) dis1.innerText = '0';
    else dis1.innerText = strin;
    if(!num3) dis2.innerText = '0';
    else dis2.innerText = num3;
    dis1.scrollLeft = dis1.scrollWidth;
    dis2.scrollLeft = dis2.scrollWidth;

}

function digit_click(d) {
    if (!operator){
        num1 += d;
        num3 = num1;
    }
    else{
        num2 += d;
        num3 = num2;
    }
    strin += d;
    updateDisplay();
}

function op_dec(op) {
    if (!num1) return alert('Enter number first');
    if (op === '=') {
        if (!num2) return alert('Enter second number');
        let result;
        switch(operator) {
            case '+': result = Number(num1) + Number(num2); break;
            case '-': result = Number(num1) - Number(num2); break;
            case '*': result = Number(num1) * Number(num2); break;
            case '/': {
                if(num2 == 0){
                    alert('Can not devide by zero, System is cleared..');
                    num1 = '';
                    num2 = '';
                    operator = '';
                    strin = '';
                    num3 = '';
                    dis1.innerText = '0';
                    dis2.innerText = '0';      
                    break;              
                }
                result = (Number(num1) / Number(num2)).toFixed(4); 
                break;
            }
        }
        strin = result;
        num1 = result.toString(); num2 = ''; operator = '';
        num3 = num1;
        updateDisplay();
    } else {
        if (!operator) {
            operator = op;
            strin += ' ' + (op === '*' ? '×' : op === '/' ? '÷' : op) + ' ';
            updateDisplay();
        }
        else{
            if (!num2) return alert('Enter second number');
            let result;
            switch(operator) {
                case '+': result = Number(num1) + Number(num2); break;
                case '-': result = Number(num1) - Number(num2); break;
                case '*': result = Number(num1) * Number(num2); break;
                case '/': {
                    if(num2 == 0){
                        alert('Can not devide by zero, System is cleared..');
                        num1 = '';
                        num2 = '';
                        operator = '';
                        strin = '';
                        num3 = '';
                        dis1.innerText = '0';
                        dis2.innerText = '0';      
                        break;              
                    }
                    result = (Number(num1) / Number(num2)).toFixed(4); 
                    break;
                }
            }
            operator = op;
            strin += ' ' + (op === '*' ? '×' : op === '/' ? '÷' : op) + ' ';
            num1 = result.toString();
            num2 = '';
            num3 = num1;
            updateDisplay();
        }
    }
}

d1.addEventListener("click", () => digit_click(1));
d2.addEventListener("click", () => digit_click(2));
d3.addEventListener("click", () => digit_click(3));
d4.addEventListener("click", () => digit_click(4));
d5.addEventListener("click", () => digit_click(5));
d6.addEventListener("click", () => digit_click(6));
d7.addEventListener("click", () => digit_click(7));
d8.addEventListener("click", () => digit_click(8));
d9.addEventListener("click", () => digit_click(9));
d0.addEventListener("click", () => digit_click(0));
dp.addEventListener("click", () => digit_click('.'));

mul.addEventListener("click", () => op_dec('*'));
add.addEventListener("click", () => op_dec('+'));
sub.addEventListener("click", () => op_dec('-'));
div.addEventListener("click", () => op_dec('/'));
eq.addEventListener("click", () => op_dec('='));

ac.addEventListener("click", () => {
    num1 = '';
    num2 = '';
    operator = '';
    strin = '';
    num3 = '';
    dis1.innerText = '0';
    dis2.innerText = '0';
})

c.addEventListener("click", () => {
    if (!strin) return; 
    console.log(strin.slice(-2, -1));
    if (strin.slice(-1) === ' ' && strin.slice(-2, -1) !== ' ') {
        strin = strin.slice(0, -3);
        operator = '';  
        num2 = '';       
        num3 = num1;     
    } else {
        strin = strin.slice(0, -1);
        if (!operator) {
            num1 = num1.slice(0, -1);
            num3 = num1;
        } else {
            num2 = num2.slice(0, -1);
            num3 = num2;
        }
    }
    updateDisplay();
});



