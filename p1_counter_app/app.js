const counter = document.getElementById("counter")
const increment = document.getElementById("increase")
const decrement = document.getElementById("decrease")
const reset = document.getElementById("reset")
const stepValueButton = document.querySelector(".step-btn")
const stepGroup = document.querySelector('.step-group')
const enterStepButton = document.getElementById('enterStepButton')
const inputFromStepButton = document.getElementById('inputStepValue')

let counterValue = 0
let x = 1 // step count (counter value increase/decrease by x)

const changeColor = () => {
    counter.style.color = 'tomato'
}

const colorReset = () => {
    counter.style.color = 'black'
}

const increaseCounterValue = () => {
    counterValue = counterValue + x
    counter.textContent = counterValue
    changeColor()

    // hide input, enter when user click on increment 
    stepGroup.classList.add('hide')
    stepValueButton.classList.remove('hide')
}

const decreaseCounterValue = () => {
    if (counterValue > 0) {
        counterValue = counterValue - x
        counter.textContent = counterValue
        changeColor()
    }
    if (counterValue < 0) {
        counterValue = 0
        counter.textContent = 0
    }
    if (!counterValue) colorReset()

    // hides input, enter when user decrement
    stepGroup.classList.add('hide')
    stepValueButton.classList.remove('hide')
}
const resetCounterValue = () => {
    counterValue = 0 // reset to 0 
    x = 1 // initial step size is 1
    counter.textContent = counterValue
    colorReset()
}

// Event to increase, decrease and reset counter value on click 
increment.addEventListener('click', () => {
    increaseCounterValue()
})

decrement.addEventListener('click', () => {
    decreaseCounterValue()
})

reset.addEventListener('click', () => {
    resetCounterValue()
})

stepValueButton.addEventListener('click', () => {
    stepGroup.classList.remove('hide')
    stepValueButton.classList.add('hide')
})

enterStepButton.addEventListener('click', () => {
    stepValueButton.classList.remove('hide')
    stepGroup.classList.add('hide')

    // get input box value 
    let newStepCount = Number(inputFromStepButton.value)

    // prevent counter to initialize null value and stop increment 

    if (newStepCount != '' && newStepCount > 0) {
        x = newStepCount
    }
    else if (newStepCount == '') {
        x = 1
    }
    else if (newStepCount <= 0) {
        alert('invalid step value')
        x = 1
    }
    inputFromStepButton.value = null
})




