const password = 'password';
function crypto(password){
  let splittedOne = password.split('w');
  let rev = splittedOne.reverse();
  let joinedOne = rev.join('w');
  let splittedOne2 = joinedOne.split('a');
  let rev2 = splittedOne2.reverse();
  let joinedOne2 = rev2.join('a');
  let splittedOne3 = joinedOne2.split('o');
  let rev3 = splittedOne3.reverse();
  let joinedOne3 = rev3.join('o');
  return joinedOne3;
}
  const newPass = crypto(password);
    function check(newPass, password){
     let step = newPass.split('o').reverse().join('o');
  step = step.split('a').reverse().join('a');
  step = step.split('w').reverse().join('w');
  return step === password;
  }

crypto(password);
check(newPass, password);
