let a = document.getElementById("heading");
//a.innerHTML= "heading changed";

a.classList.add('red');



//setTimeout(function(){
 //a.innerHTML = "2 seconds have passed.";   
//},2000)

a.addEventListener("click",function(){
a.innerHTML = "event : click";
});

let themebtn = document.getElementById("themebtn");
themebtn.onclick = function (){
    document.body.classList.toggle("dark-mode");
};