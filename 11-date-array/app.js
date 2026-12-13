const array = ['10-02-2022', 'тест', '11/12/2023', '00/13/2022', '41/12/2023'];

function parseDate(str) {
  let parts;
  if (str.includes('/')) parts = str.split('/');       
  else if (str.includes('-')) parts = str.split('-'); 
  else return null;                                   

  if (parts.length !== 3) return null;

  const nums = parts.map(Number);
  if (!nums.every(Number.isInteger)) return null;

  const isSlash = str.includes('/');
  const day = isSlash ? nums[1] : nums[0];   
  const month = isSlash ? nums[0] : nums[1];
  const year = nums[2];

  if (parts[2].length !== 4) return null;   
  if (day < 1 || day > 31) return null;      
  if (month < 1 || month > 12) return null;  

  return `${String(day).padStart(2, '0')}-${String(month).padStart(2, '0')}-${year}`;
}

const result = array.map(parseDate).filter(Boolean);
console.log(result);