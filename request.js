const http = require('http');

http.createServer((req,res)=>{
    // console.log(req);

    if(req.url == '/'){
        res.write('Hello');
    }else if(req.url == '/login'){
        res.write('login');
    }else{
        res.write('other page');
    }
    res.end();
}).listen(2704)