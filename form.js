const http = require('http');
const fs = require('fs');
const queryString = require('querystring')
 
http.createServer((req,res)=>{
    fs.readFile('html/web.html','utf-8',(err,data)=>{
        if(err){
            res.writeHead(500,{"content-type":"text/plain"});
            res.write("internal server error");
            res.end();
            return;
        }

        res.writeHead(200,{"content-type":"text/html"});
        if(req.url == '/'){
            res.write(data);
        }else{
            let dataBody = [];
            let name = '';
            let pass = '';
            req.on('data',(chunk)=>{
                dataBody.push(chunk);
            })

            req.on('end',()=>{
                let rawData = Buffer.concat(dataBody).toString();
                let properData = queryString.parse(rawData);
                console.log(properData);
                name = properData['enter your name'];
                pass = properData['enter your password']
                  res.write(`your name is ${name} and password is ${pass}`);
                res.end();
            })
           
        }
    })
}).listen(5300)