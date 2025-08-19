/*function sum(name,...args)
	{
		let sum=0;
		for(val in args)
		{
			sum=sum+args[val];
		}
		console.log(sum);
	}
	sum("virat",10,20,30);

function add(name,...args)
{
    let sum=0;
    for(val in args)
    {
        sum=sum+args[val];
    }
    console.log(sum)
}
add("Abhishek",10,20,50)*/

function Addition(a,b,...Numbers)
{
   console.log(a);
   console.log(b);
   console.log(Numbers);

}

Addition(1,2,3,10,20,30);