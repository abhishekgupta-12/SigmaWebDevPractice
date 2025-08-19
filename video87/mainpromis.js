import fs from "fs/promises"

let a=await fs.readFile("abhi.txt");

let b= await fs.writeFile("abhi.txt","Helloo \n\n\n  simmu what are you doing");
console.log(b);

console.log(a.toString());