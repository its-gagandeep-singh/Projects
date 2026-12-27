const reset = document.querySelector('.reset')
const changeButton = document.querySelector('.toggle')
let isHoverMode = true

// function to craete new div element 
const create_element = (x, y, color='black') => {
    const newDiv = document.createElement('div')
    document.body.appendChild(newDiv)

    newDiv.classList.add('circle')
    newDiv.style.width = "100px"
    newDiv.style.height = "100px"
    newDiv.style.border = `3px solid ${color}`
    newDiv.style.borderRadius = "50%"
    newDiv.style.position = "absolute"

    // adjust to make cursor center of circle 
    x = x - 47 // horizontal - left to right 
    y = y - 47 // vertical - right to left 
    newDiv.style.top = `${y}px`
    newDiv.style.left = `${x}px`
}

const click_logic = (event) => {
    console.log(event.x, event.y)
    create_element(event.x, event.y)
}

const hover_logic = (event) => {
    create_element(event.x, event.y, 'tomato')
}

const toggle_logic = () => {
    if(isHoverMode === true) {
        document.body.removeEventListener('click', click_logic) 
        document.body.addEventListener('mouseover', hover_logic)
        isHoverMode = false
    } else {
        document.body.removeEventListener('mouseover', hover_logic) 
        document.body.addEventListener('click', click_logic)
        isHoverMode = true
    }
}
/* we have to remove one event, because when both are active and run together, 
on click (required event) mouse over running */

const reset_logic = () => {
    const allDivs = document.querySelectorAll('.circle')
    allDivs.forEach((div) => div.remove())
}

document.body.addEventListener('click', click_logic)
reset.addEventListener('click', reset_logic)
changeButton.addEventListener('click', toggle_logic)





/* 

LOGIC : 
    1. apply event listener on body. 
    2. when use click inside the body element on web page. 
    3. event fire and make a event object we can see in parameter.
    4. the event obect contain x-axis (horizontal) and y-axis (vertical) mouse pointer location. 
    5. when even fired run a function immediately. 
    6. the function make an new div element with border properties. 
    7. apply position , top (move element from top to bottom) and left (move left to right) when new div is created via dom create element properties.
    7. use x and y axis value inside the top and left property from event object (passed from calling function when event fired). 

    - Date :- 2 / December / 2026 
    - Interview level question 
    - Done without using AI 


*/