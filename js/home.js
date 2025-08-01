var welcomeUserName = document.getElementById('welcomeUserName');
var logOutBtn = document.getElementById('logOutBtn');

if (localStorage.getItem('userName') != null) {
  welcomeUserName.innerHTML = `Welcome ${localStorage.getItem('userName')}`
}

function logOut() {
  window.location.href = 'index.html';
  localStorage.removeItem('userName');
}
logOutBtn.addEventListener('click', logOut)