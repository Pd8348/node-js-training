const http = require('http');

http.createServer((req,res)=>{
    res.write(`<h1>my name is dhruv  `+new Date()+`</h1>`)
    res.end('hello kem cho maja ma ne');
    process.exit();
}).listen(4848)