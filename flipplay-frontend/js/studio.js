const form = document.getElementById('media-form');
const list = document.getElementById('list');
const statusText = document.getElementById('status');
const submitButton = form.querySelector('button');
const formTitle = document.querySelector('.card h2');

let editingId = null;

const cancel = document.createElement('button');
cancel.type = 'button';
cancel.textContent = 'Batal';
cancel.hidden = true;
cancel.onclick = () => stopEdit();
form.append(cancel);

function startEdit(item) {
  stopEdit();
  editingId = item.id;
  ['title', 'type', 'year', 'score'].forEach((name) => (form.elements[name].value = item[name]));
  const genres = item.genres.join(', ');
  const select = form.elements.genre_text;
  if (![...select.options].some((o) => o.value === genres)) select.add(new Option(genres));
  select.value = genres;
  submitButton.textContent = 'Simpan perubahan ✏️';
  formTitle.textContent = `Edit: ${item.title}`;
  cancel.hidden = false;
  form.scrollIntoView({ behavior: 'smooth' });
}

function stopEdit() {
  editingId = null;
  form.reset();
  form.querySelectorAll('.error').forEach((el) => (el.textContent = ''));
  submitButton.textContent = 'Simpan 🌷';
  formTitle.textContent = 'Tambah konten';
  cancel.hidden = true;
}

function showError(error) {
  const message = error.status === 403
    ? 'Kamu tidak punya akses untuk aksi ini.'
    : error.errors ? Object.values(error.errors)[0][0] : error.message;
  statusText.textContent = message;
  if (error.status === 403) alert(message);
}

async function runAction(button, action) {
  button.disabled = true;
  statusText.textContent = 'Sebentar ya... 🐾';
  try {
    await action();
    await loadMedia();
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
  }
}

function createCard(item) {
  const card = document.createElement('article');
  card.className = 'item';

  if (item.thumbnail_url) {
    const img = document.createElement('img');
    img.className = 'cover';
    img.src = item.thumbnail_url;
    img.alt = item.title;
    card.append(img);
  }

  const title = document.createElement('h2');
  title.textContent = item.title;

  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = 'image/*';
  picker.hidden = true;

  const edit = document.createElement('button');
  edit.textContent = 'Edit ✏️';
  edit.onclick = () => startEdit(item);

  const change = document.createElement('button');
  change.textContent = 'Ganti gambar 🖼️';
  change.onclick = () => picker.click();

  picker.onchange = () => runAction(change, () => {
    const data = new FormData();
    data.append('_method', 'PATCH');
    data.append('thumbnail', picker.files[0]);
    return apiFetch(`/creator/media/${item.id}`, { method: 'POST', body: data });
  });

  const remove = document.createElement('button');
  remove.textContent = 'Hapus 🗑️';
  remove.onclick = () => {
    if (!confirm(`Hapus "${item.title}"?`)) return;
    runAction(remove, async () => {
      await apiFetch(`/creator/media/${item.id}`, { method: 'DELETE' });
      if (editingId === item.id) stopEdit();
    });
  };

  card.append(title, picker, edit, change, remove);
  return card;
}

async function loadMedia() {
  statusText.textContent = 'Memuat koleksi... 🐾';
  try {
    const items = [];
    let page = 1;
    let lastPage = 1;
    do {
      const result = await apiFetch(`/creator/media?page=${page}`);
      items.push(...result.data);
      lastPage = result.meta.last_page;
      page++;
    } while (page <= lastPage);
    list.replaceChildren(...items.map(createCard));
    statusText.textContent = '';
  } catch (error) {
    showError(error);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(form);

  data.get('genre_text').split(',').map((g) => g.trim()).filter(Boolean)
    .forEach((g) => data.append('genres[]', g));
  data.delete('genre_text');
  if (!data.get('thumbnail').size) data.delete('thumbnail');

  submitButton.disabled = true;
  submitButton.textContent = 'Menyimpan... 🐾';
  form.querySelectorAll('.error').forEach((el) => (el.textContent = ''));

  try {
    let url = '/creator/media';
    if (editingId) {
      url = `/creator/media/${editingId}`;
      data.append('_method', 'PATCH');
    }
    await apiFetch(url, { method: 'POST', body: data });
    stopEdit();
    await loadMedia();
    statusText.textContent = 'Konten tersimpan ✨';
  } catch (error) {
    if (error.errors) {
      Object.entries(error.errors).forEach(([field, messages]) => {
        const el = document.getElementById(`error-${field}`);
        if (el) el.textContent = messages[0];
      });
    } else {
      showError(error);
    }
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = editingId ? 'Simpan perubahan ✏️' : 'Simpan 🌷';
  }
});

// route guard
if (localStorage.getItem('token') && localStorage.getItem('userRole') === 'creator') {
  loadMedia();
} else {
  location.replace('login.html');
}