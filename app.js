/*REPL (Read-Evaluate-Print Loop):is an interactive shell environment that comes 
bundled with every Node.js installation. It allows users to execute JavaScript 
 code directly in the terminal and see immediate results.*/


 //create the file in yore folder and write the content in that

var fs = require('fs');
const os = require('os');
// fs.writeFileSync('dhruv.txt','My Name is Dhruv');

// var  users = ['dhruv','devanshi','karan','aman','hero','krupa'];


// function add(name){
//     users.push(name);
// }

// add('kirtan')
// var newUser = users.map((e) => e).toString();

// console.log(newUser);
console.log(os.platform());
console.log(os.hostname());
console.log(os.cpus());

