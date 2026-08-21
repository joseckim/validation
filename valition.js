// debe incluir al menos una letra y un número, y tener al menos 8 caracteres de longitud
// const password_regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

const password_regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;



// Username: 3 a 20 caracteres; letras, números y guion bajo.
const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
const username = "joseckim";

// Email: formato básico nombre@dominio.extensión
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const email = "jose@email.com";

// Teléfono: entre 7 y 15 dígitos; permite espacios, guiones, paréntesis y +.
const phoneRegex = /^\+?[0-9\s()\-]{7,15}$/;
const phone = "+34 612 345 678";

console.log(password_regex.test("Password123")); // true
console.log(password_regex.test("password")); // false

console.log(usernameRegex.test(username)); // true
console.log(usernameRegex.test("jo")); // false

console.log(emailRegex.test(email));       // true
console.log(emailRegex.test("jose@.com")); // false

console.log(phoneRegex.test(phone));       // true
console.log(phoneRegex.test("12345"));     // false

//seleccionar 

