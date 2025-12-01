const nameipt = document.querySelector("#name")
const emailipt = document.querySelector("#email")
const passipt = document.querySelector("#password")
const compass = document.querySelector("#campass")
const checkbox = document.querySelector("#checkbox")
const btnsign1 = document.querySelector("#signup")
const btnsign2 = document.querySelector("#signup1")
const eye1 = document.querySelector("#eye1")
const eye2 = document.querySelector("#eye2")
const rName = document.querySelector("#resultN")
const rEmail = document.querySelector("#rEmail")
const rPass = document.querySelector("#rPass")
const rConfirm = document.querySelector("#rConfirm")

eye2.addEventListener("click", () => {

    if (compass.type === "text") {
        eye2.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                style="fill: rgba(0, 0, 0, 1);transform: ;msFilter:;">
                                <path
                                    d="M12 4.998c-1.836 0-3.356.389-4.617.971L3.707 2.293 2.293 3.707l3.315 3.316c-2.613 1.952-3.543 4.618-3.557 4.66l-.105.316.105.316C2.073 12.382 4.367 19 12 19c1.835 0 3.354-.389 4.615-.971l3.678 3.678 1.414-1.414-3.317-3.317c2.614-1.952 3.545-4.618 3.559-4.66l.105-.316-.105-.316c-.022-.068-2.316-6.686-9.949-6.686zM4.074 12c.103-.236.274-.586.521-.989l5.867 5.867C6.249 16.23 4.523 13.035 4.074 12zm9.247 4.907-7.48-7.481a8.138 8.138 0 0 1 1.188-.982l8.055 8.054a8.835 8.835 0 0 1-1.763.409zm3.648-1.352-1.541-1.541c.354-.596.572-1.28.572-2.015 0-.474-.099-.924-.255-1.349A.983.983 0 0 1 15 11a1 1 0 0 1-1-1c0-.439.288-.802.682-.936A3.97 3.97 0 0 0 12 7.999c-.735 0-1.419.218-2.015.572l-1.07-1.07A9.292 9.292 0 0 1 12 6.998c5.351 0 7.425 3.847 7.926 5a8.573 8.573 0 0 1-2.957 3.557z">
                                </path>
                            </svg>
            `
            compass.type = "password"
       
    } else {
         eye2.innerHTML = `
<img src="./Eye.svg" alt="">
       `
        compass.type = "text"
    }


})
eye1.addEventListener("click", () => {

    if (passipt.type === "text") {
        eye1.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                style="fill: rgba(0, 0, 0, 1);transform: ;msFilter:;">
                                <path
                                    d="M12 4.998c-1.836 0-3.356.389-4.617.971L3.707 2.293 2.293 3.707l3.315 3.316c-2.613 1.952-3.543 4.618-3.557 4.66l-.105.316.105.316C2.073 12.382 4.367 19 12 19c1.835 0 3.354-.389 4.615-.971l3.678 3.678 1.414-1.414-3.317-3.317c2.614-1.952 3.545-4.618 3.559-4.66l.105-.316-.105-.316c-.022-.068-2.316-6.686-9.949-6.686zM4.074 12c.103-.236.274-.586.521-.989l5.867 5.867C6.249 16.23 4.523 13.035 4.074 12zm9.247 4.907-7.48-7.481a8.138 8.138 0 0 1 1.188-.982l8.055 8.054a8.835 8.835 0 0 1-1.763.409zm3.648-1.352-1.541-1.541c.354-.596.572-1.28.572-2.015 0-.474-.099-.924-.255-1.349A.983.983 0 0 1 15 11a1 1 0 0 1-1-1c0-.439.288-.802.682-.936A3.97 3.97 0 0 0 12 7.999c-.735 0-1.419.218-2.015.572l-1.07-1.07A9.292 9.292 0 0 1 12 6.998c5.351 0 7.425 3.847 7.926 5a8.573 8.573 0 0 1-2.957 3.557z">
                                </path>
                            </svg>
            `
            passipt.type = "password"
       
    } else {
         eye1.innerHTML = `
<img src="./Eye.svg" alt="">
       `
        passipt.type = "text"
    }


})

btnsign1.addEventListener("click", () => {
    if (nameipt.value.length >= 3 && nameipt.value.length <= 15) {
        rName.textContent = "correct✔️"
        rName.style.color = "green"
    }
    else if (nameipt.value.length == "") {
        rName.textContent = "Ismingizni kiritishni unutdingiz"
        rName.style.color = "red"
    } else {
        rName.textContent = "iltimos 3ta harfdan koproq 15ta harfdan  kam bolgan ism yozing"
        rName.style.color = "red"
    }

    if (emailipt.value == "") {
        rEmail.textContent = "Emailingizni kiritishni unutdingiz"
        rEmail.style.color = "red"
    } else if (emailipt.value.length > 10 && emailipt.value.length <= 32) {
        rEmail.textContent = "correct✔️"
        rEmail.style.color = "green"
    } else {
        rEmail.textContent = "email hato"
        rEmail.style.color = "red"
    }

    if (passipt.value.length >= 5) {
        rPass.textContent = "correct✔️"
        rPass.style.color = "green"
    } else if (passipt.value.length < 5 && passipt.value == "") {
        rPass.textContent = "email parolingiz tog'ri kelmaydi"
        rPass.style.color = "red"
    } else {
        rPass.textContent = "qarol togri kelmaydi"
        rPass.style.color = "red"
    }

    if (compass.value.length >= 5) {
        rConfirm.textContent = "Parol qabul qilindi! Iltimos parolingizni eslab qoling"
        rConfirm.style.color = "green"
    } else if (compass.value.length == 0) {
        rConfirm.textContent = "parolni sozlashni unutdingiz"
        rConfirm.style.color = "red"
    } else {
        rConfirm.textContent = "parol togri kelmaydi"
        rConfirm.style.color = "red"

    }
})

btnsign2.addEventListener("click", () => {
    if (nameipt.value.length >= 3 && nameipt.value.length <= 15) {
        rName.textContent = "correct✔️"
        rName.style.color = "green"
    }
    else if (nameipt.value.length == "") {
        rName.textContent = "Ismingizni kiritishni unutdingiz"
        rName.style.color = "red"
    } else {
        rName.textContent = "iltimos 3ta harfdan koproq 15ta harfdan  kam bolgan ism yozing"
        rName.style.color = "red"
    }

    if (emailipt.value == "") {
        rEmail.textContent = "Emailingizni kiritishni unutdingiz"
        rEmail.style.color = "red"
    } else if (emailipt.value.length > 10 && emailipt.value.length <= 32) {
        rEmail.textContent = "correct✔️"
        rEmail.style.color = "green"
    } else {
        rEmail.textContent = "email hato"
        rEmail.style.color = "red"
    }

    if (passipt.value.length >= 5) {
        rPass.textContent = "correct✔️"
        rPass.style.color = "green"
    } else if (passipt.value.length < 5 && passipt.value == "") {
        rPass.textContent = "email parolingiz tog'ri kelmaydi"
        rPass.style.color = "red"
    } else {
        rPass.textContent = "qarol togri kelmaydi"
        rPass.style.color = "red"
    }

    if (compass.value.length >= 5) {
        rConfirm.textContent = "Parol qabul qilindi! Iltimos parolingizni eslab qoling"
        rConfirm.style.color = "green"
    } else if (compass.value.length == 0) {
        rConfirm.textContent = "parolni sozlashni unutdingiz"
        rConfirm.style.color = "red"
    } else {
        rConfirm.textContent = "parol togri kelmaydi"
        rConfirm.style.color = "red"

    }
})

//compass.value.length < 5 && compass.value.length > 0
