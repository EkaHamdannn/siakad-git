# Changelog

Semua perubahan penting pada proyek SIAKAD dicatat di file ini.

## [v1.0.0] - 2026-12-11

### Fitur
- **Data Mahasiswa** (`index.html`, `js/mahasiswa.js`, `js/app.js`): tambah data mahasiswa, tampilkan daftar mahasiswa dalam tabel, dan hapus data mahasiswa dengan konfirmasi menggunakan penyimpanan `localStorage` (`siakad_mahasiswa`).
- **Pengisian KRS & Total SKS** (`krs.html`, `js/krs.js`): pemilihan mata kuliah per mahasiswa dengan batas maksimal 24 SKS, penolakan mata kuliah duplikat untuk NIM yang sama, penghitungan total SKS (`hitungTotalSks`), dan penampilan total SKS di daftar mahasiswa maupun tabel KRS (`siakad_krs`).
- **Input Nilai & IPK** (`nilai.html`, `js/nilai.js`): pencatatan nilai huruf (`A`–`E`), penghitungan IPK berbobot SKS dibulatkan 2 desimal (`hitungIpk`), dan penampilan IPK di tabel nilai maupun daftar mahasiswa (`siakad_nilai`).
- **Menu Navigasi**: menu navigasi seragam di header pada `index.html`, `krs.html`, dan `nilai.html` dengan penanda halaman aktif.
- **Konfigurasi Lingkungan** (`config/config.development.js`, `config/config.testing.js`, `config/config.production.js`, `config/config.js`): dukungan lingkungan `development`, `testing`, dan `production` melalui parameter URL `?env=` atau deteksi hostname otomatis, lengkap dengan badge lingkungan di header.

### Perbaikan
- Penolakan NIM duplikat pada `tambahMahasiswa` di `js/mahasiswa.js` dengan melempar `Error('NIM sudah terdaftar')` yang ditampilkan pada pesan form `index.html`.
- Perbaikan atribut `colspan` pada baris tabel kosong `'Belum ada data mahasiswa.'` di `js/app.js` dari `5` menjadi `7` sesuai jumlah kolom tabel.

### Pengujian
- Penambahan 12 unit test berbasis modul bawaan Node.js (`node:test` dan `node:assert/strict`) di `tests/mahasiswa.test.js`, `tests/krs.test.js`, `tests/nilai.test.js`, dan `tests/regresi.test.js` (termasuk uji regresi urutan pemuatan modul `TC-12`).
