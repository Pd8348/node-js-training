const http = require('http');

const userData = [
    {
        name:'Dhruv Patel',
        age:21,
        email:'dhruv8348@gmail.com'
    },
    {
        name:'Aman',
        age:23,
        email:'aman8348@gmail.com'
    },
    {
        name:'hero harsh',
        age:22,
        email:'harsh8348@gmail.com'
    },
]

http.createServer((req,res)=>{
    res.setHeader("Content-Type","application/json");
    
    res.write(JSON.stringify(userData));
    res.end(); 
}).listen(2704)