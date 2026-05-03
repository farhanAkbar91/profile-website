import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  // GANTI '<NAMA-REPO>' DI BAWAH INI DENGAN NAMA REPOSITORI GITHUB ANDA
  // Contoh: jika URL repo Anda https://github.com/farhanAkbar91/portofolio-ku
  // Maka ubah menjadi: base: '/portofolio-ku/',
  base: '/profile-website/',
  plugins: [vue()],
})
