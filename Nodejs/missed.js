const fs=require('fs');
//const { resolve } = require('path');
let output='dhbfkhaw'

fs.readFile(`${__dirname}/breeds.txt`,(err,data)=>{
    if(data){
        output=data.toString();
        console.log(data.toString());
    }
    if(err){
        console.log("summa");

    }
        console.log(data.toString());
        console.log(err);
    
    });
    
const data =`Pussy Cat`
fs.writeFile(`${__dirname}/output.txt`,data,err=>{console.log("Done")});