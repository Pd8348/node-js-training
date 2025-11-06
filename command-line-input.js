const http =require('http');

const arg = process.argv;
const port = arg[2];
console.log(arg);

http.createServer((req,res)=>{
    res.write("my name is Dhruv");
    res.end();
}).listen(port)