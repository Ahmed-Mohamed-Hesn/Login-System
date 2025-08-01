var signupName = document.getElementById('signupName');
var signupEmail = document.getElementById('signupEmail');
var signupPassword = document.getElementById('signupPassword');
var signUpBtn = document.getElementById('signUpBtn');
var alertMessage = document.getElementById('alertMessage');
var userContent = [];

if (localStorage.getItem('Users') != null) {
  userContent = JSON.parse(localStorage.getItem('Users'));
}

function signUp() {
  var data = {
    userName: signupName.value,
    email: signupEmail.value,
    password: signupPassword.value
  }

  if (checkInputsEmpty() == true) {
    getAlertMessage('All inputs is required', 'red');
  }
  else {

    if (checkEmailExist() == true) {
      getAlertMessage('Email Already Exist', 'red');
    }
    else {
      userContent.push(data);
      localStorage.setItem('Users', JSON.stringify(userContent));
      clrFrorm();
      getAlertMessage('Success', 'green');
    }
  }
}

function getAlertMessage(text, color) {
  alertMessage.classList.replace('d-none', 'd-block');
  alertMessage.innerHTML = text;
  alertMessage.style.color = color;
}

function clrFrorm() {
  signupName.value = '';
  signupEmail.value = '';
  signupPassword.value = '';
}

function checkInputsEmpty() {
  if (signupName.value == '' || signupEmail.value == '' || signupPassword.value == '')
    return true;
  else
    return false;
}

function checkEmailExist() {
  for (let i = 0; i < userContent.length; i++) {
    if (userContent[i].email == signupEmail.value) {
      return true;
    }
  }
  return false;
}
signUpBtn.addEventListener('click', signUp);













