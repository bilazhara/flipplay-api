function handleForm(formId, onSubmit) {
  const form = document.getElementById(formId);
  if (!form) return;

  const button = form.querySelector('button');
  const message = document.getElementById('message');
  const label = button.textContent;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    button.disabled = true;
    button.textContent = 'Sebentar ya... 🐾';
    message.textContent = '';
    form.querySelectorAll('.error').forEach((el) => (el.textContent = ''));

    try {
      await onSubmit(Object.fromEntries(new FormData(form)));
    } catch (error) {
      if (error.errors) {
        Object.entries(error.errors).forEach(([field, messages]) => {
          const el = document.getElementById(`error-${field}`);
          if (el) el.textContent = messages[0];
        });
      } else {
        message.textContent = error.message;
      }
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

handleForm('register-form', async (input) => {
  await apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(input) });
  alert('Yay, akunmu jadi! Silakan login.');
  location.href = 'login.html';
});

handleForm('login-form', async (input) => {
  const result = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(input) });
  localStorage.setItem('token', result.token);
  localStorage.setItem('userRole', result.user.role);
  location.href = 'index.html';
});

async function logout() {
  const button = document.querySelector('[onclick="logout()"]');
  button.disabled = true;
  button.textContent = 'Keluar... 🐾';
  try {
    await apiFetch('/auth/logout', { method: 'POST' });
  } finally {
    clearSession();
    location.href = 'login.html';
  }
}