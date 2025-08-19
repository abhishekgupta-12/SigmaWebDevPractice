 
 function abhi()
 {
    let Array1=[1,2,3,4]
    let Array2=Array1;
     console.log(Array2)
     Array1.push(10)
     console.log(Array2)

 }

 function abhi1()
 {
    let obj1={name:"Abhishek",city:"Siwan",State:"Bihar"};
    let obj2={name:"Tarkeshawar",city:"Siwan",State:"Bihar"};
    let obj3={...obj1,...obj2}
    console.log(obj3)
    
 }

 abhi1()