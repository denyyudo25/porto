# Portofolio Akademik — Dr. Deny Yudo Wahyudi, S.Pd, M.Hum

Website portofolio akademik dan riset **Dr. Deny Yudo Wahyudi, S.Pd, M.Hum** (Lektor Kepala & Wakil Dekan II Fakultas Ilmu Sosial, Universitas Negeri Malang) dalam dua bahasa (**Indonesia** dan **Inggris**).

## Struktur Folder

```text
.
├── index.html          # Halaman utama (Bahasa Indonesia)
├── index-en.html       # Halaman utama (Bahasa Inggris)
├── styles.css          # Stylesheet tema gelap minimalis & responsif
├── script.js           # Interaksi UI, animasi teks, filter arsip, unduh ringkasan CV
├── cv-data.js          # Dataset terstruktur (59 Penelitian, 38 Jurnal, 21 Pengabdian, 42 HaKI, 7 Buku, 20 Seminar)
├── assets/             # Foto profil & ilustrasi kartu karya pilihan
├── .gitignore          # Daftar file/folder yang diabaikan Git
└── .nojekyll           # Menonaktifkan pemrosesan Jekyll di GitHub Pages
```

## Fitur Utama

- **Bilingual (ID | EN)**: Tombol pemilih bahasa di sidebar kiri untuk berpindah antara `index.html` dan `index-en.html`.
- **Tautan Akademik**: Terhubung langsung ke profil **Google Scholar**, **Scopus**, dan email institusi (`deny.yudo.fis@um.ac.id`), serta slot ikon **Instagram**.
- **Arsip CV Interaktif**: Pencarian kata kunci dan filter tahun untuk seluruh data Tri Dharma Perguruan Tinggi (Penelitian, Publikasi Jurnal Scopus/SINTA, Pengabdian Masyarakat, Sertifikat HaKI, Buku, dan Seminar Internasional).
- **Unduh Ringkasan CV**: Ekspor ringkasan CV dalam format teks (`.txt`) sesuai bahasa halaman aktif.

## Cara Upload ke GitHub & Aktifkan GitHub Pages

### Opsi 1 — Upload Langsung via Web GitHub
1. Buat repository baru di GitHub (misalnya `portofolio-akademik`).
2. Buka repository tersebut lalu klik **Add file → Upload files**.
3. Drag & drop seluruh isi folder ini (`index.html`, `index-en.html`, `styles.css`, `script.js`, `cv-data.js`, `README.md`, `.gitignore`, `.nojekyll`, dan folder `assets/`).
4. Klik **Commit changes**.

### Opsi 2 — Push via Git Terminal
```bash
git init -b main
git add .
git commit -m "Initial commit: Academic portfolio website"
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

### Mengaktifkan GitHub Pages
1. Buka **Settings → Pages** di repository GitHub Anda.
2. Pada **Build and deployment → Source**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Website akan aktif di `https://USERNAME.github.io/NAMA-REPO/`.
