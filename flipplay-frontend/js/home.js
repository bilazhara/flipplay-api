document.getElementById('nav').innerHTML = localStorage.getItem('token')
  ? '<button onclick="logout()">Keluar 👋</button>'
  : '<a href="login.html">Masuk</a>';

function addText(parent, tag, text) {
  const el = document.createElement(tag);
  el.textContent = text;
  parent.append(el);
}

function createCard(item) {
  const card = document.createElement('article');
  card.className = 'item';

  const cover = document.createElement(item.thumbnail_url ? 'img' : 'div');
  cover.className = 'cover';
  if (item.thumbnail_url) {
    cover.src = item.thumbnail_url;
    cover.alt = item.title;
  } else {
    cover.textContent = item.type === 'anime' ? '🎬' : '📚';
  }
  card.append(cover);

  addText(card, 'h2', item.title);
  addText(card, 'p', `${item.type}, ${item.year}`);
  addText(card, 'p', `🎀 ${item.genres.join(', ')}`);
  addText(card, 'p', `⭐ ${item.score}`);
  return card;
}

async function loadMedia() {
  const status = document.getElementById('status');
  const list = document.getElementById('list');
  status.textContent = 'Memuat koleksi... 🐾';

  try {
    let page = 1;
    let lastPage = 1;
    do {
      const result = await apiFetch(`/media?page=${page}`);
      result.data.forEach((item) => list.append(createCard(item)));
      lastPage = result.meta.last_page;
      page++;
    } while (page <= lastPage);
    status.textContent = list.children.length ? '' : 'Belum ada konten 🌱';
  } catch (error) {
    status.textContent = `Gagal memuat: ${error.message}`;
  }
}

loadMedia();

if (localStorage.getItem('token') && localStorage.getItem('userRole') === 'creator') {
  document.getElementById('nav').insertAdjacentHTML('afterbegin', '<a href="studio.html">Studio 🎨</a> ');
}