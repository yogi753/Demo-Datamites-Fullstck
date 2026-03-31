//retrieve and print the normal text file using node fs 

const { rejects } = require('assert');
const { promises } = require('dns');
const fs = require('fs');
const { resolve } = require('path');
// fs.readFile(`${__dirname}/breeds.txt`,(err, data)=>{
//     console.log(data.toString());
//     console.log(err);
// });


//if u no need NULL at bottom of ur output use return staement or below type of code
//READ FILE concept from a textfile
// fs.readFile(`${__dirname}/breeds.txt`,(err, data)=>{
//     if(err){
//         console.log("ERROR enter your file name correctly!!");
//     }
//     if(data){
//         console.log(data.toString());
        //console.log(data);                  (optional line)
//     }
// });



//write file cocept "msg would be print to output.txt file automatically file will create no need of manually creation of output.txt"
//if u update input value means it doesnt append to the the output.txt file it will update the old value to new input value "eg:rapalayam -> rajapalay"
// const data = 'rajapalay'
// fs.writeFile(`${__dirname}/output.txt`,data,err=>{
//    console.log('Done well good job');
// });


//need to write once code here i have missed in class



//we had written one promise and read the file sing 
function readOperation(fileName)
{
    return new Promise((resolve, reject) => {
         fs.readFile(fileName,(err,data) => {
             if (data){
                resolve(data.toString());
             }
             if(err){
                reject("😥Error chek with your file name or directory name");
             }
         })
    })
}

function writeOperation(fileName, data){
    return new Promise((resolve,reject) =>{
    fs.writeFile(fileName,data,err=>{
        if (err || data.length<5){
            reject("Error");
         }
         if(data){
            resolve("Done👍");
         }
      })
    })
}


// let writeData = 'jfdkdleee'
// readOperation(`${__dirname}/breeds.txt`).then(data => {
//     writeData = data;
//     writeOperation(`${__dirname}/output.txt`,writeData)
//     console.log(data);
//     console.log("👍Done");
// }).catch(err=>{
//     console.log(err);
// });


//dont use this externally in along with the above code
// writeOperation(`${__dirname}/output.txt`,writeData).then(data => {
//     console.log(data);
// }).catch(err => {
//     console.log(err);
// })



//copying the breeds.txt file and paste it into output.txt file
async function main(){
    try{
        const breeds = await readOperation(`${__dirname}/breeds.txt`);
        await writeOperation(`${__dirname}/output.txt`, breeds);
    }catch(err){
        console.log(err);
    }
}

//console.log("hi rishi");
main();
//console.log("hello guys");