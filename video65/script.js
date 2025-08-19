/*let a=5

function factorial(number) {
    let arr=Array.from(Array(number+1).keys())
    console.log(arr.slice(1,))
    let c=arr.slice(1,).reduce((a,b)=>
    {
        return a*b
    })
    console.log(c)
}
factorial(a)


function factFactorial(n)
{
    let fact=1;
    for(let i=1;i<=n;i++)
    {
        fact=fact*i;
    }
    console.log(fact)
}
let b=5;
factFactorial(b)
*/

function fact(a) 
{
    let sum=1;
    for(let i=1;i<=a;i++)
    {
        sum=sum*i;
    }
    console.log(sum);
}
fact(5);