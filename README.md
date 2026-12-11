# SIAKAD-Sistem Informasi Akademik Sederhana

Struktur awal proyek untuk pengembangan Sistem Informasi Akademik Sederhana (SIAKAD).

## Struktur Direktori

```text
.
├── config/
│   ├── config.development.js
│   ├── config.js
│   ├── config.production.js
│   └── config.testing.js
├── css/
│   └── .gitkeep
├── js/
│   ├── .gitkeep
│   ├── app.js
│   ├── krs.js
│   ├── mahasiswa.js
│   └── nilai.js
├── tests/
│   ├── krs.test.js
│   ├── mahasiswa.test.js
│   ├── nilai.test.js
│   └── regresi.test.js
├── .env.example
├── .gitignore
├── CHANGELOG.md
├── index.html
├── krs.html
├── nilai.html
└── README.md
```

## Cara Menjalankan

1. Pastikan folder proyek berada di direktori `htdocs` XAMPP (misalnya `C:\xampp\htdocs\siakad-git`).
2. Jalankan layanan **Apache** melalui XAMPP Control Panel.
3. Buka browser dan akses `http://localhost/siakad-git`.

## Cara Menjalankan Pengujian

Pengujian unit menggunakan modul bawaan Node.js (`node:test` dan `node:assert/strict`) tanpa dependensi eksternal. Jalankan perintah berikut dari direktori root proyek:

```bash
node --test
```

## Konfigurasi Lingkungan

Aplikasi mendukung tiga lingkungan eksekusi: **development**, **testing**, dan **production**.

### Perbedaan Konfigurasi Antar Lingkungan

| Properti | `development` | `testing` | `production` |
| --- | --- | --- | --- |
| `env` | `development` | `testing` | `production` |
| `appName` | `SIAKAD` | `SIAKAD` | `SIAKAD` |
| `debug` | `true` | `true` | `false` |
| `showEnvBadge` | `true` | `true` | `false` |
| `apiBaseUrl` | `http://localhost/siakad-git` | `http://localhost/siakad-git` | `https://siakad.example.ac.id` |
| `logLevel` | `debug` | `info` | `error` |

### Peran File di Folder `config/`

- `config/config.development.js` — Mendefinisikan konfigurasi untuk lingkungan pengembangan lokal (`debug: true`, badge `DEVELOPMENT` aktif, `logLevel: 'debug'`).
- `config/config.testing.js` — Mendefinisikan konfigurasi untuk lingkungan pengujian (`debug: true`, badge `TESTING` aktif, `logLevel: 'info'`).
- `config/config.production.js` — Mendefinisikan konfigurasi untuk lingkungan produksi (`debug: false`, badge disembunyikan, `logLevel: 'error'`, serta `apiBaseUrl` produksi).
- `config/config.js` — Menentukan lingkungan aktif, menyimpannya ke `window.APP_CONFIG`, mencetak log `[SIAKAD] Lingkungan aktif:` jika `debug` bernilai `true`, dan menampilkan badge lingkungan di header sebelah logo bila `showEnvBadge` bernilai `true`.

### Cara Memilih Lingkungan

Lingkungan dipilih secara otomatis oleh `config/config.js` dengan urutan prioritas berikut:

1. **Parameter URL `?env=`** — Tambahkan `?env=development`, `?env=testing`, atau `?env=production` pada URL halaman, misalnya:
   - `index.html?env=development`
   - `index.html?env=testing`
   - `index.html?env=production`
2. **Fallback berdasarkan hostname** — Jika parameter `?env=` tidak diberikan (atau nilainya tidak valid), `localhost` dan `127.0.0.1` otomatis memakai `development`, sedangkan hostname lainnya memakai `production`.

### Aturan Keamanan Kredensial (`.env` vs `.env.example`)

- File `.env`, `.env.local`, dan `config/config.local.js` yang berisi kredensial atau nilai rahasia asli **tidak boleh di-commit** ke repositori Git (sudah dikecualikan melalui `.gitignore`).
- File yang dibagikan dan disimpan di repositori hanyalah `.env.example`, yang berisi daftar nama variabel lingkungan sebagai contoh tanpa nilai rahasia.
