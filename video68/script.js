console.log("code with abhishek")

/*let boxces=document.getElementsByClassName("box");
console.log(boxces);

boxces[2].style.backgroundColor="red";*/

//document.getElementById("redbox").style.backgroundColor="red"

//document.querySelector(".box").style.backgroundColor="green";

document.querySelectorAll(".box").forEach((e)=>{
    e.style.backgroundColor="green";
})