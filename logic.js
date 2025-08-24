let random = Math.floor(Math.random() * 100 + 1);
const msg = document.querySelector('#message')
const atm = document.querySelector('#attempts')
const inp = document.querySelector('#guess')
const btn = document.querySelector('#subbtn')
let value = 0;

btn.addEventListener('click',(e)=>{
 e.preventDefault()
 const userInput = +document.querySelector("#guess").value
 console.log(userInput)

 if(random===userInput){
    msg.textContent = `Congrats You have guessed it right ${random}`;
    msg.style.color = "green";
    btn.disabled= true;
 } else if (random > userInput){
    msg.textContent = "Too Low";
    msg.style.color = 'red';
 } else {
      msg.textContent = "Too High";
      msg.style.color = "red";
 }

 atm.innerHTML = ++value;
 inp.innerHTML=""

})