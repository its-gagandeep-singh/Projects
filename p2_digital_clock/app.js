const hours = document.getElementById('hours')
const minutes = document.getElementById('minutes')
const seconds = document.getElementById('seconds')
const click = document.querySelector('.changeColor')
const AMPM = document.querySelector('.ampm')
const navButtons = document.querySelectorAll('.nav-buttons');
const timerHours = document.getElementById('timer-hours')
const timerMinutes = document.getElementById('timer-minutes')
const timerSeconds = document.getElementById('timer-seconds')
const playButton = document.querySelector('.play')
const pauseButton = document.querySelector('.pause')
const stopButton = document.querySelector('.stop')
let timer, h, m, s, ampm
let isClicked = true
let formatValue = false
const format_btn1 = document.querySelector(".twelve-format")
const format_btn2 = document.querySelector(".twentyFour-format")

// clock time 
const updateTime = (formatValue) => {
    let today = new Date()
    // if hours < 12 return 0 else return (hr % 12)
    m = String(today.getMinutes()).padStart(2, '0')
    s = String(today.getSeconds()).padStart(2, '0')
    ampm = today.getHours() >= 12 ? 'PM' : 'AM'

    if (formatValue === true) { // convert into 24hr format
        hours.textContent = String(today.getHours())
    } else { // 12hr format
        if (today.getHours() > 12) {
            hours.textContent = String(today.getHours() - "12").padStart(2, '0')
        }
    }
    minutes.textContent = m
    seconds.textContent = s
    AMPM.textContent = ampm
}

updateTime(formatValue) // setInterval delay first then executes inner code
timer = setInterval(() => { // keep updating time after each second 
    updateTime(formatValue)
}, 1000)

format_btn1.addEventListener('click', () => {
    formatValue = false // change global variable value. 
    format_btn1.style.border = "2px solid black"
    format_btn2.style.border = "3px solid transparent"
})

format_btn2.addEventListener('click', () => {
    formatValue = true
    format_btn2.style.border = "2px solid black"
    format_btn1.style.border = "3px solid transparent"
})

const toWhite = () => { // black 
    document.body.style.backgroundColor = '#333'
    document.body.style.color = 'white'
    document.body.style.borderColor = 'white'
    document.querySelector('.clock').style.borderColor = 'white'
    document.querySelector('.clock-container').style.boxShadow = '0 2px 8px white'
    document.querySelector('.changeColor').style.backgroundColor = 'white'
    document.querySelector('.changeColor').style.color = 'black'
}

const toBlack = () => {
    document.body.style.backgroundColor = 'lightgrey'
    document.body.style.color = 'black'
    document.querySelector('.clock').style.borderColor = 'black'
    document.querySelector('.clock').style.boxShadow = '0 2px 8px #333'
    document.querySelector('.changeColor').style.backgroundColor = 'black'
    document.querySelector('.changeColor').style.color = 'white'
}

// change dark or light mode
click.addEventListener('click', () => {
    if (isClicked) {
        toWhite() // will convert into black 
        isClicked = false
    } else {
        toBlack()
        isClicked = true
    }
})

const display_timer = () => { // hide clock and add alarm classes 
    document.querySelector('.clock').classList.add('hide')
    document.querySelector('.alarm').classList.add('hide')
    document.querySelector('.timer').classList.remove('hide')
}


const display_clock = () => { // hide timer and alarm, remember its already visible 
    document.querySelector('.clock').classList.remove('hide')
    document.querySelector('.timer').classList.add('hide')
    document.querySelector('.alarm').classList.add('hide')
}

const display_alarm = () => {
    document.querySelector('.timer').classList.add('hide')
    document.querySelector('.alarm').classList.remove('hide')
    document.querySelector('.clock').classList.add('hide')
}

const changeColor = () => { // to change colors of all non-clicked button from bottom nav bar 
    navButtons.forEach(button => {
        if (button.style.backgroundColor === 'white') {
            button.style.backgroundColor = 'black'
            button.style.color = 'white'
        }
        button.classList.remove('clicked') // remove .clicked class(change colors) if present
    })
}

// NavBar - to change color of clicked button from bottom nav bar
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        changeColor()
        button.style.backgroundColor = 'white'
        button.style.color = 'black'
        // show timer when timer button is clicked 
        if (button.id === 'timer') {
            display_timer()
        } else if (button.id === 'clock') {
            display_clock()
        } else if (button.id === 'alarm') {
            display_alarm()
        }
    })
})

    ; (() => { // Timer Function
        // set default values 
        timerHours.textContent = '0'.padStart(2, '0')
        timerMinutes.textContent = '0'.padStart(2, '0')
        timerSeconds.textContent = '0'.padStart(2, '0')
        let updateTimer
        let s = 1
        let m = 0
        let h = 0

        // start timer 
        const start_timer = () => {
            timer_logic() // run time logic once, setInterval() take delay 1 sec then run code
            updateTimer = setInterval(() => { // update time after one second 
                timer_logic()
            }, 1000)
        }

        const timer_logic = () => {
            timerHours.textContent = String(h).padStart(2, '0')
            timerMinutes.textContent = String(m).padStart(2, '0')
            timerSeconds.textContent = String(s).padStart(2, '0')

            s++
            if (s >= 60) {
                s = 0
                m++ // increase minute after 60 seconds
            }
            if (m >= 60) {
                m = 0
                h++ // increase hour after each 60 minutes
            }

        }
        // stop timer 
        const stop_timer = () => {
            clearInterval(updateTimer)
        }
        // reset timer 
        const reset_timer = () => {
            timerHours.textContent = '0'.padStart(2, '0')
            timerMinutes.textContent = '0'.padStart(2, '0')
            timerSeconds.textContent = '0'.padStart(2, '0')
            s = 1, m = 0, h = 0
        }
        // play button       
        playButton.addEventListener('click', () => {
            playButton.classList.add('hide-timer-icon')
            pauseButton.classList.remove('hide-timer-icon')
            stopButton.classList.remove('hide-timer-icon')
            start_timer()
            pauseButton.style.borderBottom = 'none'
            pauseButton.style.padding = '0'
        })
        // pause button 
        pauseButton.addEventListener('click', () => {
            playButton.classList.remove('hide-timer-icon')
            stop_timer()
            pauseButton.style.borderBottom = '3px solid black'
            pauseButton.style.padding = '10px 0'
            pauseButton.style.borderRadius = '5px'
        })
        // stop button 
        stopButton.addEventListener('click', () => {
            pauseButton.classList.add('hide-timer-icon')
            stopButton.classList.add('hide-timer-icon')
            playButton.classList.remove('hide-timer-icon')
            stop_timer()
            reset_timer()
        })
    })();

