
const USERNAME_REGEX = /^(?=.*[a-z])(?=.*[0-9]).{6,15}$/;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PHONE_REGEX = /^[0-9]{6,10}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,20}$/;


const countrySelect = document.querySelector("#country");
const usernameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const passwordInput = document.querySelector("#password");
const form = document.querySelector("#form-title");
const submitBtn = document.querySelector("#submit-btn");


let usernameValidation = false;
let emailValidation = false;
let phoneValidation = false;
let passwordValidation = false;
let countryValidation = false;


const validation = (e, validation, element) => {
    //se obtiene el elemento que contiene el mensaje de error
    const informationElement = document.querySelector(`#${element.id}-error`);
 
    if (validation) {
        element.classList.add("correct");
        element.classList.remove("incorrect");
        informationElement.classList.remove("show-information");
    
    } else {
        element.classList.add("incorrect");
        element.classList.remove("correct");
        informationElement.classList.add("show-information");
    }
};


const checkForm = () => {
    
    if (usernameValidation && emailValidation && phoneValidation && passwordValidation && countryValidation) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
};


[...countrySelect.options].forEach(option => {
    option.innerHTML = option.innerHTML.split('(')[0];
});


usernameInput.addEventListener("input", e => {
    usernameValidation = USERNAME_REGEX.test(e.target.value);
    validation(e, usernameValidation, usernameInput);
    checkForm();
});

emailInput.addEventListener("input", e => {
    emailValidation = EMAIL_REGEX.test(e.target.value);
    validation(e, emailValidation, emailInput);
    checkForm();
});

countrySelect.addEventListener("change", e => {
    if (e.target.value) {
        countryValidation = true;
        countrySelect.classList.add("correct");
        countrySelect.classList.remove("incorrect");
    } else {
        countryValidation = false;
        countrySelect.classList.remove("correct");
    }
    checkForm();
});

phoneInput.addEventListener("input", e => {
    phoneValidation = PHONE_REGEX.test(e.target.value.replace(/\D/g, ""));
    validation(e, phoneValidation, phoneInput);
    checkForm();
});

passwordInput.addEventListener("input", e => {
    passwordValidation = PASSWORD_REGEX.test(e.target.value);
    validation(e, passwordValidation, passwordInput);
    checkForm();
});


form.addEventListener("submit", e => {
    e.preventDefault();
    //se crea un objeto con los datos del usuario
    const user = {
        username: usernameInput.value,
        email: emailInput.value,
        country: countrySelect.value,
        phone: phoneInput.value,
        password: passwordInput.value
    };

    console.log(user);
    alert ("Usuario registrado exitosamente");
});