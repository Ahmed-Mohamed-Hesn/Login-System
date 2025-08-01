var signinEmail = document.getElementById('signinEmail');
var signinPassword = document.getElementById('signinPassword');
var signInBtn = document.getElementById('signInBtn');
var alertMessage = document.getElementById('alertMessage');
var userContent = [];

if (localStorage.getItem('Users') != null) {
  userContent = JSON.parse(localStorage.getItem('Users'));
}

function signIn() {
  if (checkInputsEmpty() == true) {
    getAlertMessage('All inputs is required', 'red')
  }
  else {

    if (checkEmailPassword() == true) {
      window.location.href = 'home.html';
    }

    else {
      getAlertMessage('incorrect email or password', 'red');
    }
  }
}


function checkEmailPassword() {
  for (var i = 0; i < userContent.length; i++) {
    if (userContent[i].email == signinEmail.value && userContent[i].password == signinPassword.value) {
      localStorage.setItem('userName', userContent[i].userName)
      return true;
    }
  }
}


function getAlertMessage(text, color) {
  alertMessage.classList.replace('d-none', 'd-block');
  alertMessage.innerHTML = text;
  alertMessage.style.color = color;
}


function checkInputsEmpty() {
  if (signinEmail.value == '' || signinPassword.value == '') {
    return true;
  }
  else {
    return false;
  }

}

signInBtn.addEventListener('click', signIn);