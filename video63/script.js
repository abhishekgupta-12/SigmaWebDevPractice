/*let arr=[1,23,4,5,6,1,2,15,11];

console.log(arr);
console.log(arr.length);
arr.push(10);
console.log(arr)
console.log(arr.join(" Abhishek "));

delete arr[5]
console.log(arr)
console.log("shorted element is"+arr.sort())
let number=[1,2,3,4,5,6]
console.log(number)
number.splice(1,5)
console.log(number)
console.log(number.splice(1,2,222,333))*/

/*let number=[1,2,3,13,23,4,34,54];

for(let i=0;i<number.length;i++)
{
    const element=number[i];
    console.log(element);
}
number.forEach((value,index,arr)=>
{
console.log(value,index,arr)
});*/

/*let arr=[1,3,5,7,9]
let newAns=[];

for(let i=0;i<arr.length;i++)
{
    const element=arr[i];
    console.log(element)
    newAns.push(element**2);
}
console.log(newAns)*/
/*let arr=[1,3,5,7,9]

let newArr=arr.map((e,arr,index)=>
{
    return e**2;
})
console.log(newArr)

const greterThenSeven =(e)=>
{
    if(e>7)
    {
        return true
    }
    return false
}
console.log(newArr.filter(greterThenSeven));*/

/*let a=[1,2,4,4,3,2,3,4,3];
for (let index = 0; index < a.length; index++) {
    const element = a[index];
    console.log(element);
}
for (const key in a) {
    if (Object.prototype.hasOwnProperty.call(a, key)) {
        const element = a[key];
        console.log(element);
    }
}*/

/*let a=[1,2,3,3,4,3,2,3]
let b=[];
for (let index = 0; index < a.length; index++) {
    const element = a[index];
    b.push(element**2);
}
console.log(b);*/
/*
let a=[1,2,3,3,4,3,2,3,9]

let b=a.map((e)=>{
    return e**2;
})
console.log(b)

const greaterThenSeven=((e)=>
{
    if(e>7)
    {
        return true;
    }
    return false;
})

console.log(b.filter(greaterThenSeven));*/