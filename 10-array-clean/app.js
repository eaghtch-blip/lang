const arr = [2,2,7,5,4,8,4,2];
function isBig(num){
  return num > 5;
}
function deleteFromArray(array,fn){
  let result = [];
  for(let element of array){
    if(fn(element)){
      true;
    }
    else{
      false;
      result.push(element);
    }
  }
  return result;
}
console.log(deleteFromArray(arr, isBig))
