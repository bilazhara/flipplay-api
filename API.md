# Dokumentasi Endpoint
Base URL: http://127.0.0.1:8000/api

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| POST | /auth/register | Tidak | - | Daftar akun |
| POST | /auth/login | Tidak | - | Login, mendapat token |
| GET | /auth/me | Bearer | semua | Profil pengguna |
| POST | /auth/logout | Bearer | semua | Logout |
| GET | /media | Tidak | - | Daftar konten |
| GET | /media/{id} | Tidak | - | Detail konten |
| GET | /users/{id}/collection | Bearer | pemilik akun | Lihat koleksi |
| POST | /users/{id}/collection | Bearer | pemilik akun | Tambah koleksi |
| DELETE | /users/{id}/collection/{mediaId} | Bearer | pemilik akun | Hapus dari koleksi |
| GET | /creator/media | Bearer | creator | Daftar konten |
| GET | /creator/media/{id} | Bearer | creator | Detail konten |
| POST | /creator/media | Bearer | creator | Tambah konten dan gambar |
| PATCH | /creator/media/{id} | Bearer | creator | Ubah konten |
| DELETE | /creator/media/{id} | Bearer | creator | Hapus konten |
| GET | /creator/users | Bearer | creator | Daftar user |
| POST | /creator/users | Bearer | creator | Tambah user |
| PATCH | /creator/users/{id} | Bearer | creator | Ubah user |