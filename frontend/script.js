// Example utility for auth check
function isLoggedIn() {
  return !!localStorage.getItem('token');
}

function logout() {
  localStorage.clear();
  window.location.href = 'login.html';
}
