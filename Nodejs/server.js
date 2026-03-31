//server creation using node js http
const http = require("http");

const host = 'localhost';
const port = 3000;

const requestListner = function(req, res){
    res.writeHead(200);
    console.log(req);
    console.log(req.url);
    //res.end('HELLO');
    
//1. using IF ELSE statement
//     if(req.url == "/") {
//         res.end("<h1>Hello guys</h1>");
//     }
//     else if(req.url == "/index")
//     {
//         res.end("<h1>hi all im yokesh</h1>");
//     }
// }

    //2. using switch case
    switch(req.url){
        case '/phone': res.end("Nokia, \n samsung, \n moto \n");
                       break;
        case '/fridge': res.end("IFB, \n whirpool, \n onida \n");
                       break;
        default:res.end("Please give proper url");
        break;
    }   
}
    const server = http.createServer(requestListner);
    server.listen(port, host, () => {
        console.log(`Server is running at ${host}:${port}`);
    })
