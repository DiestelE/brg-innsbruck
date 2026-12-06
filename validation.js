const form = document.getElementById('form')
const username_input = document.getElementById('username-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('passwort-input')
const repeat_password_input = document.getElementById('repeat-passwort-input')
const error_message = document.getElementById('error-message')

const EMAIL_REGEX = /^\S+@\S+\.\S+$/

form.addEventListener('submit', (e) => {
  e.preventDefault()
  clearErrors()

  let errors = []
  if(username_input){
    // Benutzername-Feld vorhanden -> Registrierung
    errors = getSignupFormErrors(username_input.value.trim(), email_input.value.trim(), password_input.value, repeat_password_input.value)
  }
  else{
    // kein Benutzername-Feld -> Login
    errors = getLoginFormErrors(email_input.value.trim(), password_input.value)
  }

  if(errors.length > 0){
    error_message.innerText = errors.join(". ")
    return
  }

  // alles korrekt -> weiter zur Startseite
  window.location.href = 'home.html'
})

function getSignupFormErrors(username, email, password, repeatPassword){
  let errors = []

  if(username === ''){
    errors.push('Benutzername ist erforderlich')
    markIncorrect(username_input)
  }
  if(email === ''){
    errors.push('E-Mail ist erforderlich')
    markIncorrect(email_input)
  }
  else if(!EMAIL_REGEX.test(email)){
    errors.push('E-Mail ist ungültig')
    markIncorrect(email_input)
  }
  if(password === ''){
    errors.push('Passwort ist erforderlich')
    markIncorrect(password_input)
  }
  else if(password.length < 8){
    errors.push('Passwort muss mindestens 8 Zeichen haben')
    markIncorrect(password_input)
  }
  if(password !== repeatPassword){
    errors.push('Passwörter stimmen nicht überein')
    markIncorrect(password_input)
    markIncorrect(repeat_password_input)
  }

  return errors
}

function getLoginFormErrors(email, password){
  let errors = []

  if(email === ''){
    errors.push('E-Mail ist erforderlich')
    markIncorrect(email_input)
  }
  else if(!EMAIL_REGEX.test(email)){
    errors.push('E-Mail ist ungültig')
    markIncorrect(email_input)
  }
  if(password === ''){
    errors.push('Passwort ist erforderlich')
    markIncorrect(password_input)
  }

  return errors
}

function markIncorrect(input){
  input.parentElement.classList.add('incorrect')
}

function clearErrors(){
  error_message.innerText = ''
  document.querySelectorAll('form div.incorrect').forEach(d => d.classList.remove('incorrect'))
}

const allInputs = [username_input, email_input, password_input, repeat_password_input].filter(input => input != null)

allInputs.forEach(input => {
  input.addEventListener('input', () => {
    if(input.parentElement.classList.contains('incorrect')){
      input.parentElement.classList.remove('incorrect')
      if(!document.querySelector('form div.incorrect')){
        error_message.innerText = ''
      }
    }
  })
})
