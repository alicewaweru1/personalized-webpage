// get the form
let form = document.getElementById("form");

let savedName = localStorage.getItem("name");
let savedAge = localStorage.getItem("age");

if(savedName && savedAge){

document.getElementById("greeting").textContent =
"Hello " + savedName + "! Welcome back.";

let months = savedAge * 12;

document.getElementById("months").textContent =
"You are " + months + " months old.";

if(savedAge >= 18){
document.getElementById("message").textContent =
"You are an adult.";
}else{
document.getElementById("message").textContent =
"You are under 18.";
}

}

form.addEventListener("submit", function(event){

event.preventDefault(); 

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;

localStorage.setItem("name", name);
localStorage.setItem("age", age);

document.getElementById("greeting").textContent =
"Hello " + name + "! Welcome.";

let months = age * 12;

document.getElementById("months").textContent =
"You are " + months + " months old.";


if(age >= 18){
document.getElementById("message").textContent =
"You are an adult.";
}else{
document.getElementById("message").textContent =
"You are under 18.";
}

let quotes = document.getElementById("quotes");

quotes.innerHTML = "";

for(let i = 0; i < 3; i++){

let li = document.createElement("li");

li.textContent = "Believe in yourself!";

quotes.appendChild(li);

}

});