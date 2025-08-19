function min(a,b,c,d,e)
{
   if (a<b&&a<c&&a<d&&a<e)
    {
      console.log("A is min number:"+a)
   }
   else if (b<a&&b<c&&b<d&&b<e) 
   {
    console.log("B is min Number:"+b)
   }
   else if (c<a&&c<b&&c<d&&c<e) 
   {
    console.log("C is min Number:"+c)
   }
   else if (d<a&&d<b&&d<c&&d<e) 
   {
    console.log("D is min Number:"+d)
   }
   else if (e<a&&e<b&&e<c&&e<d) 
   {
    console.log("E is min Number:"+e)
   }
   else
   {
    console.log("Not found")
   }
}

min(10,20,30,40,50);