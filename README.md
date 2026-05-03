# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

---

## 🚀 Panduan Deployment ke GitHub Pages

Ikuti langkah-langkah di bawah ini untuk mem-push dan men-deploy proyek ini pertama kali ke GitHub:

1. Buat repository baru di GitHub (misalnya dengan nama `portofolio-ku`).
2. **PENTING**: Jangan lupa ganti `/<NAMA-REPO>/` di dalam file `vite.config.js` dengan nama repository Anda yang sebenarnya (contoh: `/portofolio-ku/`).
3. Pastikan Anda telah mengaktifkan izin Read & Write Actions di GitHub. (Pergi ke tab **Settings** di repo Anda > **Actions** > **General** > Pilih **Read and write permissions** pada bagian *Workflow permissions*).
4. Buka terminal di folder proyek ini (`profile-web`), lalu jalankan perintah berikut secara berurutan:

```bash
# Inisialisasi git repository jika belum ada
git init

# Tambahkan semua file ke dalam staging area
git add .

# Buat commit pertama
git commit -m "Initial commit: First release of Cyberpunk Portfolio"

# Ubah nama branch utama menjadi main (jika sebelumnya master)
git branch -M main

# Hubungkan repository lokal dengan repository GitHub yang baru dibuat
# GANTI USERNAME-ANDA dan NAMA-REPO-ANDA di bawah ini:
git remote add origin https://github.com/USERNAME-ANDA/NAMA-REPO-ANDA.git

# Push kode ke GitHub (Action deploy.yml akan otomatis berjalan setelah ini)
git push -u origin main
```

Setelah `git push` berhasil, GitHub Actions akan langsung memulai proses build. Anda dapat melihat prosesnya di tab **Actions** pada repository GitHub Anda. Setelah selesai, *branch* `gh-pages` akan otomatis terbentuk dan website Anda siap diakses!
