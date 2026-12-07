let form=document.querySelector('#register-form');
let username=document.querySelector('#username');
let password=document.querySelector('#password');
let email=document.querySelector('#email');
let confirmPassword=document.querySelector('#confirmPassword');
let terms= document.querySelector('#terms');
let results=document.querySelector('#results');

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