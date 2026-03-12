const upper = document.querySelector('#upper');
const lower = document.querySelector('#lower');
const special = document.querySelector('#special');
let output = document.querySelector('.output');

const upperCase = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];
const lowerCase = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
const symbols = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "!", "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "+", "-", "=", "[", "]", "{", "}", "|", ";", ":", "'", ",", ".", "<", ">", "?", "/"];

function generatePass() {
    const passLength = Number(document.querySelector('#len').value);
    let randomNum = passLength;
    let sum;
    let i = 0;
    let newArr = [];
    output.textContent = "";

    while (i < randomNum) {
        if (upper.checked && !lower.checked && !special.checked) {
            sum = Math.floor(Math.random() * upperCase.length);
            output.textContent += upperCase[sum];

            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.marginTop = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)'
            output.style.padding = '20px';
            output.style.textAlign = 'center';
        } else if (upper.checked && lower.checked && !special.checked) {
            newArr = upperCase.concat(lowerCase);
            sum = Math.floor(Math.random() * newArr.length);
            output.textContent += newArr[sum];

            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        } else if (upper.checked && !lower.checked && special.checked) {
            newArr = upperCase.concat(symbols);
            sum = Math.floor(Math.random() * newArr.length);

            output.textContent += newArr[sum];
            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        } else if (!upper.checked && lower.checked && special.checked) {
            newArr = lowerCase.concat(symbols);
            sum = Math.floor(Math.random() * newArr.length);

            output.textContent += newArr[sum];
            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        } else if (!upper.checked && !lower.checked && special.checked) {
            newArr = symbols;
            sum = Math.floor(Math.random() * newArr.length);

            output.textContent += newArr[sum];
            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        } else if (!upper.checked && lower.checked && !special.checked) {
            newArr = lowerCase;
            sum = Math.floor(Math.random() * newArr.length);

            output.textContent += newArr[sum];
            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        } else if (!upper.checked && !lower.checked && !special.checked) {
            return null;
        } else if (upper.checked && lower.checked && special.checked) {
            newArr = upperCase.concat(lowerCase, symbols);
            sum = Math.floor(Math.random() * newArr.length);

            output.textContent += newArr[sum];
            output.style.display = 'block';
            output.style.borderRadius = '20px';
            output.style.padding = '10px';
            output.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.4)';
            output.style.marginTop = '20px';
            output.style.textAlign = 'center';
        }
        i++;
    }
}

function resetPass() {
    output.textContent = "";
    output.style.display = 'none';
}
