// You have to write a Node.js program to clear clutter inside of a directory and organize the contents of that directory into different folders

// for example, these files become:

// 1. name.jpg
// 2. name.png
// 3. this.pdf 
// 4. harry.zip
// 5. Rohan.zip
// 6. cat.jpg 
// 7. harry.pdf

// this: 
// jpg/name.jpg, jpg/cat.jpg 
// png/name.png 
// pdf/this.pdf pdf/harry.pdf
// zip/harry.zip zip/Rohan.zip

import fs from "fs/promises"
import fns from "fs"
//console.log(fs);
let file=  await fs.readdir("c:\\SigmaWebDevelopment\\Exercies\\Excercies15")
console.log(file);

let extesion=[]
for (const items of file) {
    let ext=items.split(".")[items.split(".").length-1]
    //console.log(ext)
    if(fns.existsSync(ext))
    {

    }
    else{
        fs.mkdir(ext)
    }
    console.log(items)
}