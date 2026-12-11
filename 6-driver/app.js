const hasLicence = true;
const age = 19;
const isDrunk = false;
let canDrive = hasLicence && age >=18 && !isDrunk;
console.log(canDrive == true ? 'может' : 'Не может');