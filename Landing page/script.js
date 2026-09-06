const loginBtn = document.getElementById("login-btn");
const signupBtn = document.getElementById("menu-button-sign")
const button = document.getElementById("icon-element")
const menu = document.querySelector(".menu")
const menuLoginBtn = document.getElementById("menu-button-log")

const openWithDelay = (name) => {
     setTimeout(() => {
        window.open(name, "_blank")
    }, 800)
}

button.addEventListener("click", () => { // toggle .hide class
    menu.classList.toggle("hide")
})

signupBtn.addEventListener("click", () => {
   openWithDelay("signup.html")
})
menuLoginBtn.addEventListener("click", () => {
    openWithDelay("login.html")
})
loginBtn.addEventListener("click", () => {
    openWithDelay("login.html")
});



