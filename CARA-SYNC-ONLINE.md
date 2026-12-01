# Cara Sync Online (Biar Semua Bisa Input Skor)

Agar semua orang yang punya link bisa input skor ke sesi yang sama, pakai Firebase (gratis).

## Langkah 1 - Buat Firebase
1. Buka https://console.firebase.google.com/ dan login Google.
2. Klik **Create project** / **Buat project**. Nama bebas, misalnya `bergedel-score`. Lanjutkan sampai selesai.
3. Di halaman project, klik ikon **Web** (`</>`).
4. Isi nama app (bebas), klik **Register app**.
5. Akan muncul `firebaseConfig`. **Copy** seluruh config itu.

Contoh bentuk config:
```json
{
  "apiKey": "...",
  "authDomain": "...",
  "databaseURL": "...",
  "projectId": "...",
  "storageBucket": "...",
  "messagingSenderId": "...",
  "appId": "..."
}
```

## Langkah 2 - Aktifkan Realtime Database
1. Di menu kiri Firebase: **Build** > **Realtime Database**.
2. Klik **Create Database**.
3. Pilih lokasi (boleh default), lalu pilih mode test/start.
4. Buka tab **Rules**, ganti jadi:
```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    },
    "sessions": {
      "$sessionId": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```
5. Klik **Publish**.

## Langkah 2b - Aktifkan Akun (opsional, untuk simpan per user)
1. Firebase Console → **Build** > **Authentication** → tab **Sign-in method**.
2. Aktifkan **Email/Password** dan **Google**, lalu simpan. Untuk Google, ikuti petunjuk OAuth consent screen jika diminta.
3. Masih di **Authentication**, buka tab **Settings → Authorized domains** dan tambahkan `dannykhuangga.github.io` agar login Google bisa dipakai dari situs GitHub Pages. (`localhost` sudah otomatis ada untuk uji lokal.)
4. Di aplikasi, klik tombol **Masuk** → daftar/masuk dengan email atau Google.
5. Sesi yang kamu buat/ubah tersimpan di `users/{UID}/sessions/{id}` dan bisa dibuka lagi lewat menu **Akun → Sesi Tersimpan**.
6. Tombol **Salin Link** tetap berfungsi untuk input skor bareng lewat `sessions/{id}`.

## Langkah 2c - Host Tambahan (bisa input skor dengan akun berbeda)
1. Host utama harus **login** dengan akun yang membuat sesi.
2. Buka tab **Pemain → Host Tambahan**, masukkan email akun yang ingin diberi akses, lalu klik **Tambah Host**.
3. Akun tersebut login dengan email yang didaftarkan, lalu buka **link sesi** yang dibagikan host utama (atau buka lewat **Akun → Sesi Tersimpan** setelah link dibuka satu kali).
4. Di header sesi akan tertera **Host tambahan**. Akun itu bisa mengubah skor seperti host utama; perubahan tetap tersimpan di `sessions/{id}` dan di akun masing-masing.
5. Host utama bisa menghapus akses kapan saja dari daftar **Host Tambahan**.

> Catatan: aturan `sessions` di atas masih terbuka, jadi siapa pun yang punya link sebenarnya bisa input skor. Daftar **Host Tambahan** dipakai untuk identifikasi akun dan penyimpanan sesi per akun. Kalau ingin hanya host terdaftar yang bisa menulis, kunci rules `sessions/$sessionId` dengan `auth != null` dan daftar UID host di data sesi.

## Langkah 3 - Hubungkan di Bergedel Score
Config Firebase sudah ditanam di aplikasi, jadi **tidak perlu input config lagi**.
1. Buka aplikasi Bergedel Score — sync otomatis terhubung.
2. Tombol **Sync Online** hanya dipakai kalau ingin mengganti project Firebase atau menyambung ulang setelah menekan **Putuskan**.

## Langkah 4 - Bagikan Link
1. Buat sesi seperti biasa.
2. Klik tombol **Salin Link**.
3. Bagikan link itu ke pemain lain. Semua yang buka link bisa input skor ke sesi yang sama.

## Catatan
- **Tanpa akun:** data tersimpan di browser/perangkat itu (`localStorage`). Kalau ada link sesi, datanya juga ada di Firebase pada `sessions/{id}`.
- **Dengan akun:** sesi dan Roda Spin tersimpan di Firebase pada `users/{UID}/sessions/{id}` dan `users/{UID}/spin`. Hanya pemilik UID yang bisa baca/tulis jika rules di atas dipakai.
- **Profil pemain:** nama dan statistik ringkas (sesi, match, host, co-host) disimpan di `sessions/_profiles/{UID}` supaya bisa tampil di halaman utama. Tidak ada email yang ditulis ke direktori profil ini, dan path-nya ikut aturan `sessions` yang sudah ada.
- **ReClub:** daftar nama hasil impor hanya dipakai untuk satu pertandingan. Setelah sesi dimulai/diakhiri, draft pemain dan link ReClub dikosongkan; sesi baru perlu tempel link ReClub baru.
- Rules `sessions` di atas sengaja terbuka agar link bareng mudah dipakai. Siapa pun yang punya link/session ID bisa baca/tulis sesi itu.
- Config Firebase disimpan di browser perangkat yang kamu pakai untuk setup. Perangkat lain cukup buka link sesi; jika diminta config, tempel config yang sama. Untuk fitur akun, setiap perangkat juga perlu config + login.
- Kalau rules belum diperbarui, tombol masuk/daftar bisa gagal dengan pesan `permission-denied`. Publish rules dulu di Firebase Console.