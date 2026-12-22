async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = { Accept: 'application/json', ...options.headers };

  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && endpoint !== '/auth/login') {
      clearSession();
      alert('Sesi berakhir, silakan login kembali.');
      location.href = 'login.html';
    }
    const error = new Error(data?.message || 'Terjadi kesalahan');
    error.status = response.status;
    error.errors = data?.errors;
    throw error;
  }
  return data;
}

function clearSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('userRole');
}