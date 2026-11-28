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

## Langkah 3 - Hubungkan di Bergedel Score
1. Buka aplikasi Bergedel Score.
2. Klik tombol **Sync Online**.
3. Tempel `firebaseConfig` ke kotak yang tersedia.
4. Klik **Simpan & Hubungkan**.

## Langkah 4 - Bagikan Link
1. Buat sesi seperti biasa.
2. Klik tombol **Salin Link**.
3. Bagikan link itu ke pemain lain. Semua yang buka link bisa input skor ke sesi yang sama.

## Catatan
- Rules di atas untuk uji coba/mudah pakai. Siapa pun yang punya link/session ID bisa baca/tulis sesi itu.
- Config Firebase disimpan di browser perangkat yang kamu pakai untuk setup. Perangkat lain cukup buka link sesi; jika diminta config, tempel config yang sama.
- Untuk pemakaian lebih aman, rules bisa diperketat nanti.