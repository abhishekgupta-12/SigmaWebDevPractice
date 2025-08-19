let random=Math.random()

let a=prompt("Enter the first Number:")
let c=prompt("Enter the Operation Number:")
let b=prompt("Enter the Second Number:")


let obj=
{
    "+":"-",
    "*":"+",
    "-":"*",
    "/":"**"
}

if (random>0.1) {
    alert(`The result is${eval(`${a}${c}${b}`)}`)
}
else 
{
    c=obj[c]
    alert(`The result is${eval(`${a}${c}${b}`)}`)
}