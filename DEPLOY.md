# 📱 MathSMP - Aplikasi Belajar Matematika SMP

Aplikasi belajar matematika SMP interaktif yang mencakup 6 materi utama dengan kuis dan tracking progress.

## 🚀 Deploy ke GitHub Pages

### Langkah 1: Buat Repository Baru di GitHub

1. Buka https://github.com/new
2. Isi nama repository, misal: `mathsmp` (huruf kecil semua)
3. Pilih **Public** (wajib untuk GitHub Pages gratis)
4. **JANGAN** centang "Add a README file" (kita sudah punya)
5. Klik **Create repository**

### Langkah 2: Upload Code ke GitHub

Buka terminal/command prompt di folder project, lalu jalankan:

```bash
# Inisialisasi git
git init

# Tambahkan semua file
git add .

# Commit pertama
git commit -m "Initial commit - MathSMP app"

# Tambahkan remote repository (GANTI username dengan username GitHub Anda)
git remote add origin https://github.com/USERNAME/mathsmp.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### Langkah 3: Sesuaikan Base Path

Edit file `vite.config.js`, ganti `/mathsmp/` dengan nama repository Anda:

```js
base: '/mathsmp/', // Ganti dengan nama repo Anda
```

Contoh:
- Jika repo bernama `mathsmp` → `base: '/mathsmp/'`
- Jika repo bernama `belajar-matematika` → `base: '/belajar-matematika/'`

### Langkah 4: Push Perubahan

```bash
git add .
git commit -m "Configure for GitHub Pages deployment"
git push
```

### Langkah 5: Aktifkan GitHub Pages

1. Buka repository Anda di GitHub
2. Klik tab **Settings** (pengaturan)
3. Di sidebar kiri, klik **Pages**
4. Di bagian **Source**, pilih:
   - Source: **GitHub Actions**
5. Tunggu beberapa menit, deploy akan otomatis berjalan

### Langkah 6: Cek Hasil Deploy

1. Buka tab **Actions** di repository Anda
2. Lihat workflow "Deploy to GitHub Pages" yang sedang berjalan
3. Tunggu sampai selesai (centang hijau ✓)
4. URL aplikasi Anda akan muncul di tab Pages:
   ```
   https://USERNAME.github.io/mathsmp/
   ```

### Langkah 7: Buka di HP Android

1. Buka Chrome di HP Android
2. Ketik URL: `https://USERNAME.github.io/mathsmp/`
3. Tap menu (⋮) → **"Add to Home screen"**
4. Aplikasi akan tampil seperti app biasa di HP! 📱

---

## 🔄 Update Aplikasi

Setiap kali Anda mengubah code dan push ke GitHub:

```bash
git add .
git commit -m "Deskripsi perubahan"
git push
```

GitHub Actions akan otomatis deploy ulang! ✨

---

## 📚 Materi yang Tersedia

- 🔢 Bilangan Bulat
- 🍕 Pecahan
- 📐 Aljabar
- ⚖️ Persamaan Linear
- 📏 Geometri
- 📊 Statistika

## 🛠️ Teknologi

- React 18 + TypeScript
- Tailwind CSS 4
- Framer Motion (animasi)
- Lucide React (ikon)
- Vite (build tool)
