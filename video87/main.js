


const { error } = require("console");
const fs=require("fs");

console.log("starting..")
/*fs.writeFile("abhishek.txt","abhishek is good boy ",()=>{
    console.log("done");
    fs.readFile("abhi.txt",(error,data)=>{
        console.log((error),(data.toString()));
    })
})*/


fs.appendFile("abhi.txt","hello abhishek",(e,d)=>{
    console.log(d);
})
console.log("endaing");