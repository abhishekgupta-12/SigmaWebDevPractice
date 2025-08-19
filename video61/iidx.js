let random=Math.random();
console.log(random);

let a=prompt("Enter the first Number:");
let c=prompt("Enter the oprator:");
let b=prompt("Enter the  second number:");

let obj=
{
    "+":"-",
    "*":"+",
    "-":"*",
    "/":"**"
}


if(random>0.1)
{
    alert(`opration perform by fulty calculator${eval(`${a}${c}${b}`)}`);
}
else{
    c=obj[c];
    alert(`Opration perform by calulator${eval(`${a}${c}${b}`)}`);
}