const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});



rl.question('What is your name? ', (name) => {


rl.question('What is your age? ', (age) => {

rl.question('what is your city ?', (city) => {
  console.log('user profile summary ');
   console.log('name : ' + name);
   console.log('age : ' + age);
   console.log('city : ' + city);
  rl.close();
});

});
});