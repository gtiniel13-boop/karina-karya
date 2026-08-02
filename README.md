# 🚀 Tutorial Deploy Website Kirana Karya ke Vercel

Panduan dari **nol sampai website bisa diakses & dipakai orang lain di seluruh dunia**,
lengkap dengan form kontak yang mengirim email ke `keen.flix24@gmail.com`.

---

## 📌 Yang Kamu Butuhkan Sebelum Mulai

Buat dulu 3 akun gratis berikut (kalau belum punya):

| Akun | Fungsi | Link |
|------|--------|------|
| **Google** | Tempat membuat App Password Gmail | https://accounts.google.com |
| **GitHub** | Tempat menyimpan kode website | https://github.com |
| **Vercel** | Tempat hosting website (free) | https://vercel.com |

> Pastikan juga Git sudah terpasang di komputer kamu.
> Cek dengan membuka **PowerShell** lalu ketik: `git --version`
> Kalau belum ada, download di https://git-scm.com/download/win

---

## 📁 Struktur File Project Kamu

```
WEBSITEPERTAMA-TANPA MENYENTUH AI/
├── index.html            ← halaman utama website
├── css/style.css         ← styling website
├── js/main.js            ← interaksi + kirim form
├── images/background.svg ← gambar background
├── api/contact.js        ← backend pengirim email
├── package.json          ← daftar dependensi (nodemailer)
├── vercel.json           ← konfigurasi Vercel
├── .env.example          ← contoh konfigurasi email
└── .gitignore            ← file yang TIDAK boleh di-upload
```

---

## 🧪 LANGKAH 0 — Siapkan App Password Gmail

Ini bagian paling penting. Gmail **tidak mengizinkan** password biasa dipakai aplikasi,
jadi kamu perlu **App Password** khusus.

1. Buka https://myaccount.google.com/apppasswords
2. Kalau diminta, login dengan akun **keen.flix24@gmail.com**.
3. Aktifkan **2-Step Verification** terlebih dahulu:
   - Buka https://myaccount.google.com/security
   - Klik **2-Step Verification** → aktifkan.
4. Kembali ke halaman App Password.
5. Nama aplikasi: isi bebas, misal `Kirana Website`.
6. Klik **Create** → Google akan menampilkan **16 karakter** password, contoh: `abcd efgh ijkl mnop`.
7. **Salin 16 karakter itu** (hapus spasi) dan simpan di tempat aman.
   Kamu akan pakai ini di Vercel nanti. *(Hanya ditampilkan sekali!)*

---

## 🌿 LANGKAH 1 — Upload Website ke GitHub

### 1.1 Buka PowerShell di folder project

Buka **File Explorer** → masuk ke folder `WEBSITEPERTAMA-TANPA MENYENTUH AI` →
klik kanan di area kosong → pilih **"Open in Terminal"** atau **"Open PowerShell window here"**.

### 1.2 Inisialisasi git & commit

Ketik perintah berikut satu per satu:

```powershell
git init
git add .
git commit -m "Website Kirana Karya + backend form kontak"
```

> Kenapa `.gitignore` penting? Karena file `node_modules/` dan `.env`
> otomatis diabaikan sehingga tidak ikut ter-upload.

### 1.3 Buat repository di GitHub

1. Buka https://github.com → klik **+** (kanan atas) → **New repository**.
2. Nama repo: `kirana-karya` (bebas).
3. Biarkan **Public** atau pilih **Private** (bebas).
4. **JANGAN** centang "Add a README" (bisa konflik).
5. Klik **Create repository**.

### 1.4 Hubungkan & push

GitHub akan menampilkan perintah. Salin dan jalankan yang sesuai (bukan blok SSH):

```powershell
git remote add origin https://github.com/NAMA-KAMU/kirana-karya.git
git branch -M main
git push -u origin main
```

Ganti `NAMA-KAMU` dengan username GitHub kamu.
Saat diminta, masukkan username & password GitHub (atau token).
Selesai — cek halaman repo kamu, semua file sudah ada di sana. ✅

---

## ▲ LANGKAH 2 — Deploy ke Vercel

### 2.1 Import project dari GitHub

1. Buka https://vercel.com → klik **Sign Up** (login pakai akun GitHub biar cepat).
2. Klik **Add New…** → **Project**.
3. Vercel menampilkan daftar repo GitHub kamu → pilih **kirana-karya**.
4. Vercel otomatis mendeteksi:
   - **Framework Preset:** `Other` (atau `Static HTML`)
   - **Build Command:** kosong / `npm run build`
   - **Output Directory:** kosong
5. **Jangan klik Deploy dulu** — atur email dulu di langkah berikutnya.

### 2.2 Set Environment Variables (kunci suksesnya!)

Scroll ke bawah di halaman yang sama → klik **Environment Variables** → tambahkan 2 baris:

| Name | Value |
|------|-------|
| `EMAIL_USER` | `keen.flix24@gmail.com` |
| `EMAIL_APP_PASSWORD` | `16-karakter-app-password-tanpa-spasi` |

### 2.3 Deploy

1. Klik **Deploy**.
2. Tunggu ~1-2 menit sampai status **Ready**.
3. Vercel memberi URL, contoh: `https://kirana-karya.vercel.app`

**Website kamu sekarang sudah LIVE dan bisa diakses siapa pun di dunia!** 🎉

---

## 🧪 LANGKAH 3 — Tes Form Kontak

1. Buka URL website kamu (mis. `https://kirana-karya.vercel.app`).
2. Scroll ke bawah ke bagian **Kontak**.
3. Isi nama, email, dan pesan → klik **Kirim Pesan**.
4. Muncul pesan *"Terima kasih! Pesan berhasil dikirim"*.
5. Cek inbox **keen.flix24@gmail.com** → pesan sudah masuk.

> ⚠️ Kalau email **tidak masuk**, cek bagian "Troubleshooting" di bawah.

---

## 🔧 TROUBLESHOOTING

### Email tidak masuk
| Kemungkinan | Solusi |
|-------------|--------|
| App Password salah | Buat ulang di https://myaccount.google.com/apppasswords, pastikan tanpa spasi |
| Env belum di-set | Vercel → Project → Settings → Environment Variables → pastikan `EMAIL_USER` & `EMAIL_APP_PASSWORD` terisi → **Redeploy** |
| 2-Step Verification belum aktif | Aktifkan dulu, lalu buat App Password baru |
| Masuk folder Spam | Cek folder Spam, tandai "Not spam" |

### Sudah di-set tapi masih gagal
1. Buka Vercel → project kamu → **Deployments** → klik deployment terbaru.
2. Klik tab **Logs** → kirim 1 pesan dari website → lihat error-nya.

### Ingin ganti email tujuan
Cukup ubah nilai `EMAIL_USER` di Vercel menjadi email lain, lalu **Redeploy**.

### Custom domain (opsional)
Vercel → project → **Settings** → **Domains** → masukkan domain kamu →
ikuti petunjuk menambahkan DNS. Vercel mengurus SSL otomatis (https).

---

## ✅ Ringkasan Alur

```
GitHub (simpan kode)
   ↓
Vercel (hosting + backend api/contact.js)
   ↓  saat orang submit form
api/contact.js → Gmail SMTP → keen.flix24@gmail.com
```

Website selesai, live, dan siap menerima pesan dari pengguna di mana pun. 🚀
