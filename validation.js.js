const form = document.getElementById('form');
const username_input = document.getElementById('username-input');
const email_input = document.getElementById('email-input');
const passwort_input = document.getElementById('passwort-input');
const repeat_passwort_input = document.getElementById('repeat-passwort-input');

form.addEventListener('submit', (e) => {
    e.preventDefault();
   
    let errors = [];

    if (username_input){
        errors = getSignupFormErrors(username_input.value, email_input.value, passwort_input.value, repeat_passwort_input.value)
    }
    else {
        errors = getLoginFormErrors(email_input.value, passwort_input.value)    
    }
    if(errors.length > 0){
        event.preventDefault();
})

function getSignupFormErrors(username, email, passwort, repeat_passwort){
    let errors = [];

    if(username === "" || username == null){
        errors.push("Username is required");
        username_input.parentElement.classList.add('incorrect');
    }
     if(email === "" || email == null){
        errors.push("Email is required");
        email_input.parentElement.classList.add('incorrect');
    }
     if(passwort === "" || passwort == null){
        errors.push("Password is required");
        passwort_input.parentElement.classList.add('incorrect');
    }
     if(repeat_passwort === "" || repeat_passwort == null){
        errors.push("Please repeat your password");
        repeat_passwort_input.parentElement.classList.add('incorrect');
    }
    if(passwort !== repeat_passwort){
        errors.push("Passwords do not match");
    }
    return errors;
}