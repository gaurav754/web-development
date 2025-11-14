// server.js
const http = require('http');
const fs = require('fs');
const url = require('url');
const server = ((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write('<h1>Hello from Node core HTTP server</h1>');
    res.end();
  }else if(req.url === "/rfile"){
    fs.readFile("index.js","utf8",(error,data) => {
      if(error){
        console.log(error);
      }else{
        res.write(data);
        res.end();
      }
    });
  }
  else if(req.url === "/wfile"){
    const fileData = "console.log('Hello from Node core HTTP server')";
    fs.writeFile("index1.js",fileData,(error) => {
      if(error){
        console.log(error);
      }else{
        res.write("File written successfully");
        res.end();
      }
    });
  }
});

http.createServer(server).listen(3000, (error) => {
  if (error) {
    console.error(error);
  } else {
    console.log('Server is running on port http://localhost:3000/');
  }
});
