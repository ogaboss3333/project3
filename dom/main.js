// dom means document object model: this is how JavaScript interacts or work with HTML. 
// This can also be used to create HTML tags. Tags also known as element.

// how to grab element or tags with JavaScript eg.
let grab = document.getElementById("title")
console.log(grab)

let store = document.getElementsByClassName("topic")
console.log(store)

let news = document.querySelector(".topic")
console.log(news)

let neww = document.querySelector("#title")
console.log(neww)

// how to change element or tags content with JavaScript

console.log(grab)


console.log(news)

// how to add styles with Javascript
grab.style.color = "green" //color

news.style.fontSize = "70px"
news.style.color = "blue"

let button = document.querySelector("#butt")
console.log(button)

button.style.fontSize = "20px"
button.style.height = "70px"
button.style.width = "120px"
button.style.backgroundColor = "yellow"
button.style.color = "brown"
button.style.borderRadius = "40px"
button.style.border = "5px solid black"
button.style.marginLeft = "140px"

// adding event listeners with JavaScript: this listens to a action before running a code
button.addEventListener("click", ()=>{
    news.textContent = "CHELSEA"
})

let register = document.querySelector("#reg")
console.log(register)

register.style.fontSize = "20px"
register.style.height = "70px"
register.style.width = "120px"
register.style.backgroundColor = "yellow"
register.style.color = "brown"
register.style.borderRadius = "40px"
register.style.border = "5px solid black"
register.style.marginLeft = "140px"
register.style.marginTop = "30px"

register.addEventListener("click", ()=>{
    grab.textContent = "Life"
})

// creating and adding new element with JavaScript
let not = document.querySelector("#nothing")
console.log(not)

let crate = document.createElement("h5")
console.log(crate)

crate.textContent = "I am born to win"
not.appendChild(crate)

let varry = document.getElementById("status")
let varri = document.getElementById("switchbtn")

varri.addEventListener("click", ()=>{
    if(varry.textContent === "Light is off"){
        varry.textContent = "Light is on"
        varry.style.color = "blue"
        varri.textContent = "Turn off"
    } else {
        varry.textContent = "Light is off"
        varri.textContent = "Turn on"
    }
})

// to check the value of input
let value = em.value
    console.log(value)