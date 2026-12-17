# 🌟 Life Dashboard - To-Do List Application

Dashboard sederhana yang membantu Anda mengatur aktivitas sehari-hari dengan antarmuka yang bersih dan minimalis.

## ✨ Fitur Utama

### 1. 🕐 Jam & Tanggal Real-time
- Menampilkan waktu dan tanggal saat ini
- Sapaan otomatis berdasarkan waktu (Selamat Pagi, Siang, Sore, Malam)
- **Nama khusus pada sapaan** - Personalisasi sapaan dengan nama Anda

### 2. ⏱️ Pomodoro Timer
- Timer fokus dengan durasi default 25 menit
- Tombol Start, Stop, dan Reset
- Notifikasi suara saat timer selesai
- **Ubah durasi timer** - Sesuaikan durasi timer dari 1-120 menit

### 3. 📝 Manajemen Tugas (To-Do List)
- Tambah tugas baru
- Edit tugas yang ada
- Tandai tugas sebagai selesai
- Hapus tugas
- **Mencegah tugas duplikat** - Sistem akan memberitahu jika tugas sudah ada
- Data tersimpan otomatis di Local Storage

### 4. 🔗 Tautan Cepat (Quick Links)
- Simpan tautan favorit Anda
- Akses cepat ke situs web yang sering dikunjungi
- Hapus tautan yang tidak diperlukan
- Validasi URL otomatis
- Data tersimpan di Local Storage

## 🛠️ Teknologi yang Digunakan

- **HTML5** - Struktur halaman
- **CSS3** - Styling dan desain responsif
- **Vanilla JavaScript** - Logika aplikasi (tanpa framework)
- **Local Storage API** - Penyimpanan data di browser

## 📁 Struktur Proyek

```
Mini project_code camp/
├── index.html          # Halaman utama
├── css/
│   └── style.css      # File styling (hanya 1 file)
├── js/
│   └── app.js         # File JavaScript (hanya 1 file)
└── README.md          # Dokumentasi proyek
```

## 🚀 Cara Menggunakan

### Instalasi Lokal

1. Clone repository ini:
```bash
git clone https://github.com/DzakyMuhammmadZidane/Codingcamp-14-Desember-Dzaky.git
```

2. Buka file `index.html` di browser modern (Chrome, Firefox, Edge, Safari)

### Atau Akses Langsung

Kunjungi: [https://dzakymuhammmadzidane.github.io/Codingcamp-14-Desember-Dzaky/](https://dzakymuhammmadzidane.github.io/Codingcamp-14-Desember-Dzaky/)

## 📖 Panduan Penggunaan

### Mengatur Nama Anda
1. Klik tombol "✏️ Edit Nama" di bagian header
2. Masukkan nama Anda
3. Klik "Simpan"

### Menggunakan Timer Pomodoro
1. Klik "⚙️ Ubah Durasi" untuk mengatur durasi timer (opsional)
2. Klik "▶️ Start" untuk memulai timer
3. Klik "⏸️ Stop" untuk menghentikan sementara
4. Klik "🔄 Reset" untuk mengatur ulang timer

### Mengelola Tugas
1. **Menambah Tugas**: Ketik tugas di input box dan klik "➕ Tambah" atau tekan Enter
2. **Menandai Selesai**: Klik checkbox di sebelah tugas
3. **Edit Tugas**: Klik tombol ✏️ pada tugas yang ingin diedit
4. **Hapus Tugas**: Klik tombol 🗑️ pada tugas yang ingin dihapus

### Mengelola Tautan Cepat
1. **Menambah Tautan**: 
   - Isi "Nama situs" (contoh: Google)
   - Isi "URL" (contoh: https://google.com)
   - Klik "➕ Tambah"
2. **Hapus Tautan**: Klik tombol "🗑️ Hapus" pada kartu tautan

## 🎨 Fitur Desain

- **Tema Gelap Modern** - Desain yang nyaman untuk mata
- **Gradient Background** - Latar belakang gradasi purple-blue yang elegan
- **Responsif** - Tampilan optimal di desktop, tablet, dan mobile
- **Animasi Smooth** - Transisi halus pada interaksi
- **Hierarki Visual Jelas** - Mudah dipahami dan dinavigasi

## ⚡ Performa

- ✅ Waktu pemuatan cepat (< 1 detik)
- ✅ Interaksi responsif tanpa lag
- ✅ Tidak ada dependencies eksternal
- ✅ Ringan dan efisien

## 🌐 Kompatibilitas Browser

Aplikasi telah diuji dan berfungsi dengan baik pada:
- ✅ Google Chrome (versi terbaru)
- ✅ Mozilla Firefox (versi terbaru)
- ✅ Microsoft Edge (versi terbaru)
- ✅ Safari (versi terbaru)

## 💾 Penyimpanan Data

Semua data disimpan menggunakan **Local Storage** browser:
- Username untuk sapaan
- Durasi timer Pomodoro
- Daftar tugas (To-Do)
- Tautan cepat

**Catatan**: Data akan hilang jika cache browser dibersihkan.

## 🔒 Keamanan

- Input sanitization untuk mencegah XSS
- URL validation untuk tautan
- No server-side processing (100% client-side)

## 📱 Mobile Friendly

Aplikasi fully responsive dan dapat digunakan dengan nyaman di perangkat mobile.

## 🎯 Requirements yang Dipenuhi

### Technical Requirements
- ✅ TC-1: HTML, CSS, Vanilla JavaScript
- ✅ TC-2: Local Storage untuk penyimpanan data
- ✅ TC-3: Kompatibel dengan browser modern

### Non-Functional Requirements
- ✅ NFR-1: Antarmuka sederhana dan minimalis
- ✅ NFR-2: Performa cepat dan responsif
- ✅ NFR-3: Desain visual yang estetis

### Fitur Wajib
- ✅ Waktu dan tanggal real-time
- ✅ Sapaan berdasarkan waktu
- ✅ Timer 25 menit dengan tombol Start/Stop/Reset
- ✅ CRUD tugas (Create, Read, Update, Delete)
- ✅ Penyimpanan dengan Local Storage
- ✅ Tautan ke situs web favorit
- ✅ 1 file CSS dan 1 file JavaScript

### Fitur Tambahan
- ✅ **Nama khusus pada sapaan** - Personalisasi greeting
- ✅ **Ubah durasi Pomodoro** - Fleksibilitas waktu fokus
- ✅ **Mencegah tugas duplikat** - Validasi tugas yang sama

## 🚀 Deployment

Aplikasi ini di-deploy menggunakan **GitHub Pages**.

### Langkah Deploy:
1. Push kode ke GitHub repository
2. Aktifkan GitHub Pages di Settings > Pages
3. Pilih branch `main` dan folder `/ (root)`
4. Website akan tersedia di URL GitHub Pages

## 👨‍💻 Developer

**Dzaky Muhammnad Zidane**

## 📄 Lisensi

Project ini dibuat untuk keperluan pembelajaran dan dapat digunakan secara bebas.

## 🙏 Acknowledgments

- Icon emoji dari Unicode
- Inspirasi desain dari modern dashboard applications
- Color scheme terinspirasi dari material design

---

Dibuat dengan ❤️ untuk meningkatkan produktivitas harian Anda!
