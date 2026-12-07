function convertMoney(sum,firstValu,secondValu){
  if (sum < 0) return null;
  switch(true){
    case firstValu == 'rub' && secondValu == 'usd':
      return sum / 83;
    case firstValu == 'usd' && secondValu == 'rub':
      return sum * 83;
    case firstValu == 'rub' && secondValu == 'by':
      return sum / 29;
    case firstValu == 'by' && secondValu == 'rub':
      return sum * 29;
    case firstValu == 'by' && secondValu == 'usd':
      return sum / 3;
    case firstValu == 'usd' && secondValu == 'by':
    return sum * 3; 
    default:
      return null;
  }
}
