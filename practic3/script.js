let form = document.querySelector('#booking-form');
let username = document.querySelector('#username');
let email = document.querySelector('#email');
let route = document.querySelector('#route');
let code = document.querySelector('#code');
let terms = document.querySelector('#terms');
let result = document.querySelector('#result');

const EXPECTED_CODE = "CB23";

function showError(input, errorId, message){
    input.classList.remove('valid');
    input.classList.add('invalid');
    document.querySelector(errorId).textContent = message;
    return false;
}
function showSuccess(input, errorId){
    input.classList.remove('invalid');
    input.classList.add('valid');
    document.querySelector(errorId).textContent = "";
    return true;
}
function validateUsername(){
    if (username.value.trim().length < 3){
        return showError(username, "#username-error", "Введіть ім'я: мінімум 3 символи без пробілів по краях");
    }
    return showSuccess(username, "#username-error");
}
function validateEmail(){
    let value = email.value.trim();
    let at = value.indexOf("@");
    let dot = value.indexOf(".", at + 2);
    if (at < 1 || dot === -1 || dot === value.length - 1 || value.includes(" ")){
        return showError(email, "#email-error", "Введіть пошту у форматі name@example.com");
    }
    return showSuccess(email, "#email-error");
}
function validateRoute(){
    if (route.value.trim().length < 3){
        return showError(route, "#route-error", "Вкажіть назву траси: мінімум 3 символи");
    }
    return showSuccess(route, "#route-error");
}
function validateCode(){
    if (code.value.trim().toUpperCase() !== EXPECTED_CODE){
        return showError(code, "#code-error", "Невірний код. Він має виглядати так: " + EXPECTED_CODE);
    }
    return showSuccess(code, "#code-error");
}
function validateTerms(){
    if (!terms.checked){
        return showError(terms, "#terms-error", "Погодьтеся з правилами безпеки");
    }
    return showSuccess(terms, "#terms-error");
}


form.addEventListener('submit', function(event){
    event.preventDefault();
    result.textContent = "";

    let nameOk = validateUsername();
    let emailOk = validateEmail();
    let routeOk = validateRoute();
    let codeOk = validateCode();
    let termsOk = validateTerms();

    if (nameOk && emailOk && routeOk && codeOk && termsOk){
        result.textContent = "Заявку прийнято, " + username.value.trim() +
            "! Чекаємо на вас на трасі " + route.value.trim() + ".";
    } else {
        form.querySelector('.invalid').focus();
    }
});

username.addEventListener('input', function(){
    result.textContent = "";
    validateUsername();
});
email.addEventListener('input', function(){
    result.textContent = "";
    validateEmail();
});
route.addEventListener('input', function(){
    result.textContent = "";
    validateRoute();
});
code.addEventListener('input', function(){
    result.textContent = "";
    validateCode();
});
terms.addEventListener('change', function(){
    result.textContent = "";
    validateTerms();
});