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
  card.tabIndex = 0;
  card.onclick = () => showDetail(item);
  card.onkeydown = (event) => { if (event.key === 'Enter') showDetail(item); };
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

const fortunes = [
  'Cocok ditonton sambil ngemil 🍓',
  'Siapkan tisu, siapa tahu baper 🥺',
  'Awas, bisa begadang! 🌙',
  'Hari ini jodohmu judul ini 💘',
  'Satu episode lagi... katanya 🤭',
];

function summary(item) {
  const kind = item.type === 'anime' ? 'Anime' : 'Manga';
  const verdict = item.score >= 9 ? 'wajib masuk daftarmu!'
    : item.score >= 7.5 ? 'layak banget dicoba.'
    : 'boleh diintip dulu.';
  return `${kind} bergenre ${item.genres.join(', ')} yang rilis tahun ${item.year}. Skornya ${item.score}, ${verdict}`;
}

const popup = document.createElement('dialog');
popup.className = 'popup';
popup.onclick = (event) => { if (event.target === popup) popup.close(); };
document.body.append(popup);

function showDetail(item) {
  const box = document.createElement('div');
  if (item.thumbnail_url) {
    const img = document.createElement('img');
    img.src = item.thumbnail_url;
    img.alt = item.title;
    box.append(img);
  }
  addText(box, 'h2', item.title);
  addText(box, 'p', summary(item));
  addText(box, 'p', fortunes[Math.floor(Math.random() * fortunes.length)]);
  box.lastChild.className = 'fortune';

  const close = document.createElement('button');
  close.textContent = 'Tutup 💌';
  close.onclick = () => popup.close();
  box.append(close);

  for (let i = 0; i < 14; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = `${Math.random() * 90}%`;
    heart.style.animationDelay = `${Math.random()}s`;
    box.append(heart);
  }

  popup.replaceChildren(box);
  popup.showModal();
}