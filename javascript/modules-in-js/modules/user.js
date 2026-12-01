/* ----------- USER MODULE ----------- */
var count = 0

function signup() {
  count++
  document.getElementById('user-count').innerText = count
  console.log('User signed up')
}

function login() {
  console.log('User logged in')
}

function logout() {
  console.log('User logged out')
}

document.getElementById('signup-btn').addEventListener('click', signup)
document.getElementById('login-btn').addEventListener('click', login)
document.getElementById('logout-btn').addEventListener('click', logout)

export default signup
