let random = 100
const msg = document.querySelector('#message')
const atm = document.querySelector('attempts')

const btn = document.querySelector('#subbtn')

btn.addEventListener('click',()=>{
 let value
 const userInput = +document.querySelector("#guess").value;
 console.log(userInput);

 if(random===userInput){
    atm.innerHTML=++value
    msg.textContent = "Congrats You have guessed it right"
    msg.style.color = "green"
    btn.disabled= true
    
 }



})