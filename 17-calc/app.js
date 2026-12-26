// 'use strict';
// function submitForm(){
//   const input1 = document.querySelectorAll('.input')[0].value;
//   const input2 = document.querySelectorAll('.input')[1].value;
//    if(!input1 && !input2){
//      return;
//    }
//   let result;
//   if(document.querySelectorAll('.button')[0].innerText == '+'){
//     return result = Number(input1) + Number(input2);
//   }
//    else if(document.querySelectorAll('.button')[1].innerText == '-'){
//     return result = Number(input1) - Number(input2);
//    }
//     else if(document.querySelectorAll('.button')[2].innerText == '/'){
//     return result = Number(input1) / Number(input2);
//     }
//      if(document.querySelectorAll('.button')[3].innerText == '*'){
//     return result = Number(input1) * Number(input2);
//      }
//   document.querySelector('.panel').innerText = result;
//   document.querySelectorAll('.input')[0].value = '';
//   document.querySelectorAll('.input')[1].value = '';
// }
'use strict';

function submitForm(operator) {
  const inputs = document.querySelectorAll('.input');
  const input1 = inputs[0].value;
  const input2 = inputs[1].value;

  if (!input1 || !input2) {
    return;
  }

  const a = Number(input1);
  const b = Number(input2);
  let result;

  if (operator === '+') {
    result = a + b;
  } else if (operator === '-') {
    result = a - b;
  } else if (operator === '/') {
    result = a / b;
  } else if (operator === '*') {
    result = a * b;
  }

  document.querySelector('.panel').innerText = result;
  inputs[0].value = '';
  inputs[1].value = '';
}
document.addEventListener('keydown', function (event) {
  if (['+', '-', '*', '/'].includes(event.key)) {
    event.preventDefault();
    submitForm(event.key);
  }
});

