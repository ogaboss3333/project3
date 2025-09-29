let body = document.body
let button = document.getElementById ("theme-toggle")
let div = document.getElementById ("dive")
button.addEventListener ("click", ()=>{
    if (body.classList.contains("dark")){
        // change to light mode
        body.classList.remove("dark")
        div.classList.remove("dark")
        button.textContent = "🌙"
    } else {
        // change to dark mode
        body.classList.add("dark")
        div.classList.add("dark")
        button.textContent = "☀️"
    }
})
