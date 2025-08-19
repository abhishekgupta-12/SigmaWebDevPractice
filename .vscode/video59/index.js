function RandomNumber() {
    let a=0;
     a=a+Math.random();
    console.log(a);
}
function Add(a,b) 
{
    let c=a+b+RandomNumber();
    return c
    console.log(c)
    
}

RandomNumber();
result=Add(10,20);