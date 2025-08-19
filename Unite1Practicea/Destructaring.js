//object destructaring 
const person=
{
    Nmae:"Abhishek",
    age:21,
    city:"Siwan",
    state:"bihar"
}
let nmae=person.Nmae;
let Age=person.age;
let city=person.city;
let state=person.state;
console.log(person)
console.log(Age)
console.log(city)
console.log(state)

//Array Destructaring
/*
const a1=['Abhishek','rohan','Tarkeshawr']

const[x,y,z]=a1
 console.log(x)
 console.log(y)
*/
 //defult value assigned in array sestuctaring

 const array1=[100]
  const[p=10,q=50,r=20]=array1;
  console.log(p)//here print 100 becaues value of p is already declare in array1
  console.log(q)
  console.log(r)

