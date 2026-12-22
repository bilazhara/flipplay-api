# FlipPlay

Aplikasi katalog anime dan manga. Pengunjung bisa melihat katalog, dan creator bisa mengelola konten lewat Creator Studio.

## Teknologi
- Backend: Laravel (REST API), MySQL, JWT
- Frontend: HTML, CSS, JavaScript murni

## Fitur
| Pengguna | Yang bisa dilakukan |
|---|---|
| Belum login | Melihat katalog, register, login |
| user | Melihat katalog, logout |
| creator | Melihat katalog, tambah, edit, hapus konten, upload gambar, logout |

## Menjalankan backend
Siapkan PHP, Composer, dan MySQL, lalu buat database kosong bernama `flipplay`.

Jalankan di folder project:

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan jwt:secret
php artisan migrate --seed
php artisan storage:link
php artisan serve
```

Sesuaikan `DB_USERNAME` dan `DB_PASSWORD` di `.env` sebelum migrate.
Backend berjalan di `http://127.0.0.1:8000`.

## Menjalankan frontend
1. Biarkan `php artisan serve` tetap berjalan.
2. Buka folder `flipplay-frontend` di VS Code.
3. Klik kanan `index.html`, pilih **Open with Live Server**.
4. Buka `http://127.0.0.1:5500/index.html`.

Alamat API diatur di `flipplay-frontend/js/config.js`.
Alamat frontend yang diizinkan diatur di `config/cors.php` (port 5500).

## Akun demo
| Role | Email | Password |
|---|---|---|
| user | budi@example.com | password |
| creator | creator@flipplay.test | password123 |

Akun baru dari halaman register otomatis berperan sebagai `user`.

## Struktur folder
| Folder | Isi |
|---|---|
| app/ | Controller, model, middleware, validasi |
| routes/api.php | Daftar endpoint |
| database/ | Migration dan seeder |
| flipplay-frontend/ | Halaman HTML, CSS, JavaScript |
| postman/ | Postman Collection |

## Dokumentasi API
- Daftar endpoint: `API.md`
- Pengujian: impor file di folder `postman/` ke Postman

## Kendala umum
- **Gambar tidak tampil:** jalankan `php artisan storage:link` dan pastikan `APP_URL=http://127.0.0.1:8000`.
- **Upload gambar gagal:** gunakan gambar di bawah 2 MB (batas bawaan PHP).
- **Error CORS:** pastikan frontend dibuka di port 5500.