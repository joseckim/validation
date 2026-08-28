
const USERNAME_REGEX = /^(?=.*[a-z])(?=.*[0-9]).{6,15}$/;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const PHONE_FORMAT_REGEX = /^(?:\([0-9]+\)|[0-9]+)(?:[\s-]+[0-9]+)*$/;
const PHONE_DIGITS_REGEX = /^[0-9]{6,10}$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).{8,20}$/;


const countrySelect = document.querySelector("#country");
const usernameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const showPasswordsInput = document.querySelector("#show-passwords");
const form = document.querySelector("#form-title");
const submitBtn = document.querySelector("#submit-btn");
const formMessage = document.querySelector("#form-message");


let usernameValidation = false;
let emailValidation = false;
let phoneValidation = false;
let passwordValidation = false;
let confirmPasswordValidation = false;
let countryValidation = false;


const validation = (validationResult, element, message) => {
    
    const informationElement = document.querySelector(`#${element.id}-error`);
 
    if (validationResult) {
        element.classList.add("correct");
        element.classList.remove("incorrect");
        element.setAttribute("aria-invalid", "false");
        informationElement.classList.remove("show-information");
        informationElement.textContent = "Correcto";
    
    } else {
        element.classList.add("incorrect");
        element.classList.remove("correct");
        element.setAttribute("aria-invalid", "true");
        informationElement.classList.add("show-information");
        informationElement.textContent = message;
    }
};


const checkForm = () => {
    
    if (usernameValidation && emailValidation && phoneValidation && passwordValidation && confirmPasswordValidation && countryValidation) {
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
    validation(usernameValidation, usernameInput, "Usa 6-15 caracteres, una minuscula y un numero. Ejemplo: usuario1");
    checkForm();
});

emailInput.addEventListener("input", e => {
    emailValidation = EMAIL_REGEX.test(e.target.value);
    validation(emailValidation, emailInput, "Escribe un correo valido. Ejemplo: usuario@correo.com");
    checkForm();
});

countrySelect.addEventListener("change", e => {
    if (e.target.value) {
        countryValidation = true;
        countrySelect.classList.add("correct");
        countrySelect.classList.remove("incorrect");
        countrySelect.setAttribute("aria-invalid", "false");
        document.querySelector("#country-error").classList.remove("show-information");
        document.querySelector("#country-error").textContent = "";
    } else {
        countryValidation = false;
        countrySelect.classList.add("incorrect");
        countrySelect.classList.remove("correct");
        countrySelect.setAttribute("aria-invalid", "true");
        document.querySelector("#country-error").textContent = "Selecciona un pais. Ejemplo: España";
        document.querySelector("#country-error").classList.add("show-information");
    }
    checkForm();
});

phoneInput.addEventListener("input", e => {
    const phoneValue = e.target.value.trim();
    const phoneDigits = phoneValue.replace(/[\s()\-]/g, "");
    phoneValidation = PHONE_FORMAT_REGEX.test(phoneValue) && PHONE_DIGITS_REGEX.test(phoneDigits);
    validation(phoneValidation, phoneInput, "Usa entre 6 y 10 digitos. Ejemplo: 612 345 678");
    checkForm();
});

passwordInput.addEventListener("input", e => {
    passwordValidation = PASSWORD_REGEX.test(e.target.value);
    validation(passwordValidation, passwordInput, "Usa 8-20 caracteres, una mayuscula, una minuscula y un numero. Ejemplo: Clave123");
    confirmPasswordValidation = confirmPasswordInput.value === passwordInput.value && passwordValidation;
    validation(confirmPasswordValidation, confirmPasswordInput, "Las contrasenas deben coincidir. Ejemplo: escribe la misma contraseña");
    checkForm();
});

confirmPasswordInput.addEventListener("input", e => {
    confirmPasswordValidation = e.target.value === passwordInput.value && passwordValidation;
    validation(confirmPasswordValidation, confirmPasswordInput, "Las contrasenas deben coincidir. Ejemplo: escribe la misma contraseña");
    checkForm();
});

showPasswordsInput.addEventListener("change", e => {
    const inputType = e.target.checked ? "text" : "password";
    passwordInput.type = inputType;
    confirmPasswordInput.type = inputType;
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

    formMessage.textContent = "Usuario registrado correctamente";
    alert("Usuario registrado correctamente");
});