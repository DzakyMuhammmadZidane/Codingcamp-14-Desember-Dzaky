# 🚀 Deployment Guide - GitHub Pages

Panduan lengkap untuk deploy Life Dashboard ke GitHub Pages.

## 📋 Prerequisites

1. Akun GitHub aktif
2. Repository sudah dibuat: `Codingcamp-14-Desember-Dzaky`
3. Git terinstall di komputer lokal
4. File proyek sudah di-push ke GitHub

## 🔧 Langkah-langkah Deployment

### 1. Pastikan Kode Sudah di GitHub

```bash
cd "c:\Mini project_code camp"
git status
git log --oneline
```

Pastikan semua file sudah di-commit dan di-push.

### 2. Aktifkan GitHub Pages

1. Buka repository di GitHub: https://github.com/DzakyMuhammmadZidane/Codingcamp-14-Desember-Dzaky
2. Klik tab **Settings**
3. Scroll ke bawah hingga menemukan section **Pages** di sidebar kiri
4. Klik **Pages**

### 3. Konfigurasi GitHub Pages

Di halaman GitHub Pages:

1. **Source**: 
   - Pilih branch: `main`
   - Pilih folder: `/ (root)`
   
2. Klik tombol **Save**

3. Tunggu beberapa saat (biasanya 1-3 menit)

4. Refresh halaman, akan muncul URL website Anda:
   ```
   https://dzakymuhammmadzidane.github.io/Codingcamp-14-Desember-Dzaky/
   ```

### 4. Verifikasi Deployment

1. Klik URL yang diberikan oleh GitHub Pages
2. Pastikan website muncul dengan benar
3. Test semua fitur:
   - ✅ Jam & tanggal berjalan
   - ✅ Edit nama sapaan
   - ✅ Timer berfungsi
   - ✅ Tambah/edit/hapus tugas
   - ✅ Tambah/hapus tautan

## 🔄 Update Website

Setiap kali Anda membuat perubahan:

```bash
# 1. Stage perubahan
git add .

# 2. Commit dengan pesan yang jelas
git commit -m "Update: deskripsi perubahan"

# 3. Push ke GitHub
git push

# 4. Tunggu 1-2 menit, perubahan akan otomatis ter-deploy
```

## 🌐 URL Final

Setelah deployment berhasil, website Anda dapat diakses di:
```
https://dzakymuhammmadzidane.github.io/Codingcamp-14-Desember-Dzaky/
```

## 📱 Testing

Test website di berbagai browser:
- ✅ Google Chrome
- ✅ Mozilla Firefox  
- ✅ Microsoft Edge
- ✅ Safari (jika tersedia)

Test di berbagai device:
- ✅ Desktop/Laptop
- ✅ Tablet
- ✅ Mobile Phone

## ⚠️ Troubleshooting

### Website tidak muncul (404)
- Pastikan branch `main` sudah dipilih
- Pastikan file `index.html` ada di root folder
- Tunggu beberapa menit lagi
- Clear browser cache

### Perubahan tidak muncul
- Periksa apakah commit sudah ter-push: `git log --oneline`
- Tunggu 1-2 menit untuk deployment otomatis
- Hard refresh browser: `Ctrl + Shift + R` (Windows) atau `Cmd + Shift + R` (Mac)

### CSS/JS tidak load
- Periksa path di `index.html`:
  - `<link rel="stylesheet" href="css/style.css">`
  - `<script src="js/app.js"></script>`
- Pastikan menggunakan relative path, bukan absolute path

### Local Storage tidak berfungsi
- GitHub Pages mendukung Local Storage
- Pastikan browser tidak dalam mode incognito
- Periksa browser console (F12) untuk error

## 📊 GitHub Pages Status

Cek status deployment di:
```
Settings > Pages > "Your site is live at..."
```

Status deployment juga bisa dilihat di tab **Actions** (jika GitHub Actions enabled).

## 🎯 Custom Domain (Optional)

Jika ingin menggunakan domain sendiri:

1. Beli domain (contoh: `lifedashboard.com`)
2. Di GitHub Pages settings, masukkan custom domain
3. Configure DNS records di provider domain:
   ```
   Type: CNAME
   Name: www
   Value: dzakymuhammmadzidane.github.io
   ```
4. Tunggu DNS propagation (24-48 jam)

## ✅ Checklist Final

- [ ] Repository sudah public
- [ ] File `index.html` ada di root
- [ ] Semua file sudah di-push ke GitHub
- [ ] GitHub Pages sudah diaktifkan
- [ ] Website bisa diakses via URL GitHub Pages
- [ ] Semua fitur berfungsi dengan baik
- [ ] Website responsive di mobile
- [ ] README.md sudah update dengan URL live site

## 🎉 Selamat!

Website Anda sudah live dan bisa diakses oleh siapa saja!

Bagikan URL kepada teman, keluarga, atau tambahkan ke portfolio Anda.

---

**URL Website**: https://dzakymuhammmadzidane.github.io/Codingcamp-14-Desember-Dzaky/

**Repository**: https://github.com/DzakyMuhammmadZidane/Codingcamp-14-Desember-Dzaky
