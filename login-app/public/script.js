async function handleLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMsg = document.getElementById('error-msg');

  errorMsg.classList.add('hidden');
  errorMsg.textContent = '';

  if (!username || !password) {
    errorMsg.textContent = 'Please fill in both fields.';
    errorMsg.classList.remove('hidden');
    return;
  }

  try {
    const response = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (data.success) {
      sessionStorage.setItem('welcomeMsg', data.message);
      window.location.href = '/dashboard';
    } else {
      errorMsg.textContent = data.message;
      errorMsg.classList.remove('hidden');
    }
  } catch (err) {
    errorMsg.textContent = 'Server error. Please try again.';
    errorMsg.classList.remove('hidden');
  }
}