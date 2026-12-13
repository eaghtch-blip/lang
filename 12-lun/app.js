const cardNumber = '4561-2612-1234-5464';
function lunMethod(card) {
  const digits = card.replaceAll('-', '').split('').map(Number);
  for (let i = 0; i < digits.length; i++) {
    if ((digits.length - i) % 2 === 0) {
      digits[i] = digits[i] * 2;
      if (digits[i] > 9) {
        digits[i] = digits[i] - 9;
      }
    }
  } 
  const sum = digits.reduce((acc, curr) => acc + curr, 0);
  return sum % 10 === 0;
}

console.log(lunMethod(cardNumber));