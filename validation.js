const form = document.getElementById('form')
const username_input = document.getElementById('username-input')
const email_input = document.getElementById('email-input')
const password_input = document.getElementById('passwort-input')
const repeat_password_input = document.getElementById('repeat-passwort-input')
const error_message = document.getElementById('error-message')

form.addEventListener('submit', (e) => {
  let errors = []

  if(username_input){
    // Username-Feld vorhanden -> Signup
    errors = getSignupFormErrors(username_input.value, email_input.value, password_input.value, repeat_password_input.value)
  }
  else{
    // kein Username-Feld -> Login
    errors = getLoginFormErrors(email_input.value, password_input.value)
  }

  if(errors.length > 0){
    e.preventDefault()
    error_message.innerText = errors.join(". ")
  }
})

function getSignupFormErrors(username, email, password, repeatPassword){
  let errors = []

  if(username === '' || username == null){
    errors.push('Benutzername ist erforderlich')
    username_input.parentElement.classList.add('incorrect')
  }
  if(email === '' || email == null){
    errors.push('E-Mail ist erforderlich')
    email_input.parentElement.classList.add('incorrect')
  }
  if(password === '' || password == null){
    errors.push('Passwort ist erforderlich')
    password_input.parentElement.classList.add('incorrect')
  }
  else if(password.length < 8){
    errors.push('Passwort muss mindestens 8 Zeichen haben')
    password_input.parentElement.classList.add('incorrect')
  }
  if(password !== repeatPassword){
    errors.push('Passwörter stimmen nicht überein')
    password_input.parentElement.classList.add('incorrect')
    repeat_password_input.parentElement.classList.add('incorrect')
  }

  return errors
}

function getLoginFormErrors(email, password){
  let errors = []

  if(email === '' || email == null){
    errors.push('E-Mail ist erforderlich')
    email_input.parentElement.classList.add('incorrect')
  }
  if(password === '' || password == null){
    errors.push('Passwort ist erforderlich')
    password_input.parentElement.classList.add('incorrect')
  }

  return errors
}

const allInputs = [username_input, email_input, password_input, repeat_password_input].filter(input => input != null)

allInputs.forEach(input => {
  input.addEventListener('input', () => {
    if(input.parentElement.classList.contains('incorrect')){
      input.parentElement.classList.remove('incorrect')
      error_message.innerText = ''
    }
  })
})
