const arr = [1, 40, -5, 10, 0];
function sortArray(array){
  let sortedArr;
  for(let i = 0; i < array.length; i++){
    for(let j = i + 1; j < array.length; j++){
      if(array[j] < array[i]){
        sortedArr = array[i];
        array[i] = array[j];
        array[j] = sortedArr;
      }
    }
  }
  return array;
}
console.log(sortArray(arr));