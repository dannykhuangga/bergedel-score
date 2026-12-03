# Deploy Bergedel Score v26

Folder ini berisi file yang perlu diunggah ke repo GitHub `dannykhuangga/bergedel-score` (branch `main`).

## File yang diubah / baru

| File | Status | Keterangan |
|---|---|---|
| `app.js` | ganti | Perbaikan crash `doLogout`, skor kosong, teks rusak, profil sederhana, mode tamu |
| `index.html` | ganti | Modal akun baru (profil + toggle Sesi & Riwayat), versi aset v26 |
| `sw.js` | ganti | Cache PWA baru `bergedel-score-v26` |
| `CARA-SYNC-ONLINE.md` | ganti | Panduan Firebase, guest mode, edit nama tampilan |
| `firebase-rules.json` | baru | Rules Firebase lengkap untuk `users`, `sessions`, `sessionSecrets`, `sessionGrants` |

Jangan hapus `styles.css`, `manifest.webmanifest`, icon, atau `CNAME` yang sudah ada di repo. File-file itu tidak berubah.

## Langkah upload lewat GitHub Web

1. Buka `https://github.com/dannykhuangga/bergedel-score`.
2. Pastikan branch yang aktif adalah `main`.
3. Klik **Add file** > **Upload files**.
4. Drag semua file dari folder ini ke halaman upload:
   - `app.js`
   - `index.html`
   - `sw.js`
   - `CARA-SYNC-ONLINE.md`
   - `firebase-rules.json`
5. GitHub akan menimpa file lama dengan nama yang sama. Pastikan tidak ada file yang masuk ke subfolder.
6. Isi commit message, misalnya: `Fix v26: crash, skor, profil, guest mode, rules`.
7. Klik **Commit changes**.
8. Tunggu GitHub Pages selesai deploy (biasanya 1-3 menit). Cek tab **Actions** kalau perlu.

## Wajib: Publish Firebase Rules

File `firebase-rules.json` **tidak otomatis aktif** hanya karena diupload ke GitHub.

1. Buka Firebase Console project `bergedel-score`.
2. Masuk ke **Build** > **Realtime Database** > tab **Rules**.
3. Buka file `firebase-rules.json`, copy seluruh isinya.
4. Paste ke editor Rules, lalu klik **Publish**.
5. Pastikan tidak ada tulisan error merah setelah publish.

Hasil probe rules live sebelum update:

- `sessions/<id>` bisa dibaca publik (200) - link share tetap bisa dipakai tanpa login.
- `users/<uid>` ditolak tanpa login (401) - data akun aman.
- `sessionSecrets` dan `sessionGrants` ditolak (401) - fitur **Link Edit** / grant co-host belum bisa jalan sebelum rules baru dipublish.
- `sessions/_profiles` parent ditolak (401), tetapi child profile bisa dibaca. Rules baru mengizinkan parent read supaya daftar profil pemain di home bisa tampil.

Catatan: rules `sessions` sengaja terbuka (read/write) supaya host tamu bisa membuat dan membagikan sesi tanpa login. Ini sesuai model link sharing aplikasi. Kalau nanti ingin lebih ketat, host harus login dan rules `sessions` perlu dikunci ke UID host.

## Setelah deploy: hilangkan cache lama

Versi baru memakai `app.js?v=26`, `styles.css?v=26`, dan cache PWA `bergedel-score-v26`.

Lakukan salah satu:

- Desktop Chrome: buka `https://bergedelscore.my.id`, tekan `Ctrl+Shift+R` beberapa kali.
- Kalau masih lama: DevTools > **Application** > **Service Workers** > **Unregister**, lalu **Storage** > **Clear site data**, lalu reload.
- Android/Chrome: buka menu browser > **Site settings** / **Setelan situs** > **Clear storage** untuk `bergedelscore.my.id`, lalu buka ulang.
- Kalau aplikasi dipasang sebagai PWA: hapus lalu install ulang setelah cache dibersihkan.

## Checklist uji setelah deploy

1. Buka `https://bergedelscore.my.id` dan cek Console tidak ada error merah.
2. Buat sesi **tanpa login** (guest): isi 4 pemain, pilih Americano, klik **Mulai Sesi**.
3. Masukkan skor; cek papan skor dan tab **Leaderboard** terisi.
4. Coba format Mexicano, King of the Hill, Bracket, Club, dan scoring tenis.
5. Coba tambah pemain saat sesi berjalan dan tombol istirahatkan/aktifkan.
6. Ganti bahasa ID/EN; pastikan tidak ada teks rusak.
7. Login, buka menu **Akun**, ganti **Nama tampilan**, klik **Simpan Nama**.
8. Buka **Akun** > **Sesi & Riwayat**, pastikan sesi dan riwayat tampil.
9. Klik **Salin Link**, buka link di jendela incognito, coba input skor.
10. Kalau memakai **Link Edit**, pastikan rules `sessionSecrets`/`sessionGrants` sudah dipublish.
11. Coba import ReClub dan install PWA.

Kalau ada yang masih gagal, kirim pesan error dari Console browser beserta langkah yang dilakukan.
