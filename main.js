let remainingTime = document.querySelector('#remainingTime')
let countdownInput = document.querySelector('#countdown-input')
let startBtn = document.querySelector('#startBtn')
let stopBtn = document.querySelector('#stopBtn')
let resetBtn = document.querySelector('#resetBtn')

let interval
let counter
let remaingSeconds = 0


startBtn.addEventListener('click', () => {

    clearInterval(interval)

    counter = countdownInput.value

    if (remaingSeconds !== 0) {
        counter = remaingSeconds
    }

    interval = setInterval(() => {

        if (counter <= 0) {

            clearInterval(interval)

            remainingTime.innerHTML = `Tempo scaduto`

        } else {

            remainingTime.innerHTML = counter

            counter--
        }

    }, 1000)
})


stopBtn.addEventListener('click', () => {

    clearInterval(interval)

    remaingSeconds = counter

})


resetBtn.addEventListener('click', () => {

    countdownInput.value = ``

    clearInterval(interval)

    remainingTime.innerHTML = ``

    remaingSeconds = 0

})