(() => {
  'use strict';

  const APP_VERSION = 'v56';
  const STORAGE_KEY = 'bergedel-score-v1';
  const DRAFT_SCOPE_VERSION = 2;
  const SYNC_CONFIG_KEY = 'bergedel-score-firebase-config';
  // Config Firebase sengaja ditanam di aplikasi supaya tombol Salin Link langsung
  // berfungsi tanpa perlu input manual. Config client memang publik; keamanan
  // data dijaga oleh Firebase Rules, bukan kerahasiaan config ini.
  const DEFAULT_FIREBASE_CONFIG = {
    apiKey: "AIzaSyDqjJrcmA6fjuifsbBn38xkcg_psHwC9Us",
    authDomain: "bergedel-score.firebaseapp.com",
    databaseURL: "https://bergedel-score-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "bergedel-score",
    storageBucket: "bergedel-score.firebasestorage.app",
    messagingSenderId: "984424032937",
    appId: "1:984424032937:web:12b7eba50b58bfb54f97b8",
    measurementId: "G-JXDRP6B52G"
  };
  const SPIN_KEY = 'bergedel-score-spin-v1';
  const HISTORY_CACHE_KEY = 'bergedel-score-history-v1';
  const RECLUB_CACHE_KEY = 'bergedel-score-reclub-cache-v1';
  const RECLUB_TIMEOUT_MS = 8000;
  const RECLUB_AUTO_MS = 60000;
  const RECLUB_CACHE_MS = 45000;
  const SPIN_MAX = 30;
  const WHEEL_COLORS = ['#d7ff3f', '#4ec4a0', '#f6c76b', '#7aa7ff', '#ff8fa3', '#b79cff'];
  const TENNIS_MIN = 1;
  const TENNIS_MAX = 7;
  const SYNC_BASE_KEY = 'bergedel-score-sync-base-v1';
  const LANG_KEY = 'bergedel-score-lang';
  const I18N = {
    id: {
      'format.americano.label': 'Americano',
      'format.americano.note': 'Semua pemain berotasi partner dan lawan. Setiap pemain mengumpulkan poin dari skor timnya. Cocok untuk permainan sosial yang adil.',
      'format.mexicano.label': 'Mexicano',
      'format.mexicano.note': 'Ronde awal diacak sampai semua pemain mendapat poin. Ronde berikutnya dipasangkan berdasarkan ranking: grup 4 pemain per court, lalu pairing Smart (1&4 vs 2&3) atau Competitive (1&3 vs 2&4). Posisi court diacak.',
      'format.mixamericano.label': 'Mix Americano',
      'format.mixamericano.note': 'Americano dengan partner wajib 1 pria + 1 wanita. Gender bisa diisi manual atau diimpor dari link ReClub. Rotasi dan winner cross-partner tetap berlaku.',
      'format.mixicano.label': 'Mixicano',
      'format.mixicano.note': 'Mixicano/Mexicano dengan partner wajib 1 pria + 1 wanita. Grup dan lawan tetap berbasis ranking, tapi setiap pasangan campur.',
      'format.king.label': 'King of the Hill',
      'format.king.note': 'Pemenang naik ke court lebih tinggi, yang kalah turun. Court 1 adalah court tertinggi. Partner diacak ulang tiap ronde.',
      'format.teamAmericano.label': 'Team Americano',
      'format.teamAmericano.note': 'Tim tetap (2 pemain per tim) berotasi melawan tim lain. Cocok untuk event tim.',
      'format.teamKoth.label': 'Team KOTH',
      'format.teamKoth.note': 'Tim tetap naik/turun court seperti King of the Hill.',
      'format.clubAmericano.label': 'Club Americano',
      'format.clubAmericano.note': 'Pemain mewakili club. Rotasi partner/lawan, skor tetap individu/tim sesuai format.',
      'format.clubTeamAmericano.label': 'Club Team Americano',
      'format.clubTeamAmericano.note': 'Tim tetap mewakili club, berotasi melawan tim club lain.',
      'format.clubMexicano.label': 'Club Mexicano',
      'format.clubMexicano.note': 'Pemain/tim mewakili club dengan pairing berbasis ranking.',
      'format.clubCustom.label': 'Club Custom',
      'format.clubCustom.note': 'Format club fleksibel. Atur ronde, court, dan skor sesuai kebutuhan.',
      'format.knockout.label': 'Knockout',
      'format.knockout.note': 'Bracket eliminasi. Single: kalah langsung keluar. Double: kalah turun ke lower bracket.',
      'format.groupStageKo.label': 'Group Stage + Knockout',
      'format.groupStageKo.note': 'Round robin dalam grup, tim teratas maju ke fase knockout.',
      'format.roundRobin.label': 'Round Robin',
      'format.roundRobin.note': 'Semua tim dalam grup saling bertemu. Peringkat grup menentukan lolos ke fase berikutnya.',
      'nav.home': 'Beranda',
      'nav.create': 'Buat Sesi',
      'nav.history': 'Riwayat',
      'nav.profile': 'Profil',
      'nav.menu': 'Menu',
      'nav.aria': 'Navigasi utama',
      'menu.close': 'Tutup',
      'menu.share': 'Bagikan',
      'menu.session': 'Sesi',
      'menu.other': 'Lainnya',
      'menu.shareLive': 'Salin Link Skor',
      'menu.shareEdit': 'QR Co-Host',
      'menu.lang': 'Bahasa: ganti ke English',
      'menu.keepAwake': 'Layar tetap nyala',
      'mobile.howScored': 'Cara hitung',
      'mobile.stepSettings': '1. Pengaturan',
      'mobile.stepPlayers': '2. Pemain',
      'mobile.next': 'Lanjut: Isi Pemain',
      'mobile.more': 'Pengaturan lainnya',
      'mobile.less': 'Sembunyikan pengaturan lainnya',
      'mobile.newSession': 'Buat Sesi Baru',
      'mobile.toggle': 'Buka atau tutup',
      'mobile.activePlayers': '{n} aktif',
      'account.changeName': 'Ganti Nama Tampilan',
      'account.changePassword': 'Ganti Password',
      'account.createPassword': 'Buat Password',
      'account.currentPassword': 'Password sekarang',
      'account.newPassword': 'Password baru (minimal 6 karakter)',
      'account.repeatPassword': 'Ulangi password baru',
      'account.savePassword': 'Simpan Password',
      'account.forgotPassword': 'Lupa password? Kirim link reset ke email',
      'account.googleOnly': 'Akun ini masuk lewat Google. Buat password supaya bisa juga masuk memakai email.',
      'account.pwFill': 'Isi semua kolom password dulu.',
      'account.pwShort': 'Password baru minimal 6 karakter.',
      'account.pwMismatch': 'Ulangan password baru tidak sama.',
      'account.pwSaving': 'Menyimpan password...',
      'account.pwSaved': 'Password berhasil disimpan.',
      'account.pwWrong': 'Password sekarang salah.',
      'account.pwRelogin': 'Demi keamanan, keluar lalu masuk lagi, kemudian ulangi.',
      'account.resetSent': 'Link reset password sudah dikirim ke {email}. Cek juga folder spam.',
      'pm.eyebrow': 'Statistik pemain',
      'pm.played': 'Main',
      'pm.win': 'Menang',
      'pm.lose': 'Kalah',
      'pm.draw': 'Seri',
      'pm.pending': 'Belum skor',
      'pm.rest': 'Istirahat',
      'pm.empty': 'Belum ada match.',
      'pm.open': 'Lihat semua match {name}',
      'pm.winRate': 'Win Rate',
      'pm.rank': 'Rank',
      'pm.rankPool': 'Rank Pool {pool}',
      'pm.totalPoints': 'Total Poin',
      'pm.diff': 'Selisih Poin',
      'pm.comp': 'Poin Kompensasi',
      'pm.scoreTitle': 'Statistik Skor',
      'pm.scored': 'Scored / avg',
      'pm.conceded': 'Conceded / avg',
      'pm.pairTitle': 'Pasangan & Lawan',
      'pm.toughest': 'Toughest Opponent',
      'pm.faced': '{n}x ketemu, {w} menang, {l} kalah',
      'pm.facedDraw': ', {d} seri',
      'pm.wrVs': 'win rate lawan dia',
      'pm.toughestNote': 'Dihitung dari lawan yang ketemu lebih dari 1x.',
      'pm.paired': 'Most Paired',
      'pm.opposed': 'Most Opposed',
      'pm.pairedDesc': 'Semua partner {name}',
      'pm.opposedDesc': 'Semua lawan {name}',
      'pm.more': '+{n} lainnya',
      'pm.allOnce': '{n} orang, masing-masing 1x',
      'pm.times': '{n}x',
      'pm.none': 'Belum ada',
      'pm.details': 'Lihat detail',
      'pm.colName': 'Nama',
      'pm.historyTitle': 'Daftar Match ({n})',
      'pm.form': 'Hasil berurutan: {list}',
      'leaderboard.tapHint': 'Tekan nama untuk melihat statistik pemain.',
      'leaderboard.missing': '{n} match belum diisi skornya, jadi jumlah main pemainnya belum lengkap: {list}.',
      'leaderboard.missingItem': 'Ronde {round} {court}',
      'lang.switch': 'EN',
      'lang.switchAria': 'Ganti bahasa ke English',
      'brand.kicker': 'Padel Scoring',
      'btn.install': 'Install App',
      'btn.spin': 'Roda Spin',
      'btn.exit': 'Keluar',
      'btn.share': 'Salin Link',
      'btn.shareEdit': 'QR Co-Host',
      'btn.newSession': 'Sesi Baru',
      'btn.account.login': 'Masuk',
      'btn.account.account': 'Akun',
      'account.manageTitle': 'Kelola profil',
      'account.loginTitle': 'Masuk atau daftar akun',
      'account.loggedInAs': 'Login sebagai {email}',
      'btn.account.guest': 'Tamu',
      'account.profileTitle': 'Profil Saya',
      'account.displayName': 'Nama tampilan',
      'account.displayNamePh': 'Nama yang tampil di sesi',
      'account.saveName': 'Simpan Nama',
      'account.nameEmpty': 'Nama tidak boleh kosong.',
      'account.nameSaving': 'Menyimpan nama...',
      'account.nameSaved': 'Nama tampilan disimpan.',
      'account.nameFailed': 'Gagal menyimpan nama: {msg}',
      'account.nameLoginRequired': 'Masuk dulu untuk mengubah nama tampilan.',
      'account.manage': 'Sesi & Riwayat',
      'account.guestMode': 'Mode tamu. Masuk untuk menyimpan sesi ke akun.',
      'home.eyebrow': 'Komunitas',
      'home.title': 'Profil & Riwayat',
      'home.subtitle.default': 'Masuk akun untuk menyimpan profil dan riwayat. Riwayat di perangkat ini tetap tampil di sini.',
      'home.subtitle.user': 'Profil {name} dan ringkasan riwayat pertandingan.',
      'home.history': 'Riwayat Saya',
      'home.login': 'Masuk / Daftar',
      'home.playersEyebrow': 'Pemain',
      'home.playersTitle': 'Profil Pemain',
      'home.profilesCount': 'profil',
      'home.noAccount.title': 'Belum masuk akun',
      'home.noAccount.desc': 'Masuk dengan Google atau email supaya pertandingan yang kamu ikuti, host, dan co-host tersimpan di profil ini.',
      'home.noProfiles': 'Belum ada profil. Setelah ada riwayat pertandingan, profil pemain akan muncul di sini.',
      'profile.badge.me': 'Kamu',
      'profile.badge.account': 'Akun',
      'profile.badge.host': 'Host',
      'profile.badge.cohost': 'Co-host',
      'profile.stat.sessions': 'Sesi',
      'profile.stat.matches': 'Match',
      'profile.stat.hosted': 'Host',
      'profile.meta.wld': 'W/L/D {w}/{l}/{d}',
      'profile.meta.cohosted': '{n}x co-host',
      'profile.recent': 'Riwayat Terbaru',
      'profile.noHistory': 'Belum ada riwayat pertandingan tersimpan.',
      'profile.stat.sessionsJoined': 'Sesi diikuti',
      'profile.stat.matchesPlayed': 'Match main',
      'history.matchFallback': 'Pertandingan',
      'role.host': 'Host utama',
      'role.cohost': 'Co-host',
      'role.editor': 'Editor',
      'role.player': 'Pemain',
      'setup.title': 'Buat Sesi Baru',
      'setup.desc': 'Pilih format, masukkan pemain, lalu mulai pertandingan.',
      'setup.sessionName': 'Nama sesi',
      'setup.format': 'Format permainan',
      'setup.scoreMode': 'Mode skor',
      'setup.rankingMode': 'Penentuan pemenang',
      'setup.ranking.points': 'Berdasarkan poin',
      'setup.ranking.wins': 'Berdasarkan menang',
      'setup.ranking.points.help': 'By points: poin -> selisih poin -> jumlah wins -> head-to-head. Jika masih seri, posisi ditandai seri.',
      'setup.ranking.wins.help': 'By wins: jumlah wins -> selisih game -> head-to-head -> playoff / golden point.',
      'setup.pointsPerMatch': 'Poin per match',
      'setup.tennisFormat': 'Format tenis',
      'setup.courts': 'Jumlah lapangan',
      'setup.reclub.label': 'Link ReClub (opsional, auto-impor nama)',
      'setup.reclub.hint': 'Tempel link ReClub, lalu klik Impor. Untuk pertandingan baru, link harus ditempel ulang.',
      'setup.reclub.import': 'Impor',
      'setup.reclub.refresh': 'Refresh',
      'setup.reclub.auto': 'Auto-refresh',
      'setup.players': 'Pemain',
      'setup.addPlayer': 'Tambah',
      'setup.start': 'Mulai Sesi',
      'setup.minPlayers': 'Minimal 4 pemain untuk 1 lapangan, atau tambah sesuai kebutuhan.',
      'setup.pairTitle': 'Pasangan Tetap (opsional)',
      'setup.pairDesc': 'Kunci pasangan tertentu agar selalu bermain bersama.',
      'setup.pairAdd': 'Tambah Pasangan',
      'session.shareHint': 'Bagikan link ini ke semua pemain agar bisa input skor.',
      'session.copyLink': 'Salin Link',
      'session.leave': 'Keluar ke Home',
      'session.tab.matches': 'Match',
      'session.tab.standings': 'Klasemen',
      'session.tab.players': 'Pemain',
      'session.tab.log': 'Log',
      'session.finish': 'Selesaikan & Simpan',
      'common.back': 'Kembali',
      'common.close': 'Tutup',
      'common.cancel': 'Batal',
      'common.save': 'Simpan',
      'common.delete': 'Hapus',
      'common.open': 'Buka',
      'setup.eyebrow': 'Pengaturan',
      'setup.heading': 'Buat Sesi Pertandingan',
      'setup.descLong': 'Americano, Mexicano, atau King of The Hill. Tanpa batas court, pemain bisa masuk/istirahat di tengah sesi.',
      'setup.sessionNamePh': 'Padel Jumat Malam',
      'setup.fmt.americano': 'Americano - rotasi partner/lawan',
      'setup.fmt.mixamericano': 'Mix Americano - partner wajib M + F',
      'setup.fmt.mexicano': 'Mexicano - pairing berdasarkan ranking',
      'setup.fmt.mixicano': 'Mixicano - Mexicano, partner wajib M + F',
      'setup.fmt.king': 'King of The Hill - naik/turun court',
      'setup.score.points': 'Poin',
      'setup.score.tennis': 'Tenis',
      'setup.tennis.race': 'Race to ...',
      'setup.tennis.bestof': 'Best of ...',
      'setup.tennis.targetAria': 'Jumlah game',
      'setup.courtNames': 'Nama court (opsional)',
      'setup.courtNamesHelp': 'Boleh diganti, misalnya Hitam / Biru / Pink. Kosongkan untuk memakai nama default.',
      'setup.rounds': 'Jumlah ronde',
      'setup.rounds.groupStage': 'Ronde / match grup',
      'setup.winnerGap': 'Jeda partner winner (Americano / Mix)',
      'setup.bracketType': 'Tipe bracket',
      'setup.formatFamily': 'Format permainan',
      'setup.formatVariant': 'Mode',
      'setup.roundScoring': 'Skor per ronde (opsional)',
      'setup.roundScoringHelp': 'Pisahkan dengan koma. Contoh double elimination: 21,21,15. Kosongkan untuk pakai default.',
      'setup.bracket.single': 'Single Elimination',
      'setup.bracket.double': 'Double Elimination',
      'setup.bracket.help': 'Single: kalah langsung keluar. Double: kalah turun ke lower bracket.',
      'setup.groupCount': 'Jumlah grup',
      'setup.groupCountHelp': 'Minimal 2 tim per grup.',
      'setup.groupAdvance': 'Lolos per grup',
      'setup.groupAdvanceHelp': 'Jumlah tim teratas per grup yang lolos ke fase knockout.',
      'setup.fmt.teamAmericano': 'Team Americano - tim tetap, rotasi lawan',
      'setup.fmt.teamKoth': 'Team KOTH - tim tetap naik/turun court',
      'setup.fmt.clubAmericano': 'Club Americano - antar club',
      'setup.fmt.clubTeamAmericano': 'Club Team Americano - tim club tetap',
      'setup.fmt.clubMexicano': 'Club Mexicano - antar club, ranking',
      'setup.fmt.clubCustom': 'Club Custom - aturan custom',
      'setup.fmt.knockout': 'Knockout - Single/Double Elimination',
      'setup.fmt.groupStageKo': 'Group Stage + Knockout - Round Robin grup, top maju Knockout',
      'setup.fmt.roundRobin': 'Round Robin - grup, semua lawan semua',
      'sync.warning.title': 'Login diperlukan untuk sinkron sesi',
      'sync.warning.desc': 'Bila tidak login, sesi hanya tersimpan di perangkat ini dan tidak bisa sinkron/live antar perangkat. Masuk akun agar sesi bisa dibagikan dan disimpan.',
      'sync.warning.login': 'Masuk',
      'sync.warning.later': 'Nanti saja',
      'setup.winnerGap.next': 'Ronde langsung berikutnya',
      'setup.winnerGap.after1': 'Setelah jeda 1 ronde',
      'setup.winnerGap.after2': 'Setelah jeda 2 ronde',
      'setup.winnerGap.after3': 'Setelah jeda 3 ronde',
      'setup.winnerGap.help': 'Pemenang court 1 & 2 saling tukar partner. 0 = ronde N+1, 1 = ronde N+2. Hanya berlaku saat ronde dibuat/disusun ulang setelah skor terisi (Tambah Ronde, tambah/istirahatkan pemain, dll). Jadwal yang sudah ada tidak berubah saat skor diinput.',
      'setup.mexicanoPairing': 'Pairing Mexicano / Mixicano',
      'setup.mexicanoPairing.smart': 'Smart (1&4, 2&3, etc)',
      'setup.mexicanoPairing.competitive': 'Competitive (1&3, 2&4, etc)',
      'setup.mexicanoPairing.help': 'Smart lebih seimbang. Competitive mempertahankan selisih ranking lebih tajam.',
      'setup.compensation': 'Poin kompensasi',
      'setup.compensation.on': 'Aktif',
      'setup.compensation.off': 'Nonaktif',
      'setup.compensation.help': 'Tambahkan poin kompensasi untuk pemain yang main lebih sedikit.',
      'setup.lateRule': 'Pemain terlambat',
      'setup.lateRule.off': 'Normal (seperti biasa)',
      'setup.lateRule.on': 'Dikejar sampai kurang 1 match',
      'setup.lateRule.share': 'Tidak dikejar (sesuai waktu datang)',
      'setup.lateRule.help': 'Berlaku untuk pemain yang diistirahatkan sebelum main pertamanya atau baru ditambahkan di tengah sesi, dan melewatkan lebih dari 1 ronde. Tidak dikejar: sejak datang ikut giliran biasa, match yang terlewat tidak diganti. Kedua aturan ini tanpa poin kompensasi.',
      'join.title': 'Aktifkan {name}',
      'join.desc': 'Ronde {n} belum selesai. Mau masuk kapan?',
      'join.replace': 'Menggantikan',
      'join.newMatch': 'Isi court kosong bersama {names}',
      'join.option': '{names} (sudah {n} match)',
      'join.this': 'Masuk Ronde {n} ini',
      'join.next': 'Mulai ronde berikutnya',
      'join.cancel': 'Batal',
      'join.changed': 'Ronde sudah berubah. Pilih lagi.',
      'join.doneThis': '{name} masuk di Ronde {n}{out}.',
      'join.doneOut': ', menggantikan {names}',
      'join.doneNext': '{name} aktif, ikut diundi mulai ronde berikutnya.',
      'setup.playersEyebrow': 'Pemain',
      'setup.playersTitle': 'Daftar Pemain',
      'setup.playerCountSuffix': 'pemain',
      'setup.playerNamePh': 'Nama pemain',
      'setup.playerGenderAria': 'Gender pemain',
      'setup.lockPair': 'Kunci Pasangan',
      'setup.choosePlayerA': 'Pilih pemain A...',
      'setup.choosePlayerB': 'Pilih pemain B...',
      'setup.releasePair': 'Lepas pasangan',
      'setup.reclub.placeholder': 'Tempel link ReClub: https://reclub.co/m/XXXXXX',
      'setup.reclub.aria': 'Link ReClub',
      'setup.reclub.importNames': 'Impor Nama',
      'setup.reclub.empty': 'Belum ada link ReClub. Impor hanya untuk sesi ini; sesi baru perlu tempel link baru.',
      'setup.playersHint': 'Minimal 4 pemain untuk mulai. Nama dari ReClub hanya dipakai untuk satu pertandingan ini. Format mix butuh minimal 2 M + 2 F.',
      'setup.fixedPartner': 'Fixed Partner',
      'setup.fixedPartnerDesc': 'Opsional. Pemain yang dipasangkan di sini akan selalu jadi partner di semua ronde. Lawan tetap berotasi.',
      'setup.pairPool': 'Pilih pool',
      'setup.pairPoolHelp': 'Pool manual: pasangan yang dipilih pool-nya ditempatkan lebih dulu. Pasangan "Auto" dibagi acak ke pool yang masih kosong supaya jumlah tim tiap pool seimbang.',
      'setup.addPair': 'Tambah',
      'setup.pairCount': '{n} pasangan',
      'setup.pairCountSuffix': 'pasangan',
      'setup.generate': 'Buat Pertandingan',
      'share.copied': 'Link disalin! Bagikan ke pemain.',
      'share.copyPrompt': 'Salin link ini:',
      'share.editCopied': 'Link edit disalin. Hanya bagikan ke co-host tepercaya.',
      'share.editCopyPrompt': 'Salin link edit ini:',
      'share.editNeedsLogin': 'Masuk dengan akun host utama dulu untuk membuat QR co-host.',
      'share.editRules': 'Link edit butuh Firebase Rules terbaru. Periksa CARA-SYNC-ONLINE.md.',
      'share.editInvalid': 'Link edit tidak valid atau sudah dicabut.',
      'qr.title': 'QR Co-Host',
      'qr.desc': 'Minta co-host memindai QR ini dengan kamera HP. Setelah terbuka, dia langsung bisa isi skor tanpa login.',
      'qr.loading': 'Menyiapkan QR...',
      'qr.alt': 'QR akses co-host',
      'qr.warn': 'Siapa pun yang memindai QR ini bisa mengubah skor. Untuk penonton, pakai Salin Link Skor.',
      'qr.copy': 'Salin link co-host',
      'share.editActive': 'Akses edit aktif. Kamu bisa input skor sesi ini.',
      'auth.anonymousFailed': 'Mode edit tanpa login belum aktif. Aktifkan Anonymous sign-in di Firebase Console.',
      'session.newConfirm': 'Mulai sesi baru? Sesi saat ini akan disimpan ke riwayat lalu dikosongkan.',
      'session.leaveConfirm': 'Keluar dari pertandingan ini dan kembali ke halaman utama?',
      'session.finished': 'Pertandingan selesai & disimpan ke riwayat.',
      'session.shareLive': 'Bagikan Link Live',
      'session.saveHistory': 'Simpan Riwayat',
      'session.finishMatch': 'Selesai Pertandingan',
      'session.editCourt': 'Ubah Court',
      'session.prevRound': 'Ronde Sebelumnya',
      'session.nextRound': 'Ronde Berikutnya',
      'session.addRound': 'Tambah Ronde',
      'session.inputScore': 'Input Skor',
      'session.round': 'Ronde',
      'session.round.total': 'Total {n} ronde',
      'leaderboard.eyebrow': 'Klasemen',
      'leaderboard.title': 'Leaderboard',
      'leaderboard.desc': 'Poin dihitung dari skor tim di setiap match. Jika aktif, kompensasi ditambahkan untuk pemain yang main lebih sedikit. Urutan juara mengikuti penentuan pemenang yang dipilih. W/L/D = win/lose/draw.',
      'leaderboard.tie.points': 'Tie-breaker: selisih poin -> jumlah wins -> head-to-head. Jika masih seri, posisi ditandai seri.',
      'leaderboard.tie.wins': 'Tie-breaker: selisih game -> head-to-head -> playoff / golden point.',
      'leaderboard.tie.sharedBadge': 'Seri',
      'leaderboard.tie.playoffBadge': 'Playoff / Golden Point',
      'leaderboard.tie.sharedHint': 'Masih seri setelah head-to-head. Posisi ditandai seri.',
      'leaderboard.tie.playoffHint': 'Masih seri setelah head-to-head. Tentukan juara lewat playoff / golden point.',
      'leaderboard.col.player': 'Pemain',
      'leaderboard.col.played': 'Main',
      'leaderboard.col.win': 'M',
      'leaderboard.col.draw': 'S',
      'leaderboard.col.lose': 'K',
      'leaderboard.col.pf': 'PF',
      'leaderboard.col.pa': 'PA',
      'leaderboard.col.diff': '+/-',
      'leaderboard.col.pts': 'Poin',
      'players.eyebrow': 'Manajemen',
      'players.title': 'Pemain Sesi',
      'players.desc': 'Tambah pemain baru atau istirahatkan pemain yang pulang kapan saja. Slot di ronde berjalan diganti dari pemain istirahat jika tersedia; ronde berikutnya yang masih kosong disusun ulang secara acak dan merata.',
      'players.namePlaceholder': 'Nama pemain baru',
      'players.newGenderAria': 'Gender pemain baru',
      'players.fixedEyebrow': 'Pasangan Tetap',
      'players.lateBadge': 'Terlambat',
      'players.clearLate': 'Bukan terlambat',
      'players.rename': 'Ganti Nama',
      'players.renamePrompt': 'Ganti nama {name} menjadi:',
      'players.renameScored': 'Skor yang sudah ada ikut pindah ke nama baru.',
      'players.renamed': '{old} diganti menjadi {name}.',
      'players.statPlay': 'Main',
      'players.statBye': 'Bye',
      'players.fixedDesc': 'Kunci pasangan kapan saja. Berlaku untuk ronde berikutnya di semua format.',
      'players.pairCount': '{n} pasangan',
      'players.pairCountSuffix': 'pasangan',
      'players.noCohost': 'Belum ada host tambahan.',
      'players.cohostManaged': 'Host tambahan diatur oleh host utama.',
      'players.editLinkDesc': 'Akses lewat QR hanya untuk input skor. Pengaturan court, pemain, dan sesi tetap milik host utama.',
      'players.shareEditLink': 'Tampilkan QR Co-Host',
      'players.hostFallback': 'Host tambahan',
      'players.hostLinked': 'Akun terhubung',
      'players.hostWaiting': 'Menunggu login dengan email ini',
      'players.matchUnit': 'match',
      'players.pointsUnit': 'poin',
      'players.notPlayed': 'Belum main',
      'players.active': 'Aktif',
      'players.resting': 'Istirahat',
      'players.rest': 'Istirahatkan',
      'players.activate': 'Aktifkan',
      'players.gender': 'Gender pemain',
      'players.selectPlaceholder': 'Pilih pemain...',
      'players.remove': 'Hapus',
      'players.accessEyebrow': 'Akses',
      'players.cohostTitle': 'Host Tambahan',
      'players.cohostDesc': 'Tambah akun lain (opsional) atau minta co-host memindai QR tanpa login. Host utama harus login untuk membuat QR.',
      'players.addHost': 'Tambah Host',
      'players.choosePlayerA': 'Pilih pemain A...',
      'players.choosePlayerB': 'Pilih pemain B...',
      'players.releasePair': 'Lepas pasangan',
      'session.stat.round': 'Ronde',
      'session.stat.courts': 'Court',
      'session.stat.active': 'Aktif',
      'session.mode.points': '{n} poin / match',
      'session.mode.tennis': 'Tenis {label}',
      'session.submeta.pairs': '{n} pasangan tetap',
      'session.submeta.winnerGap': 'Winner jeda {n} ronde',
      'session.submeta.players': '{n} pemain terdaftar',
      'session.submeta.host': 'Host utama',
      'session.submeta.cohost': 'Host tambahan',
      'session.submeta.editor': 'Editor link',
      'session.submeta.view': 'Mode lihat',
      'tennis.label.race': 'Race to {n} game',
      'tennis.label.bestof': 'Best of {n} game (menang {w})',
      'score.koTie': 'Skor seri. Knockout harus ada pemenang: mainkan golden point, lalu ubah skornya.',
      'score.hint.tennis.race': 'Isi skor game kedua sisi. Pemenang adalah yang pertama mencapai {n} game.',
      'score.hint.tennis.bestof': 'Isi satu sisi, sisi lawan otomatis jadi sisa {n} game.',
      'reclub.imported': '{n} nama diimpor dari ReClub.',
      'reclub.noneFound': 'Daftar nama tidak ditemukan di link tersebut.',
      'reclub.fetchFailed': 'Gagal mengambil halaman ReClub. Coba tombol Refresh.',
      'reclub.autoOn': 'Auto-refresh ReClub aktif.',
      'reclub.autoOff': 'Auto-refresh ReClub dimatikan.',
      'reclub.status.empty': 'Belum ada link ReClub. Impor hanya untuk sesi ini; sesi baru perlu tempel link baru.',
      'reclub.status.on': 'Auto-refresh aktif',
      'reclub.status.off': 'Auto-refresh mati',
      'reclub.status.updated': 'diperbarui {time}',
      'reclub.status.notYet': 'belum berhasil',
      'reclub.status.count': '{n} nama dari ReClub',
      'time.justNow': 'baru saja',
      'time.minAgo': '{n} menit lalu',
      'time.hourAgo': '{n} jam lalu',
      'footer.feedback': 'Kritik & saran:',
      'footer.support': 'Dukung Bergedel Score di Saweria',
      'footer.emailAria': 'Kirim email ke dannykhuangga@gmail.com',
      'footer.supportAria': 'Buka halaman dukungan Saweria'
    },
    en: {
      'format.americano.label': 'Americano',
      'format.americano.note': 'All players rotate partners and opponents. Each player earns points from their team score. Great for fair social play.',
      'format.mexicano.label': 'Mexicano',
      'format.mexicano.note': 'Early rounds are random until every player has points. Next rounds are paired by ranking: groups of 4 per court, then Smart (1&4 vs 2&3) or Competitive (1&3 vs 2&4). Court positions are shuffled.',
      'format.mixamericano.label': 'Mix Americano',
      'format.mixamericano.note': 'Americano with mandatory 1 man + 1 woman per team. Gender can be set manually or imported from a ReClub link. Rotation and winner cross-partner still apply.',
      'format.mixicano.label': 'Mixicano',
      'format.mixicano.note': 'Mixicano/Mexicano with mandatory 1 man + 1 woman per team. Grouping and opponents still follow ranking, but every pair is mixed.',
      'format.king.label': 'King of the Hill',
      'format.king.note': 'Winners move up a court, losers move down. Partners are reshuffled within each court every round. Great for competitive play.',
      'format.teamAmericano.label': 'Team Americano',
      'format.teamAmericano.note': 'Fixed teams rotate opponents. Each team keeps the same two players.',
      'format.teamKoth.label': 'Team KOTH',
      'format.teamKoth.note': 'Fixed teams move up/down courts like King of the Hill.',
      'format.clubAmericano.label': 'Club Americano',
      'format.clubAmericano.note': 'Club-based Americano. Players represent clubs and rotate partners/opponents.',
      'format.clubTeamAmericano.label': 'Club Team Americano',
      'format.clubTeamAmericano.note': 'Fixed club teams rotate opponents.',
      'format.clubMexicano.label': 'Club Mexicano',
      'format.clubMexicano.note': 'Club-based Mexicano with ranking-based pairing.',
      'format.clubCustom.label': 'Club Custom',
      'format.clubCustom.note': 'Flexible club format with custom rounds/scoring.',
      'format.knockout.label': 'Knockout',
      'format.knockout.note': 'Elimination bracket. Single: lose once and out. Double: losers drop to lower bracket.',
      'format.groupStageKo.label': 'Group Stage + Knockout',
      'format.groupStageKo.note': 'Round robin in groups; top teams advance to knockout.',
      'format.roundRobin.label': 'Round Robin',
      'format.roundRobin.note': 'Teams in each group play everyone. Group standings can feed knockout.',
      'nav.home': 'Home',
      'nav.create': 'New Session',
      'nav.history': 'History',
      'nav.profile': 'Profile',
      'nav.menu': 'Menu',
      'nav.aria': 'Main navigation',
      'menu.close': 'Close',
      'menu.share': 'Share',
      'menu.session': 'Session',
      'menu.other': 'Other',
      'menu.shareLive': 'Copy Score Link',
      'menu.shareEdit': 'Co-Host QR',
      'menu.lang': 'Language: switch to Indonesia',
      'menu.keepAwake': 'Keep screen on',
      'mobile.howScored': 'How it works',
      'mobile.stepSettings': '1. Settings',
      'mobile.stepPlayers': '2. Players',
      'mobile.next': 'Next: Add Players',
      'mobile.more': 'More settings',
      'mobile.less': 'Hide more settings',
      'mobile.newSession': 'Create New Session',
      'mobile.toggle': 'Expand or collapse',
      'mobile.activePlayers': '{n} active',
      'account.changeName': 'Change Display Name',
      'account.changePassword': 'Change Password',
      'account.createPassword': 'Create Password',
      'account.currentPassword': 'Current password',
      'account.newPassword': 'New password (at least 6 characters)',
      'account.repeatPassword': 'Repeat new password',
      'account.savePassword': 'Save Password',
      'account.forgotPassword': 'Forgot password? Email me a reset link',
      'account.googleOnly': 'This account signs in with Google. Create a password to also sign in with your email.',
      'account.pwFill': 'Fill in all password fields first.',
      'account.pwShort': 'The new password needs at least 6 characters.',
      'account.pwMismatch': 'The new passwords do not match.',
      'account.pwSaving': 'Saving password...',
      'account.pwSaved': 'Password saved.',
      'account.pwWrong': 'The current password is wrong.',
      'account.pwRelogin': 'For security, sign out and sign in again, then retry.',
      'account.resetSent': 'A password reset link was sent to {email}. Check your spam folder too.',
      'pm.eyebrow': 'Player stats',
      'pm.played': 'Played',
      'pm.win': 'Won',
      'pm.lose': 'Lost',
      'pm.draw': 'Draw',
      'pm.pending': 'No score yet',
      'pm.rest': 'Resting',
      'pm.empty': 'No matches yet.',
      'pm.open': 'See all matches of {name}',
      'pm.winRate': 'Win Rate',
      'pm.rank': 'Rank',
      'pm.rankPool': 'Rank in Pool {pool}',
      'pm.totalPoints': 'Total Points',
      'pm.diff': 'Point Diff',
      'pm.comp': 'Compensation Points',
      'pm.scoreTitle': 'Score Statistics',
      'pm.scored': 'Scored / avg',
      'pm.conceded': 'Conceded / avg',
      'pm.pairTitle': 'Partners & Opponents',
      'pm.toughest': 'Toughest Opponent',
      'pm.faced': 'faced {n}x, {w} won, {l} lost',
      'pm.facedDraw': ', {d} drawn',
      'pm.wrVs': 'win rate vs',
      'pm.toughestNote': 'Based on opponents faced more than once.',
      'pm.paired': 'Most Paired',
      'pm.opposed': 'Most Opposed',
      'pm.pairedDesc': 'All partners of {name}',
      'pm.opposedDesc': 'All opponents of {name}',
      'pm.more': '+{n} more',
      'pm.allOnce': '{n} people, once each',
      'pm.times': '{n}x',
      'pm.none': 'None yet',
      'pm.details': 'View details',
      'pm.colName': 'Name',
      'pm.historyTitle': 'Matches ({n})',
      'pm.form': 'Results in order: {list}',
      'leaderboard.tapHint': 'Tap a name to see player stats.',
      'leaderboard.missing': '{n} matches have no score yet, so their players\' match counts are incomplete: {list}.',
      'leaderboard.missingItem': 'Round {round} {court}',
      'lang.switch': 'ID',
      'lang.switchAria': 'Switch language to Indonesian',
      'brand.kicker': 'Padel Scoring',
      'btn.install': 'Install App',
      'btn.spin': 'Spin Wheel',
      'btn.exit': 'Exit',
      'btn.share': 'Copy Link',
      'btn.shareEdit': 'Co-Host QR',
      'btn.newSession': 'New Session',
      'btn.account.login': 'Sign In',
      'btn.account.account': 'Account',
      'account.manageTitle': 'Manage profile',
      'account.loginTitle': 'Sign in or create an account',
      'account.loggedInAs': 'Signed in as {email}',
      'btn.account.guest': 'Guest',
      'account.profileTitle': 'My Profile',
      'account.displayName': 'Display name',
      'account.displayNamePh': 'Name shown in sessions',
      'account.saveName': 'Save Name',
      'account.nameEmpty': 'Name cannot be empty.',
      'account.nameSaving': 'Saving name...',
      'account.nameSaved': 'Display name saved.',
      'account.nameFailed': 'Failed to save name: {msg}',
      'account.nameLoginRequired': 'Sign in first to change your display name.',
      'account.manage': 'Sessions & History',
      'account.guestMode': 'Guest mode. Sign in to save sessions to your account.',
      'home.eyebrow': 'Community',
      'home.title': 'Profiles & History',
      'home.subtitle.default': 'Sign in to save your profile and match history. History from this device still appears here.',
      'home.subtitle.user': '{name}\'s profile and match history summary.',
      'home.history': 'My History',
      'home.login': 'Sign In / Sign Up',
      'home.playersEyebrow': 'Players',
      'home.playersTitle': 'Player Profiles',
      'home.profilesCount': 'profiles',
      'home.noAccount.title': 'Not signed in',
      'home.noAccount.desc': 'Sign in with Google or email so matches you play, host, and co-host are saved to this profile.',
      'home.noProfiles': 'No profiles yet. After match history exists, player profiles will appear here.',
      'profile.badge.me': 'You',
      'profile.badge.account': 'Account',
      'profile.badge.host': 'Host',
      'profile.badge.cohost': 'Co-host',
      'profile.stat.sessions': 'Sessions',
      'profile.stat.matches': 'Matches',
      'profile.stat.hosted': 'Hosted',
      'profile.meta.wld': 'W/L/D {w}/{l}/{d}',
      'profile.meta.cohosted': '{n}x co-host',
      'profile.recent': 'Recent History',
      'profile.noHistory': 'No match history saved yet.',
      'profile.stat.sessionsJoined': 'Sessions joined',
      'profile.stat.matchesPlayed': 'Matches played',
      'history.matchFallback': 'Match',
      'role.host': 'Main host',
      'role.cohost': 'Co-host',
      'role.editor': 'Editor',
      'role.player': 'Player',
      'setup.title': 'Create New Session',
      'setup.desc': 'Choose a format, add players, then start the match.',
      'setup.sessionName': 'Session name',
      'setup.format': 'Game format',
      'setup.scoreMode': 'Score mode',
      'setup.rankingMode': 'Winner determination',
      'setup.ranking.points': 'By points',
      'setup.ranking.wins': 'By wins',
      'setup.ranking.points.help': 'By points: points -> point difference -> wins -> head-to-head. If still tied, the position is marked tied.',
      'setup.ranking.wins.help': 'By wins: wins -> game difference -> head-to-head -> playoff / golden point.',
      'setup.pointsPerMatch': 'Points per match',
      'setup.tennisFormat': 'Tennis format',
      'setup.courts': 'Number of courts',
      'setup.reclub.label': 'ReClub link (optional, auto-import names)',
      'setup.reclub.hint': 'Paste a ReClub link, then click Import. For a new match, the link must be pasted again.',
      'setup.reclub.import': 'Import',
      'setup.reclub.refresh': 'Refresh',
      'setup.reclub.auto': 'Auto-refresh',
      'setup.players': 'Players',
      'setup.addPlayer': 'Add',
      'setup.start': 'Start Session',
      'setup.minPlayers': 'Minimum 4 players for 1 court, or add more as needed.',
      'setup.pairTitle': 'Fixed Pairs (optional)',
      'setup.pairDesc': 'Lock certain pairs so they always play together.',
      'setup.pairAdd': 'Add Pair',
      'session.shareHint': 'Share this link with all players so they can enter scores.',
      'session.copyLink': 'Copy Link',
      'session.leave': 'Exit to Home',
      'session.tab.matches': 'Matches',
      'session.tab.standings': 'Standings',
      'session.tab.players': 'Players',
      'session.tab.log': 'Log',
      'session.finish': 'Finish & Save',
      'common.back': 'Back',
      'common.close': 'Close',
      'common.cancel': 'Cancel',
      'common.save': 'Save',
      'common.delete': 'Delete',
      'common.open': 'Open',
      'setup.eyebrow': 'Settings',
      'setup.heading': 'Create Match Session',
      'setup.descLong': 'Americano, Mexicano, or King of The Hill. Unlimited courts, players can join/rest mid-session.',
      'setup.sessionNamePh': 'Friday Night Padel',
      'setup.fmt.americano': 'Americano - rotate partners/opponents',
      'setup.fmt.mixamericano': 'Mix Americano - mandatory M + F partner',
      'setup.fmt.mexicano': 'Mexicano - pairing by ranking',
      'setup.fmt.mixicano': 'Mixicano - Mexicano, mandatory M + F partner',
      'setup.fmt.king': 'King of The Hill - move up/down courts',
      'setup.score.points': 'Points',
      'setup.score.tennis': 'Tennis',
      'setup.tennis.race': 'Race to ...',
      'setup.tennis.bestof': 'Best of ...',
      'setup.tennis.targetAria': 'Number of games',
      'setup.courtNames': 'Court names (optional)',
      'setup.courtNamesHelp': 'You can rename them, e.g. Black / Blue / Pink. Leave blank for default names.',
      'setup.rounds': 'Number of rounds',
      'setup.rounds.groupStage': 'Group stage rounds/matches',
      'setup.winnerGap': 'Winner partner gap (Americano / Mix)',
      'setup.bracketType': 'Bracket type',
      'setup.formatFamily': 'Format family',
      'setup.formatVariant': 'Mode',
      'setup.roundScoring': 'Per-round scoring (optional)',
      'setup.roundScoringHelp': 'Comma-separated. Example for double elimination: 21,21,15. Leave empty for default.',
      'setup.bracket.single': 'Single Elimination',
      'setup.bracket.double': 'Double Elimination',
      'setup.bracket.help': 'Single: lose once and out. Double: losers drop to lower bracket.',
      'setup.groupCount': 'Number of groups',
      'setup.groupCountHelp': 'Minimum 2 teams per group.',
      'setup.groupAdvance': 'Advance per group',
      'setup.groupAdvanceHelp': 'Top teams per group advancing to knockout stage.',
      'setup.fmt.teamAmericano': 'Team Americano - fixed teams, rotate opponents',
      'setup.fmt.teamKoth': 'Team KOTH - fixed teams move up/down courts',
      'setup.fmt.clubAmericano': 'Club Americano - club vs club',
      'setup.fmt.clubTeamAmericano': 'Club Team Americano - fixed club teams',
      'setup.fmt.clubMexicano': 'Club Mexicano - club ranking',
      'setup.fmt.clubCustom': 'Club Custom - custom rules',
      'setup.fmt.knockout': 'Knockout - Single/Double Elimination',
      'setup.fmt.groupStageKo': 'Group Stage + Knockout - group round robin, top advance to Knockout',
      'setup.fmt.roundRobin': 'Round Robin - groups, everyone plays everyone',
      'sync.warning.title': 'Sign in required for session sync',
      'sync.warning.desc': 'If you do not sign in, this session stays on this device only and cannot sync/live across devices.',
      'sync.warning.login': 'Sign In',
      'sync.warning.later': 'Later',
      'setup.winnerGap.next': 'Next round immediately',
      'setup.winnerGap.after1': 'After 1 round gap',
      'setup.winnerGap.after2': 'After 2 round gap',
      'setup.winnerGap.after3': 'After 3 round gap',
      'setup.winnerGap.help': 'Winners of courts 1 & 2 swap partners. 0 = round N+1, 1 = round N+2. Only applies when rounds are created/rebuilt after scores exist (Add Round, add/rest player, etc). Existing rounds never change when scores are entered.',
      'setup.mexicanoPairing': 'Mexicano / Mixicano pairing',
      'setup.mexicanoPairing.smart': 'Smart (1&4, 2&3, etc)',
      'setup.mexicanoPairing.competitive': 'Competitive (1&3, 2&4, etc)',
      'setup.mexicanoPairing.help': 'Smart is more balanced. Competitive keeps ranking gaps sharper.',
      'setup.compensation': 'Compensation points',
      'setup.compensation.on': 'Enabled',
      'setup.compensation.off': 'Disabled',
      'setup.compensation.help': 'Add compensation points for players who played fewer matches.',
      'setup.lateRule': 'Late players',
      'setup.lateRule.off': 'Normal (as usual)',
      'setup.lateRule.on': 'Catch up to 1 match fewer',
      'setup.lateRule.share': 'No catch-up (based on arrival)',
      'setup.lateRule.help': 'Applies to players rested before their first match or added mid-session who missed more than 1 round. No catch-up: they take normal turns from arrival and missed matches are not made up. Both rules give no compensation points.',
      'join.title': 'Activate {name}',
      'join.desc': 'Round {n} is not finished yet. When should they join?',
      'join.replace': 'Replacing',
      'join.newMatch': 'Fill the free court with {names}',
      'join.option': '{names} (played {n})',
      'join.this': 'Join Round {n} now',
      'join.next': 'From the next round',
      'join.cancel': 'Cancel',
      'join.changed': 'The round has changed. Choose again.',
      'join.doneThis': '{name} joins Round {n}{out}.',
      'join.doneOut': ', replacing {names}',
      'join.doneNext': '{name} is active and takes turns from the next round.',
      'setup.playersEyebrow': 'Players',
      'setup.playersTitle': 'Player List',
      'setup.playerCountSuffix': 'players',
      'setup.playerNamePh': 'Player name',
      'setup.playerGenderAria': 'Player gender',
      'setup.lockPair': 'Lock Pair',
      'setup.choosePlayerA': 'Choose player A...',
      'setup.choosePlayerB': 'Choose player B...',
      'setup.releasePair': 'Release pair',
      'setup.reclub.placeholder': 'Paste ReClub link: https://reclub.co/m/XXXXXX',
      'setup.reclub.aria': 'ReClub link',
      'setup.reclub.importNames': 'Import Names',
      'setup.reclub.empty': 'No ReClub link yet. Import is only for this session; a new match needs a new link.',
      'setup.playersHint': 'Minimum 4 players to start. ReClub names are used only for this match. Mix formats need at least 2 M + 2 F.',
      'setup.fixedPartner': 'Fixed Partner',
      'setup.fixedPartnerDesc': 'Optional. Paired players will always be partners in every round. Opponents still rotate.',
      'setup.pairPool': 'Choose pool',
      'setup.pairPoolHelp': 'Manual pools: pairs with a chosen pool are placed first. "Auto" pairs are spread randomly over the remaining slots so every pool stays balanced.',
      'setup.addPair': 'Add',
      'setup.pairCount': '{n} pairs',
      'setup.pairCountSuffix': 'pairs',
      'setup.generate': 'Generate Matches',
      'share.copied': 'Link copied! Share it with players.',
      'share.copyPrompt': 'Copy this link:',
      'share.editCopied': 'Edit link copied. Only share it with trusted co-hosts.',
      'share.editCopyPrompt': 'Copy this edit link:',
      'share.editNeedsLogin': 'Sign in with the main host account first to create a co-host QR.',
      'share.editRules': 'Edit links need the latest Firebase Rules. Check CARA-SYNC-ONLINE.md.',
      'share.editInvalid': 'This edit link is invalid or has been revoked.',
      'qr.title': 'Co-Host QR',
      'qr.desc': 'Ask your co-host to scan this QR with their phone camera. Once it opens, they can enter scores without signing in.',
      'qr.loading': 'Preparing QR...',
      'qr.alt': 'Co-host access QR',
      'qr.warn': 'Anyone who scans this QR can change scores. For viewers, use Copy Score Link.',
      'qr.copy': 'Copy co-host link',
      'share.editActive': 'Edit access is active. You can enter scores for this session.',
      'auth.anonymousFailed': 'No-login edit mode is not active. Enable Anonymous sign-in in the Firebase Console.',
      'session.newConfirm': 'Start a new session? The current session will be saved to history, then cleared.',
      'session.leaveConfirm': 'Leave this match and return to the home page?',
      'session.finished': 'Match finished and saved to history.',
      'session.shareLive': 'Share Live Link',
      'session.saveHistory': 'Save History',
      'session.finishMatch': 'Finish Match',
      'session.editCourt': 'Edit Courts',
      'session.prevRound': 'Previous Round',
      'session.nextRound': 'Next Round',
      'session.addRound': 'Add Round',
      'session.inputScore': 'Enter Scores',
      'session.round': 'Round',
      'session.round.total': 'Total {n} rounds',
      'leaderboard.eyebrow': 'Standings',
      'leaderboard.title': 'Leaderboard',
      'leaderboard.desc': 'Points are calculated from team scores in each match. If enabled, compensation is added for players who played fewer matches. Ranking follows the selected winner determination. W/L/D = win/lose/draw.',
      'leaderboard.tie.points': 'Tie-breaker: point difference -> wins -> head-to-head. If still tied, the position is marked tied.',
      'leaderboard.tie.wins': 'Tie-breaker: game difference -> head-to-head -> playoff / golden point.',
      'leaderboard.tie.sharedBadge': 'Tied',
      'leaderboard.tie.playoffBadge': 'Playoff / Golden Point',
      'leaderboard.tie.sharedHint': 'Still tied after head-to-head. Position is marked tied.',
      'leaderboard.tie.playoffHint': 'Still tied after head-to-head. Decide the winner with a playoff / golden point.',
      'leaderboard.col.player': 'Player',
      'leaderboard.col.played': 'Pld',
      'leaderboard.col.win': 'W',
      'leaderboard.col.draw': 'D',
      'leaderboard.col.lose': 'L',
      'leaderboard.col.pf': 'PF',
      'leaderboard.col.pa': 'PA',
      'leaderboard.col.diff': '+/-',
      'leaderboard.col.pts': 'Pts',
      'players.eyebrow': 'Management',
      'players.title': 'Session Players',
      'players.desc': 'Add new players or rest players who leave at any time. Slots in the current round are filled from resting players when available; upcoming empty rounds are reshuffled evenly.',
      'players.namePlaceholder': 'New player name',
      'players.newGenderAria': 'New player gender',
      'players.fixedEyebrow': 'Fixed Partners',
      'players.lateBadge': 'Late',
      'players.clearLate': 'Not late',
      'players.rename': 'Rename',
      'players.renamePrompt': 'Rename {name} to:',
      'players.renameScored': 'Existing scores move to the new name.',
      'players.renamed': '{old} renamed to {name}.',
      'players.statPlay': 'Played',
      'players.statBye': 'Bye',
      'players.fixedDesc': 'Lock a pair anytime. Applies to the next round in all formats.',
      'players.pairCount': '{n} pairs',
      'players.pairCountSuffix': 'pairs',
      'players.noCohost': 'No additional hosts yet.',
      'players.cohostManaged': 'Additional hosts are managed by the main host.',
      'players.editLinkDesc': 'QR access is only for entering scores. Court, player, and session settings stay with the main host.',
      'players.shareEditLink': 'Show Co-Host QR',
      'players.hostFallback': 'Additional host',
      'players.hostLinked': 'Account linked',
      'players.hostWaiting': 'Waiting for sign-in with this email',
      'players.matchUnit': 'matches',
      'players.pointsUnit': 'points',
      'players.notPlayed': 'Not played yet',
      'players.active': 'Active',
      'players.resting': 'Resting',
      'players.rest': 'Rest',
      'players.activate': 'Activate',
      'players.gender': 'Player gender',
      'players.selectPlaceholder': 'Choose player...',
      'players.remove': 'Remove',
      'players.accessEyebrow': 'Access',
      'players.cohostTitle': 'Additional Hosts',
      'players.cohostDesc': 'Add another account (optional) or let co-hosts scan a QR without login. The main host must be signed in to create the QR.',
      'players.addHost': 'Add Host',
      'players.choosePlayerA': 'Choose player A...',
      'players.choosePlayerB': 'Choose player B...',
      'players.releasePair': 'Release pair',
      'session.stat.round': 'Round',
      'session.stat.courts': 'Courts',
      'session.stat.active': 'Active',
      'session.mode.points': '{n} points / match',
      'session.mode.tennis': 'Tennis {label}',
      'session.submeta.pairs': '{n} fixed pairs',
      'session.submeta.winnerGap': 'Winner gap {n} rounds',
      'session.submeta.players': '{n} players registered',
      'session.submeta.host': 'Main host',
      'session.submeta.cohost': 'Additional host',
      'session.submeta.editor': 'Link editor',
      'session.submeta.view': 'View mode',
      'tennis.label.race': 'Race to {n} games',
      'tennis.label.bestof': 'Best of {n} games (win {w})',
      'score.koTie': 'Tied score. Knockout needs a winner: play a golden point, then update the score.',
      'score.hint.tennis.race': 'Enter both sides. The winner is the first to reach {n} games.',
      'score.hint.tennis.bestof': 'Enter one side; the other is filled automatically to the remaining {n} games.',
      'reclub.imported': '{n} names imported from ReClub.',
      'reclub.noneFound': 'No player names found in that link.',
      'reclub.fetchFailed': 'Could not fetch the ReClub page. Try Refresh.',
      'reclub.autoOn': 'ReClub auto-refresh enabled.',
      'reclub.autoOff': 'ReClub auto-refresh disabled.',
      'reclub.status.empty': 'No ReClub link yet. Import is only for this session; a new match needs a new link.',
      'reclub.status.on': 'Auto-refresh on',
      'reclub.status.off': 'Auto-refresh off',
      'reclub.status.updated': 'updated {time}',
      'reclub.status.notYet': 'not yet successful',
      'reclub.status.count': '{n} names from ReClub',
      'time.justNow': 'just now',
      'time.minAgo': '{n} min ago',
      'time.hourAgo': '{n} hr ago',
      'footer.feedback': 'Feedback:',
      'footer.support': 'Support Bergedel Score on Saweria',
      'footer.emailAria': 'Email dannykhuangga@gmail.com',
      'footer.supportAria': 'Open the Saweria support page'
    }
  };
  let currentLang = (() => {
    try { const v = localStorage.getItem(LANG_KEY); return v === 'en' ? 'en' : 'id'; } catch { return 'id'; }
  })();
  function t(key, vars) {
    const dict = I18N[currentLang] || I18N.id;
    let out = dict[key] ?? I18N.id[key] ?? key;
    if (vars && typeof out === 'string') {
      for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
    }
    return out;
  }
  function applyStaticI18n() {
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'id';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.setAttribute('title', t(key));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });
    const langBtn = $('btn-lang-toggle');
    if (langBtn) {
      langBtn.textContent = t('lang.switch');
      langBtn.setAttribute('aria-label', t('lang.switchAria'));
      langBtn.title = t('lang.switchAria');
    }
  }
  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    try { localStorage.setItem(LANG_KEY, currentLang); } catch {}
    applyStaticI18n();
    renderAccountUI();
    render();
  }
  const FORMATS = {
    americano: { get label() { return t('format.americano.label'); }, get note() { return t('format.americano.note'); } },
    mexicano: { get label() { return t('format.mexicano.label'); }, get note() { return t('format.mexicano.note'); } },
    mixamericano: { get label() { return t('format.mixamericano.label'); }, get note() { return t('format.mixamericano.note'); } },
    mixicano: { get label() { return t('format.mixicano.label'); }, get note() { return t('format.mixicano.note'); } },
    king: { get label() { return t('format.king.label'); }, get note() { return t('format.king.note'); } },
    'team-americano': { get label() { return t('format.teamAmericano.label'); }, get note() { return t('format.teamAmericano.note'); } },
    'team-koth': { get label() { return t('format.teamKoth.label'); }, get note() { return t('format.teamKoth.note'); } },
    'club-americano': { get label() { return t('format.clubAmericano.label'); }, get note() { return t('format.clubAmericano.note'); } },
    'club-team-americano': { get label() { return t('format.clubTeamAmericano.label'); }, get note() { return t('format.clubTeamAmericano.note'); } },
    'club-mexicano': { get label() { return t('format.clubMexicano.label'); }, get note() { return t('format.clubMexicano.note'); } },
    'club-custom': { get label() { return t('format.clubCustom.label'); }, get note() { return t('format.clubCustom.note'); } },
    knockout: { get label() { return t('format.knockout.label'); }, get note() { return t('format.knockout.note'); } },
    'group-stage-ko': { get label() { return t('format.groupStageKo.label'); }, get note() { return t('format.groupStageKo.note'); } }

  };

  const isAmericanoFamily = (fmt) => ['americano','mixamericano','club-americano','club-custom'].includes(fmt);
  const isMexicanoFamily = (fmt) => ['mexicano','mixicano','club-mexicano'].includes(fmt);
  const isKothFamily = (fmt) => fmt === 'king';
  const isBracketFamily = (fmt) => fmt === 'knockout' || fmt === 'group-stage-ko';
  const isTeamFormat = (fmt) => ['club-americano','club-mexicano','knockout','group-stage-ko','club-custom'].includes(fmt);
  const isClubFormat = (fmt) => String(fmt || '').startsWith('club-');
  const isMixedFormat = (fmt) => fmt === 'mixamericano' || fmt === 'mixicano';
  const usesTeams = (session) => isTeamFormat(session?.format || session);
  const formatCategory = (fmt) => isAmericanoFamily(fmt) ? 'Americano' : isMexicanoFamily(fmt) ? 'Mexicano' : isKothFamily(fmt) ? 'KOTH' : isBracketFamily(fmt) ? 'Bracket & Groups' : 'Other';
  const modeIsMixed = (mode) => typeof mode === 'string' && mode.endsWith('-mixed');
  const modeBase = (mode) => String(mode || '').replace(/-mixed$/, '');
  const formatMode = (session, base) => (isMixedFormat(session?.format) ? `${base}-mixed` : base);

  function normalizeGender(value) {
    const g = String(value || '').trim().toUpperCase();
    if (g === 'M' || g === 'MALE' || g === 'PRIA' || g === 'LAKI-LAKI') return 'M';
    if (g === 'F' || g === 'FEMALE' || g === 'WANITA' || g === 'PEREMPUAN') return 'F';
    return '';
  }

  function genderMapFor(session) {
    const map = new Map();
    for (const p of (session?.players || [])) map.set(p.id, normalizeGender(p.gender));
    return map;
  }

  function teamIsMixed(genderMap, ids) {
    if (!Array.isArray(ids) || ids.length !== 2) return false;
    const a = genderMap?.get(ids[0]);
    const b = genderMap?.get(ids[1]);
    return (a === 'M' && b === 'F') || (a === 'F' && b === 'M');
  }

  function quadIsPairable(genderMap, ids) {
    if (!Array.isArray(ids) || ids.length !== 4) return false;
    const genders = ids.map(id => genderMap?.get(id));
    return genders.filter(g => g === 'M').length === 2 && genders.filter(g => g === 'F').length === 2;
  }

  function setupGenderKey(name) { return String(name || '').trim().toLowerCase(); }
  function getSetupGenders() { return (state._setupGenders && typeof state._setupGenders === 'object') ? state._setupGenders : {}; }
  function setSetupGenders(map) { state._setupGenders = map || {}; }
  function getSetupGender(name) { return normalizeGender(getSetupGenders()[setupGenderKey(name)]); }
  function setSetupGender(name, gender) {
    const key = setupGenderKey(name);
    if (!key) return;
    const map = getSetupGenders();
    const g = normalizeGender(gender);
    if (g) map[key] = g;
    else delete map[key];
    setSetupGenders(map);
  }
  function removeSetupGender(name) {
    const map = getSetupGenders();
    delete map[setupGenderKey(name)];
    setSetupGenders(map);
  }

  const $ = (id) => document.getElementById(id);
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const LOCAL_OWNER_KEY = 'bergedel-score-local-owner';
  const LOCAL_OWNER_ID = (() => {
    try {
      let id = localStorage.getItem(LOCAL_OWNER_KEY);
      if (!id) { id = uid(); localStorage.setItem(LOCAL_OWNER_KEY, id); }
      return id;
    } catch { return uid(); }
  })();
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  let state = loadState();
  let toastTimer;
  let wheelRotation = 0;
  let spinAnim = null;
  let spinning = false;
  let sync = { app: null, db: null, auth: null, authUnsub: null, personalRef: null, historyRef: null, profilesRef: null, ref: null, sessionId: null, authUid: null, enabled: false, applyingRemote: false, ready: false, autoRestoreFor: null, selfTokens: new Set(), base: null, pendingWrites: 0, heldScores: new Set(), pendingEditKey: null, anonAuthRequested: false, editKeyTried: null, editRulesWarned: false };
  let currentUser = null;
  let mySessions = [];
  let myHistory = [];
  let publicProfiles = [];
  let currentHistoryId = null;
  let reclubInflight = new Map();
  let reclubBusy = false;
  let reclubUrlTimer = null;

  function emptySpin() { return { names: [], history: [] }; }
  function defaultReclubInfo() {
    return { url: '', target: '', auto: true, ignored: [], seen: [], lastAt: 0, count: 0 };
  }

  function defaultState() {
    return {
      version: 1,
      _draftScope: DRAFT_SCOPE_VERSION,
      session: null,
      spin: emptySpin(),
      ui: { tab: 'matches', viewingRound: 0, swapOpen: null, swapPlayer: null, spinOpen: false }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1) return defaultState();
      const merged = { ...defaultState(), ...parsed, ui: { ...defaultState().ui, ...(parsed.ui || {}) } };
      // Versi lama menyimpan daftar pemain + link ReClub selamanya. Bersihkan
      // sekali saat upgrade supaya nama ReClub tidak menempel ke sesi berikutnya.
      if (merged._draftScope !== DRAFT_SCOPE_VERSION) {
        merged._setupPlayers = [];
        merged._setupPairs = [];
        merged._setupGenders = {};
        merged._reclub = defaultReclubInfo();
        merged._draftScope = DRAFT_SCOPE_VERSION;
      }
      if (merged.session) {
        normalizeSession(merged.session);
        merged.session.rankingMode = merged.session.rankingMode === 'wins' ? 'wins' : 'points';
        merged.session.compensationEnabled = merged.session.compensationEnabled !== false;
        merged.session.lateRule = ['noCompFewer', 'noCatchUp'].includes(merged.session.lateRule) ? merged.session.lateRule : 'normal';
        merged.session.mexicanoPairing = merged.session.mexicanoPairing === 'competitive' ? 'competitive' : 'smart';
        if (Array.isArray(merged.session.players)) {
          merged.session.players = merged.session.players.map(p => ({ ...p, lateArrived: !!p.lateArrived }));
        }
      }
      return merged;
    } catch {
      return defaultState();
    }
  }

  // Perubahan tampilan (tab, ronde yang dilihat, panel ganti pemain) cukup disimpan di
  // HP ini. Dulu ikut mengirim seluruh sesi, sehingga HP yang sinyalnya telat bisa
  // menimpa skor yang baru diisi dari HP lain.
  function saveLocal() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

  function saveState(opts) {
    if (state.session && !state.session.sharedId && currentUser) {
      state.session.sharedId = 'me_' + currentUser.uid.slice(0, 6) + '_' + uid();
    }
    // Jangan pernah mengklaim sesi yang dibuat perangkat lain (punya creatorToken)
    // hanya karena peserta sedang login.
    if (state.session && isSignedInUser() && !state.session.ownerUid && !state.session.creatorToken &&
        !sync.sessionId && !state.session.sharedId) {
      state.session.ownerUid = currentUser.uid;
      state.session.ownerEmail = currentUser.email || currentUser.displayName || '';
    }
    if (state.session && !Array.isArray(state.session.coHosts)) state.session.coHosts = [];
    if (state.session && currentUser) {
      const hostUids = {};
      if (state.session.ownerUid) hostUids[state.session.ownerUid] = true;
      getCoHosts(state.session).forEach(c => { if (c?.uid) hostUids[c.uid] = true; });
      state.session.hostUids = hostUids;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (state.session && currentUser && state.session.sharedId && !sync.sessionId) {
      sync.sessionId = state.session.sharedId;
      subscribeSession(state.session.sharedId);
    }
    pushSession(opts);
    pushPersonal();
  }

  function loadSpin() {
    try {
      const raw = JSON.parse(localStorage.getItem(SPIN_KEY) || 'null');
      const names = Array.isArray(raw?.names)
        ? raw.names.map(n => String(n).slice(0, 32)).filter(Boolean).slice(0, SPIN_MAX)
        : [];
      const history = Array.isArray(raw?.history) ? raw.history.slice(0, 8) : [];
      return { names, history };
    } catch {
      return emptySpin();
    }
  }

  function saveSpin(push = true) {
    localStorage.setItem(SPIN_KEY, JSON.stringify(state.spin));
    if (push) { pushSession(); pushPersonal(); pushPersonalSpin(); }
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function getSession() { return state.session; }
  function isAnonymousUser() { return !!currentUser?.isAnonymous; }
  function isSignedInUser() { return !!currentUser && !currentUser.isAnonymous; }
  function activePlayers(session = getSession()) { return (session.players || []).filter(p => p.active); }
  function allPlayers(session = getSession()) { return session.players || []; }
  function playerById(session, id) { return (session.players || []).find(p => p.id === id); }
  function activeEntities(session = getSession()) { return usesTeams(session) ? activeTeams(session) : activePlayers(session); }
  function entityLabel(session) { return usesTeams(session) ? 'tim' : 'pemain'; }

  // ---------- Fixed Partner ----------
  function getFixedPairs(session) { return Array.isArray(session.fixedPairs) ? session.fixedPairs : []; }

  function getCoHosts(session) { return Array.isArray(session.coHosts) ? session.coHosts : []; }
  function isSessionOwner(session) {
    if (!session) return false;
    if (session.creatorToken && session.creatorToken === LOCAL_OWNER_ID) return true;
    const ownerless = !session.ownerUid && !session.ownerEmail && !session.creatorToken;
    const purelyLocal = ownerless && !sync.sessionId && !session.sharedId;
    if (!currentUser) return purelyLocal; // only a local, never-shared legacy session
    if (session.ownerUid) return session.ownerUid === currentUser.uid;
    if (session.ownerEmail) return String(session.ownerEmail).trim().toLowerCase() === String(currentUser.email || '').trim().toLowerCase();
    return purelyLocal;
  }
  function isLinkEditor(session) {
    return !!session && !!currentUser && !isSessionOwner(session) &&
      state._editorGrantSession === session.sharedId &&
      state._editorGrantUid === currentUser.uid;
  }
  function canManageCoHosts(session) { return isSessionOwner(session); }
  function isCoHost(session) {
    if (!currentUser || !session) return false;
    if (isSessionOwner(session)) return true;
    if (isLinkEditor(session)) return true;
    const email = (currentUser.email || '').trim().toLowerCase();
    return getCoHosts(session).some(c =>
      (c?.uid && c.uid === currentUser.uid) ||
      (c?.email && String(c.email).trim().toLowerCase() === email && !!email)
    );
  }
  function canEditSession(session = getSession()) {
    return !!session && (isSessionOwner(session) || isCoHost(session));
  }
  function requireEditor() {
    if (canEditSession()) return true;
    toast('Hanya host utama atau host tambahan yang bisa mengubah pertandingan.');
    return false;
  }
  function requireOwner() {
    if (getSession() && isSessionOwner(getSession())) return true;
    toast('Hanya host utama yang bisa mengubah pengaturan ini.');
    return false;
  }

  function syncCoHostUid() {
    const session = getSession();
    if (!session || !currentUser) return false;
    const email = String(currentUser.email || '').trim().toLowerCase();
    if (!email) return false;
    const hosts = getCoHosts(session);
    const idx = hosts.findIndex(h => !h.uid && h.email && String(h.email).trim().toLowerCase() === email);
    if (idx === -1) return false;
    hosts[idx] = { ...hosts[idx], uid: currentUser.uid };
    session.coHosts = hosts;
    saveState();
    toast('Akses host tambahan aktif untuk akun ini.');
    return true;
  }

  function fixedPartnerMap(session) {
    const map = new Map();
    for (const pair of getFixedPairs(session)) {
      const ids = pair?.playerIds;
      if (!Array.isArray(ids) || ids.length !== 2 || !ids[0] || !ids[1] || ids[0] === ids[1]) continue;
      map.set(ids[0], ids[1]);
      map.set(ids[1], ids[0]);
    }
    return map;
  }

  function activeFixedPairs(session) {
    const activeIds = new Set(activePlayers(session).map(p => p.id));
    const seen = new Set();
    const pairs = [];
    for (const [a, b] of fixedPartnerMap(session)) {
      if (!activeIds.has(a) || !activeIds.has(b)) continue;
      const key = [a, b].sort().join('|');
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push([a, b]);
    }
    return pairs;
  }

  function winnerGapFor(session) {
    if (!session || !isAmericanoFamily(session.format)) return 0;
    return Math.max(0, Math.min(3, Number(session.winnerGap ?? 1) || 0));
  }

  function rankingModeFor(session) {
    return session?.rankingMode === 'wins' ? 'wins' : 'points';
  }

  function compensationEnabledFor(session) {
    return session?.compensationEnabled !== false;
  }

  const LATE_RULES = ['noCompFewer', 'noCatchUp'];
  function lateRuleFor(session) {
    return LATE_RULES.includes(session?.lateRule) ? session.lateRule : 'normal';
  }
  // Dua aturan menandai pemain terlambat & meniadakan kompensasinya:
  // - noCompFewer: dikejar sampai satu match di bawah pemain tepat waktu.
  // - noCatchUp: tidak dikejar; sejak datang ikut giliran seperti pemain lain.
  function lateRuleOn(session) { return lateRuleFor(session) !== 'normal'; }

  function mexicanoPairingFor(session) {
    return session?.mexicanoPairing === 'competitive' ? 'competitive' : 'smart';
  }

  function isLateNoCompPlayer(session, player) {
    return !!session && !!player && lateRuleOn(session) && !!player.lateArrived;
  }

  function matchWinnerTeam(m, session) {
    if ((session.scoringMode || 'points') === 'tennis') {
      const w = tennisMatchWinner(m, session);
      if (w === 1) return m.team1.slice();
      if (w === 2) return m.team2.slice();
      const t = ensureTennisMatch(m);
      if (t.games1 > t.games2) return m.team1.slice();
      if (t.games2 > t.games1) return m.team2.slice();
      return null;
    }
    const s1 = Number(m.score1) || 0, s2 = Number(m.score2) || 0;
    if (s1 > s2) return m.team1.slice();
    if (s2 > s1) return m.team2.slice();
    return null;
  }

  // Pemenang court berpasangan silang: A&B menang court 1, C&D menang court 2
  // • A&C dan B&D jadi partner di ronde yang ditentukan jedanya.
  // Untuk format mix, lawan jenisnya yang dipasangkan supaya tetap M+F.
  function winnerPairsForRound(session, targetIdx) {
    const gap = winnerGapFor(session);
    const srcIdx = targetIdx - gap - 1;
    if (srcIdx < 0) return [];
    const src = session.rounds[srcIdx];
    if (!src || !roundComplete(src, session)) return [];
    const activeIds = new Set(activePlayers(session).map(p => p.id));
    const winners = src.matches
      .map(m => matchWinnerTeam(m, session))
      .filter(t => t && t.length === 2 && t.every(id => activeIds.has(id)));
    const mixed = isMixedFormat(session.format);
    const gm = mixed ? genderMapFor(session) : null;
    const hist = pairHistory(session);
    const pairs = [];
    for (let i = 0; i + 1 < winners.length; i += 2) {
      const a = winners[i], b = winners[i + 1];
      if (mixed) {
        const aM = a.find(id => gm.get(id) === 'M') || a[0];
        const aF = a.find(id => gm.get(id) === 'F') || a[1];
        const bM = b.find(id => gm.get(id) === 'M') || b[0];
        const bF = b.find(id => gm.get(id) === 'F') || b[1];
        const crossed = shuffle([[aM, bF], [aF, bM]]);
        pairs.push(...crossed);
      } else {
        // Ada 2 cara menyilang pemenang; pilih yang partner-nya paling jarang berulang.
        const sa = shuffle(a);
        const sb = shuffle(b);
        const optX = [[sa[0], sb[0]], [sa[1], sb[1]]];
        const optY = [[sa[0], sb[1]], [sa[1], sb[0]]];
        const costX = hist.partner(sa[0], sb[0]) + hist.partner(sa[1], sb[1]);
        const costY = hist.partner(sa[0], sb[1]) + hist.partner(sa[1], sb[0]);
        // Pasangan pemenang yang sudah pernah berpartner tidak dipaksakan lagi.
        const opt = costY < costX ? optY : optX;
        opt.forEach(pr => { if (!hist.partner(pr[0], pr[1])) pairs.push(pr); });
      }
    }
    // Pemenang court ganjil terakhir tidak lagi dikunci bersama (dulu dipasangkan
    // ulang dengan partner yang sama, sehingga partner berulang di Americano).
    return mixed ? pairs.filter(p => teamIsMixed(gm, p)) : pairs;
  }

  function partnerUnitsForRound(session, targetIdx) {
    const activeIds = new Set(activePlayers(session).map(p => p.id));
    const fixed = activeFixedPairs(session);
    const fixedOwners = new Set(fixed.flat());
    const mixed = isMixedFormat(session?.format);
    const gm = mixed ? genderMapFor(session) : null;
    const seen = new Set();
    const units = [];
    const add = pair => {
      if (!Array.isArray(pair) || pair.length !== 2) return;
      const [a, b] = pair;
      if (!activeIds.has(a) || !activeIds.has(b) || a === b) return;
      if (mixed && !teamIsMixed(gm, [a, b])) return;
      const key = [a, b].sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      units.push([a, b]);
    };
    fixed.forEach(add);
    if (isAmericanoFamily(session?.format)) {
      winnerPairsForRound(session, targetIdx).forEach(pair => {
        if (fixedOwners.has(pair[0]) || fixedOwners.has(pair[1])) return;
        add(pair);
      });
    }
    return units;
  }

  // ---------- Sync (Firebase) ----------
  function getSyncConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(SYNC_CONFIG_KEY) || 'null');
      return saved || DEFAULT_FIREBASE_CONFIG;
    } catch { return DEFAULT_FIREBASE_CONFIG; }
  }
  function setSyncConfig(cfg) {
    if (cfg) localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(cfg));
    else localStorage.removeItem(SYNC_CONFIG_KEY);
  }
  function syncStatus(msg) { const el = $('sync-status'); if (el) el.textContent = msg || ''; }

  function parseFirebaseConfig(text) {
    let t = (text || '').trim();
    if (!t) return null;
    // allow pasted JS object (not strict JSON)
    if (!t.startsWith('{')) throw new Error('Config harus berupa object JSON.');
    // remove trailing semicolons
    t = t.replace(/;\s*$/, '');
    // quote unquoted keys
    t = t.replace(/([,{]\s*)([a-zA-Z0-9_]+)\s*:/g, '$1"$2":');
    // single quotes to double quotes
    t = t.replace(/'([^']*)'/g, '"$1"');
    // remove trailing commas
    t = t.replace(/,\s*([}\]])/g, '$1');
    const cfg = JSON.parse(t);
    if (!cfg.apiKey || !cfg.databaseURL || !cfg.projectId) throw new Error('Config minimal butuh apiKey, databaseURL, projectId.');
    return cfg;
  }

  function syncAppName(cfgKey) {
    let h = 5381;
    for (let i = 0; i < cfgKey.length; i++) h = ((h * 33) ^ cfgKey.charCodeAt(i)) >>> 0;
    return 'bergedel-' + h.toString(36);
  }
  // Bersihkan sisa key sesi dari versi lama (nama app berubah tiap reload) agar storage tidak menumpuk.
  function cleanupLegacyAuthKeys() {
    try {
      [localStorage, sessionStorage].forEach((store) => {
        Object.keys(store).forEach((k) => {
          if (/^firebase:[^:]+:[^:]+:bergedel-\d{10,}$/.test(k)) store.removeItem(k);
        });
      });
    } catch {}
  }

  function initFirebaseIfConfigured() {
    const cfg = getSyncConfig();
    if (!cfg) { sync.enabled = false; sync.ready = false; syncStatus('Sync belum dikonfigurasi.'); return false; }
    if (!window.firebase) { syncStatus('Firebase SDK belum termuat.'); return false; }
    try {
      const cfgKey = JSON.stringify(cfg);
      if (sync.app && sync.cfgKey !== cfgKey) {
        try { if (sync.ref) sync.ref.off(); } catch {}
        try { if (sync.personalRef) sync.personalRef.off(); } catch {}
        try { if (sync.historyRef) sync.historyRef.off(); } catch {}
        try { if (sync.profilesRef) sync.profilesRef.off(); } catch {}
        try { if (sync.authUnsub) sync.authUnsub(); } catch {}
        try { sync.app.delete(); } catch {}
        sync.app = null; sync.db = null; sync.ref = null; sync.personalRef = null;
        sync.historyRef = null; sync.profilesRef = null; sync.auth = null; sync.authUnsub = null;
        currentUser = null; mySessions = []; myHistory = []; publicProfiles = []; sync.authUid = null; sync.autoRestoreFor = null;
      }
      if (!sync.app) {
        cleanupLegacyAuthKeys();
        // PENTING: nama app harus STABIL. Firebase menyimpan sesi login dengan key
        // 'firebase:authUser:<apiKey>:<appName>'. Dulu nama app memakai Date.now() sehingga
        // berubah di setiap reload dan sesi tersimpan tidak pernah ditemukan lagi.
        const appName = syncAppName(cfgKey);
        try {
          sync.app = firebase.initializeApp(cfg, appName);
        } catch (err) {
          // Nama sama masih dipakai app lama yang belum selesai di-delete (ganti config cepat).
          if (err && err.code === 'app/duplicate-app') sync.app = firebase.initializeApp(cfg, appName + '-' + Date.now());
          else throw err;
        }
        sync.db = sync.app.database();
        sync.cfgKey = cfgKey;
        if (typeof firebase.auth === 'function') {
          sync.auth = sync.app.auth();
          sync.authUnsub = sync.auth.onAuthStateChanged((user) => {
            const nextUid = user ? user.uid : null;
            if (sync.authUid && sync.authUid !== nextUid) {
              if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
              sync.sessionId = null;
              sync.editKeyTried = null;
              if (nextUid && state._editorGrantUid && state._editorGrantUid !== nextUid) clearEditorState();
            }
            sync.authUid = nextUid;
            currentUser = user ? {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || '',
              isAnonymous: !!user.isAnonymous
            } : null;
            mySessions = [];
            myHistory = loadHistoryCache();
            sync.autoRestoreFor = null;
            if (sync.historyRef) { try { sync.historyRef.off(); } catch {} sync.historyRef = null; }
            if (user) {
              if (!user.isAnonymous) {
                subscribeMySessions();
                subscribeHistory();
              }
              const hashId = getHashSessionId();
              if (hashId) subscribeSession(hashId);
            } else {
              if (sync.personalRef) { try { sync.personalRef.off(); } catch {} sync.personalRef = null; }
              if (sync.pendingEditKey) ensureAnonymousAuth();
            }
            renderAccountUI();
            renderHistoryList();
            render();
            syncStatus(user?.isAnonymous
              ? 'Mode editor link. Kamu bisa input skor tanpa login.'
              : currentUser
                ? `Terhubung sebagai ${currentUser.email || currentUser.displayName}. Sesi & riwayat tersimpan di akun ini.`
                : 'Terhubung ke Firebase. Sesi bisa dibagikan lewat link.');
            if (!$('library-modal').classList.contains('hidden')) { renderMySessions(); renderHistoryList(); }
          });
        }
      }
      sync.enabled = true;
      sync.ready = true;
      syncStatus(currentUser
        ? `Terhubung sebagai ${currentUser.email || currentUser.displayName}. Sesi tersimpan di akun ini.`
        : 'Terhubung ke Firebase. Sesi bisa dibagikan lewat link.');
      return true;
    } catch (e) {
      console.error(e);
      syncStatus('Gagal konek Firebase: ' + (e.message || e));
      sync.enabled = false; sync.ready = false;
      return false;
    }
  }

  function sessionHashId(id) { return '#s=' + encodeURIComponent(id); }
  function getHashSessionId() {
    const m = location.hash.match(/[#&]s=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function getHashEditKey() {
    const m = location.hash.match(/[#&]ek=([^&]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function clearHashEditKey() {
    if (!sync.sessionId) return;
    const newHash = sessionHashId(sync.sessionId);
    if (location.hash !== newHash) history.replaceState(null, '', newHash);
  }
  function secureToken() {
    try {
      const bytes = new Uint8Array(18);
      crypto.getRandomValues(bytes);
      return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
    } catch {
      return uid() + uid();
    }
  }

  function ensureAnonymousAuth() {
    if (!sync.auth || sync.auth.currentUser || sync.anonAuthRequested) return;
    if (typeof sync.auth.signInAnonymously !== 'function') {
      toast(t('auth.anonymousFailed'));
      return;
    }
    sync.anonAuthRequested = true;
    sync.auth.signInAnonymously().catch((e) => {
      sync.anonAuthRequested = false;
      console.warn('Anonymous auth gagal:', e);
      toast(t('auth.anonymousFailed'));
    });
  }

  function setSharedSessionId(id) {
    sync.sessionId = id;
    if (state.session) state.session.sharedId = id;
    const newHash = sessionHashId(id);
    if (location.hash !== newHash) history.replaceState(null, '', newHash);
  }

  // Path Firebase untuk MENYIMPAN SKOR SATU MATCH saja (tanpa menyentuh ronde lain).
  function scorePatchUpdates(session, patch) {
    const round = session?.rounds?.[patch?.roundIdx];
    if (!round) return null;
    const mIdx = (round.matches || []).findIndex(m => m.id === patch.matchId);
    if (mIdx < 0) return null;
    const m = round.matches[mIdx];
    const base = `session/rounds/${patch.roundIdx}/matches/${mIdx}`;
    const updates = {};
    updates[base + '/score1'] = m.score1 ?? '';
    updates[base + '/score2'] = m.score2 ?? '';
    if (m.tennis) updates[base + '/tennis'] = m.tennis;
    return updates;
  }

  // Firebase membuang nilai kosong dan bisa mengembalikan daftar sebagai objek.
  // Rapikan supaya ronde/pemain selalu berupa daftar dan match rusak diabaikan.
  function normalizeSession(session) {
    if (!session || typeof session !== 'object') return session;
    const list = (v) => (Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : [])).filter(x => x !== null && x !== undefined);
    session.players = list(session.players);
    session.rounds = list(session.rounds).filter(r => typeof r === 'object').map(r => {
      r.matches = list(r.matches).filter(m => m.id);
      r.sitOutIds = list(r.sitOutIds);
      return r;
    }).filter(r => r.matches.length || r.number);
    return session;
  }

  // Bentuk baku untuk membandingkan data lokal dengan data dari Firebase.
  function syncShape(v) {
    if (v === null || v === undefined) return undefined;
    if (typeof v !== 'object') return v;
    const out = {};
    let n = 0;
    Object.keys(v).sort().forEach(k => { const x = syncShape(v[k]); if (x !== undefined) { out[k] = x; n++; } });
    return n ? out : undefined;
  }
  function syncSame(a, b) { return JSON.stringify(syncShape(a)) === JSON.stringify(syncShape(b)); }
  // Firebase menolak nilai undefined; JSON membuangnya.
  function syncValue(v) { return v === undefined ? null : JSON.parse(JSON.stringify(v)); }

  // Hanya bagian yang berubah sejak data server terakhir (base). Skor yang baru diisi
  // dari HP lain tidak ikut ditulis ulang, jadi tidak bisa tertimpa.
  function sessionDiffUpdates(base, local, onlyKeys) {
    const updates = {};
    const put = (path, v) => { updates['session/' + path] = syncValue(v); };
    const allowed = (k) => !onlyKeys || onlyKeys.includes(k);
    new Set([...Object.keys(base || {}), ...Object.keys(local || {})]).forEach(k => {
      if (k !== 'rounds' && allowed(k) && !syncSame(base?.[k], local?.[k])) put(k, local?.[k]);
    });
    if (!allowed('rounds')) return updates;
    const was = base?.rounds || {}, now = local?.rounds || [];
    const idsOf = (r) => Object.values(r?.matches || {}).map(m => m?.id).join('|');
    new Set([...Object.keys(was), ...Object.keys(now)]).forEach(i => {
      const a = was[i], b = now[i], at = 'rounds/' + i;
      if (syncSame(a, b)) return;
      if (!a || !b || !Array.isArray(a.matches) || idsOf(a) !== idsOf(b)) { put(at, b); return; }
      new Set([...Object.keys(a), ...Object.keys(b)]).forEach(k => {
        if (k !== 'matches' && !syncSame(a[k], b[k])) put(`${at}/${k}`, b[k]);
      });
      b.matches.forEach((m, mi) => new Set([...Object.keys(a.matches[mi]), ...Object.keys(m)]).forEach(k => {
        if (!syncSame(a.matches[mi][k], m[k])) put(`${at}/matches/${mi}/${k}`, m[k]);
      }));
    });
    return updates;
  }

  function loadSyncBase(id) {
    try {
      const saved = JSON.parse(localStorage.getItem(SYNC_BASE_KEY) || 'null');
      return saved && saved.id === id && saved.session ? { session: saved.session, spin: saved.spin || null } : null;
    } catch { return null; }
  }
  // Disimpan hanya kalau semua kiriman sudah diterima server, supaya skor yang belum
  // sempat terkirim masih dikenali setelah aplikasi dibuka ulang.
  function storeSyncBase() {
    if (!sync.base || !sync.sessionId || sync.pendingWrites > 0) return;
    try { localStorage.setItem(SYNC_BASE_KEY, JSON.stringify({ id: sync.sessionId, ...sync.base })); } catch {}
  }
  function trackWrite(write) {
    sync.pendingWrites++; // sebelum menulis: echo lokal datang saat itu juga
    let promise;
    try { promise = write(); } catch (e) { sync.pendingWrites--; throw e; }
    return promise.then(
      () => { sync.pendingWrites--; storeSyncBase(); },
      (e) => {
        sync.pendingWrites--;
        console.error(e);
        if (e?.code === 'PERMISSION_DENIED' && !sync.editRulesWarned) {
          sync.editRulesWarned = true;
          toast(t('share.editRules'));
        }
      }
    );
  }

  // Skor yang diisi di HP ini tapi belum sampai ke server (sinyal putus lalu aplikasi
  // tertutup) digabungkan ke data terbaru. Hanya match yang sama dan yang di server
  // belum diubah orang lain.
  function recoverUnsentScores(remote, local, base) {
    const updates = {};
    const find = (session, id) => {
      for (const r of Object.values(session?.rounds || {})) for (const m of Object.values(r?.matches || {})) if (m?.id === id) return m;
      return null;
    };
    const scoreOf = (m) => syncShape([m?.score1 === '' ? null : m?.score1, m?.score2 === '' ? null : m?.score2, m?.tennis]);
    const same = (a, b) => JSON.stringify(scoreOf(a)) === JSON.stringify(scoreOf(b));
    (remote.rounds || []).forEach((r, ri) => r.matches.forEach((m, mi) => {
      const mine = find(local, m.id), old = find(base, m.id);
      if (!mine || same(mine, m)) return;
      if (!(old ? (!same(mine, old) && same(m, old)) : sync.heldScores.has(m.id))) return;
      if (JSON.stringify(matchTeamIds(mine)) !== JSON.stringify(matchTeamIds(m))) return;
      const at = `session/rounds/${ri}/matches/${mi}`;
      m.score1 = mine.score1 ?? ''; m.score2 = mine.score2 ?? '';
      updates[at + '/score1'] = m.score1; updates[at + '/score2'] = m.score2;
      if (mine.tennis) { m.tennis = syncValue(mine.tennis); updates[at + '/tennis'] = m.tennis; }
    }));
    return updates;
  }

  function pushSession(opts) {
    if (!sync.enabled || !sync.ready || !sync.sessionId || sync.applyingRemote) return Promise.resolve();
    if (!state.session || !canEditSession(state.session)) return Promise.resolve();
    try {
      const patch = opts && opts.scorePatch;
      // Data server belum diterima: jangan menimpanya dengan salinan lama di HP ini.
      // Kalau sesi memang belum ada di server, subscribeSession yang mengirimnya.
      if (!sync.base && !(opts && opts.full)) {
        if (patch) sync.heldScores.add(patch.matchId);
        return Promise.resolve();
      }
      // Token unik supaya echo dari write kita sendiri tidak merender ulang
      // kartu skor (yang bisa menghilangkan fokus saat mengetik).
      const pushToken = uid();
      const markSelf = () => {
        sync.selfTokens.add(pushToken);
        if (sync.selfTokens.size > 60) sync.selfTokens.delete(sync.selfTokens.values().next().value);
      };
      const ref = sync.db.ref('sessions/' + sync.sessionId);
      if (!sync.base) {
        markSelf();
        return trackWrite(() => ref.set(syncValue({ session: state.session, spin: state.spin, updatedAt: Date.now(), pushToken })));
      }
      let updates = null;
      // Simpan skor: tulis hanya field skor match yang berubah (host maupun editor link).
      if (patch && sync.base.session?.rounds?.[patch.roundIdx]?.matches?.some?.(m => m?.id === patch.matchId)) {
        updates = scorePatchUpdates(state.session, patch);
      }
      if (!updates) {
        // Editor lewat link hanya boleh menulis ronde (dan bagan knockout). Field
        // struktural seperti court/pemain/host tetap milik host.
        const editorKeys = isLinkEditor(state.session)
          ? ['rounds', ...(isBracketFamily(state.session.format) ? ['bracket', 'stage', 'bracketTeams', 'groups'] : [])]
          : null;
        updates = sessionDiffUpdates(sync.base.session, state.session, editorKeys);
        if (!editorKeys && !syncSame(sync.base.spin, state.spin)) updates.spin = syncValue(state.spin);
      }
      if (!Object.keys(updates).length) return Promise.resolve();
      updates.updatedAt = Date.now();
      updates.pushToken = pushToken;
      markSelf();
      return trackWrite(() => ref.update(syncValue(updates)));
    } catch (e) {
      console.error(e);
      return Promise.resolve();
    }
  }

  function subscribeSession(id) {
    if (!initFirebaseIfConfigured()) return;
    if (sync.ref) { sync.ref.off(); sync.ref = null; }
    sync.sessionId = id;
    sync.remoteSeeded = false;
    sync.base = loadSyncBase(id);
    sync.heldScores.clear();
    sync.ref = sync.db.ref('sessions/' + id);
    syncStatus('Menghubungkan sesi bersama...');
    sync.ref.on('value', (snap) => {
      const val = snap.val();
      if (!val || !val.session) {
        sync.base = null;
        // if we have local session with same id, push it
        if (state.session && state.session.sharedId === id && canEditSession(state.session)) pushSession({ full: true });
        return;
      }
      const firstValue = !sync.remoteSeeded;
      const oldBase = sync.base?.session || null;
      sync.remoteSeeded = true;
      sync.base = syncValue({ session: val.session, spin: val.spin });
      storeSyncBase();
      normalizeSession(val.session);
      // Pertandingan sudah di-Selesai dari perangkat lain: jangan aktifkan lagi.
      if (val.session.finishedAt) {
        if (!sync.applyingRemote) {
          if (state.session?.sharedId === id) {
            state.session = null;
            state._sharedGuest = false;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            render();
          }
          if (!myHistory.some(h => h.id === id)) archiveSnapshot(val.session, { silent: true, force: true });
        }
        syncStatus('Pertandingan ini sudah selesai & tersimpan di riwayat akun.');
        return;
      }
      // Echo dari perangkat ini sudah tersimpan lokal; jangan timpa state yang
      // mungkin sudah berubah, dan jangan render ulang saat sedang mengetik.
      if (val.pushToken && sync.selfTokens.has(val.pushToken)) {
        sync.selfTokens.delete(val.pushToken);
        syncStatus('Sinkron aktif. Link ini bisa dipakai bareng.');
        return;
      }
      let unsent = {};
      if (firstValue && state.session?.sharedId === id && canEditSession(state.session)) {
        unsent = recoverUnsentScores(val.session, state.session, oldBase);
      }
      sync.heldScores.clear();
      sync.applyingRemote = true;
      try {
        state.session = val.session;
        syncCoHostUid();
        maybeRedeemEditKey(val.session);
        // Simpan penanda kalau sesi ini dibuka sebagai peserta lewat link.
        // Dengan begitu refresh ke URL utama tidak otomatis menempel lagi ke
        // sesi host; peserta kembali ke home dan bisa memilih mau ikut lagi.
        state._sharedGuest = !canEditSession(state.session);
        if (!state.ui) state.ui = defaultState().ui;
        if (val.spin && Array.isArray(val.spin.names)) {
          state.spin = {
            names: val.spin.names.map(n => String(n).slice(0, 32)).filter(Boolean).slice(0, SPIN_MAX),
            history: Array.isArray(val.spin.history) ? val.spin.history.slice(0, 8) : []
          };
          localStorage.setItem(SPIN_KEY, JSON.stringify(state.spin));
        }
        if (typeof state.ui.viewingRound !== 'number') state.ui.viewingRound = Math.max(0, (state.session.rounds?.length || 1) - 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        pushPersonal();
        render();
        syncStatus('Sinkron aktif. Link ini bisa dipakai bareng.');
      } finally {
        sync.applyingRemote = false;
      }
      if (Object.keys(unsent).length) pushSession();
    });
  }

  function shareLink() {
    if (!sync.sessionId) return '';
    return location.origin + location.pathname + sessionHashId(sync.sessionId);
  }

  async function copyShareLink() {
    const session = getSession();
    if (!session) { toast('Buat sesi dulu.'); return; }
    if (!sync.enabled || !sync.ready) {
      // Config sudah tanam di aplikasi: coba sambung ulang otomatis dulu.
      if (!initFirebaseIfConfigured()) {
        toast('Sync online belum aktif. Periksa koneksi lalu coba lagi.');
        return;
      }
    }
    if (!sync.sessionId) {
      const sid = session.sharedId || ('sess_' + uid());
      setSharedSessionId(sid);
      subscribeSession(sid);
      saveState();
    }
    const link = shareLink();
    if (!link) { toast('Link belum siap.'); return; }
    try { await navigator.clipboard.writeText(link); toast(t('share.copied')); }
    catch { prompt(t('share.copyPrompt'), link); }
  }

  function shareEditLink(key) {
    if (!sync.sessionId || !key) return '';
    return location.origin + location.pathname + sessionHashId(sync.sessionId) + '&ek=' + encodeURIComponent(key);
  }

  async function getOrCreateEditKey(session) {
    if (!sync.db || !sync.sessionId) return null;
    if (state._editKey && state._editKeySession === sync.sessionId) return state._editKey;
    if (!isSignedInUser() || !isSessionOwner(session)) {
      toast(t('share.editNeedsLogin'));
      return null;
    }
    // Sesi lama yang dibuat sebelum login belum punya ownerUid di server.
    // Ikat ke akun host sekarang supaya Firebase Rules bisa memverifikasi.
    if (!session.ownerUid && isSessionOwner(session)) {
      session.ownerUid = currentUser.uid;
      session.ownerEmail = currentUser.email || currentUser.displayName || '';
      if (!session.hostUids || typeof session.hostUids !== 'object') session.hostUids = {};
      session.hostUids[currentUser.uid] = true;
      await pushSession();
    }
    if (!session.ownerUid || session.ownerUid !== currentUser.uid) {
      toast('Sesi ini belum terikat ke akun host. Masuk sebagai host utama atau buat sesi baru setelah login.');
      return null;
    }
    try {
      const snap = await sync.db.ref('sessionSecrets/' + sync.sessionId + '/editorKey').get();
      let key = snap.exists() ? String(snap.val() || '') : '';
      if (!key) {
        key = secureToken();
        await sync.db.ref('sessionSecrets/' + sync.sessionId).set({ editorKey: key, updatedAt: Date.now() });
      }
      state._editKey = key;
      state._editKeySession = sync.sessionId;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return key;
    } catch (e) {
      console.warn('Gagal membuat link edit:', e);
      toast(t('share.editRules'));
      return null;
    }
  }

  // Link akses co-host (berisi kunci). null kalau belum bisa dibuat; alasannya sudah di-toast.
  async function prepareEditLink() {
    const session = getSession();
    if (!session) { toast('Buat sesi dulu.'); return null; }
    if (!isSessionOwner(session)) { toast('Hanya host utama yang bisa membuat QR co-host.'); return null; }
    if (!isSignedInUser()) { toast(t('share.editNeedsLogin')); return null; }
    if (!sync.enabled || !sync.ready) {
      if (!initFirebaseIfConfigured()) {
        toast('Sync online belum aktif. Periksa koneksi lalu coba lagi.');
        return null;
      }
    }
    if (!sync.sessionId) {
      const sid = session.sharedId || ('sess_' + uid());
      setSharedSessionId(sid);
      subscribeSession(sid);
    }
    // Pastikan data sesi sudah ada di Firebase sebelum menulis secret.
    await pushSession();
    const key = await getOrCreateEditKey(session);
    if (!key) return null;
    const link = shareEditLink(key);
    if (!link) { toast('Link co-host belum siap.'); return null; }
    return link;
  }

  // ---------- QR co-host ----------
  // Dibuat di HP ini: link berisi kunci akses, jadi tidak boleh dikirim ke layanan QR luar.
  let editQrLink = '';
  async function openEditQr() {
    const session = getSession();
    if (session && isSessionOwner(session) && isSignedInUser()) {
      $('qr-session').textContent = session.name || '';
      $('qr-box').innerHTML = `<span class="muted">${escapeHtml(t('qr.loading'))}</span>`;
      $('btn-qr-copy').disabled = true;
      $('qr-modal').classList.remove('hidden');
    }
    let link = null;
    try { link = await prepareEditLink(); }
    catch (e) { console.warn('QR co-host gagal:', e); toast('QR belum bisa dibuat. Periksa koneksi lalu coba lagi.'); }
    if (!link) { closeEditQr(); return; }
    if ($('qr-modal').classList.contains('hidden')) return; // ditutup saat masih disiapkan
    editQrLink = link;
    $('btn-qr-copy').disabled = false;
    $('qr-box').innerHTML = qrSvg(link, t('qr.alt'));
  }
  function closeEditQr() {
    editQrLink = '';
    $('qr-modal').classList.add('hidden');
    $('qr-box').innerHTML = '';
  }
  async function copyEditLink() {
    if (!editQrLink) return;
    try { await navigator.clipboard.writeText(editQrLink); toast(t('share.editCopied')); }
    catch { prompt(t('share.editCopyPrompt'), editQrLink); }
  }

  // Pembuat QR (ISO 18004): mode byte, koreksi error level M, versi 1-15 (maks. 412 byte).
  // Mengembalikan matriks boolean, atau null kalau teks terlalu panjang.
  function qrMatrix(text) {
    const EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24];
    const BLOCKS = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10];
    const bytes = Array.from(new TextEncoder().encode(text));
    const rawBits = (v) => {
      let n = (16 * v + 128) * v + 64;
      if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; }
      return n;
    };
    let ver = 1, dataLen = 0;
    for (; ver <= 15; ver++) {
      dataLen = Math.floor(rawBits(ver) / 8) - EC[ver] * BLOCKS[ver];
      if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= dataLen * 8) break;
    }
    if (ver > 15) return null;
    // Data: mode, panjang, isi, penutup, lalu byte pengisi.
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(x => put(x, 8));
    put(0, Math.min(4, dataLen * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    for (let pad = 0xEC; bits.length < dataLen * 8; pad ^= 0xEC ^ 0x11) put(pad, 8);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    // Reed-Solomon per blok.
    const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
    const ecLen = EC[ver], nb = BLOCKS[ver];
    const gen = new Array(ecLen).fill(0); gen[ecLen - 1] = 1;
    for (let i = 0, root = 1; i < ecLen; i++, root = mul(root, 2)) {
      for (let j = 0; j < ecLen; j++) gen[j] = mul(gen[j], root) ^ (j + 1 < ecLen ? gen[j + 1] : 0);
    }
    const total = Math.floor(rawBits(ver) / 8), shortBlocks = nb - total % nb, shortLen = Math.floor(total / nb) - ecLen;
    const blocks = [];
    for (let i = 0, k = 0; i < nb; i++) {
      const d = data.slice(k, k += shortLen + (i < shortBlocks ? 0 : 1));
      const ec = new Array(ecLen).fill(0);
      for (const x of d) { const f = x ^ ec.shift(); ec.push(0); gen.forEach((g, j) => { ec[j] ^= mul(g, f); }); }
      blocks.push({ d, ec });
    }
    const code = [];
    for (let i = 0; i <= shortLen; i++) blocks.forEach(x => { if (i < x.d.length) code.push(x.d[i]); });
    for (let i = 0; i < ecLen; i++) blocks.forEach(x => code.push(x.ec[i]));
    // Pola tetap.
    const size = ver * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(false));
    const fixed = Array.from({ length: size }, () => new Array(size).fill(false));
    const set = (x, y, on) => { if (x >= 0 && y >= 0 && x < size && y < size) { m[y][x] = !!on; fixed[y][x] = true; } };
    for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]]) {
      for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
        const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4);
      }
    }
    if (ver > 1) {
      const n = Math.floor(ver / 7) + 2, step = Math.ceil((size - 13) / (n * 2 - 2)) * 2, pos = [6];
      for (let p = size - 7; pos.length < n; p -= step) pos.splice(1, 0, p);
      pos.forEach((cx, i) => pos.forEach((cy, j) => {
        if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) return;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }));
    }
    const format = (mask) => {
      let rem = mask; // level M = 00
      for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const f = ((mask << 10) | rem) ^ 0x5412, bit = (i) => (f >>> i) & 1;
      for (let i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
      for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
      set(8, size - 8, true);
    };
    format(0);
    if (ver >= 7) {
      let rem = ver;
      for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      const v = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) { const a = size - 11 + i % 3, c = Math.floor(i / 3); set(a, c, (v >>> i) & 1); set(c, a, (v >>> i) & 1); }
    }
    let k = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let v = 0; v < size; v++) for (let j = 0; j < 2; j++) {
        const x = right - j, y = ((right + 1) & 2) === 0 ? size - 1 - v : v;
        if (!fixed[y][x] && k < code.length * 8) { m[y][x] = !!((code[k >>> 3] >>> (7 - (k & 7))) & 1); k++; }
      }
    }
    // Pilih mask dengan penalti terkecil supaya mudah dibaca kamera.
    const MASKS = [(x, y) => (x + y) % 2, (x, y) => y % 2, (x) => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
      (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
    const flip = (mask) => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[mask](x, y) === 0) m[y][x] = !m[y][x]; };
    const penalty = () => {
      let p = 0, dark = 0;
      const lines = m.map(r => r.map(Number).join('')).concat(m.map((_, x) => m.map(r => Number(r[x])).join('')));
      for (const l of lines) {
        for (const run of l.match(/0{5,}|1{5,}/g) || []) p += run.length - 2;
        for (let i = 0; i + 11 <= size; i++) { const w = l.slice(i, i + 11); if (w === '10111010000' || w === '00001011101') p += 40; }
      }
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        if (m[y][x]) dark++;
        if (x && y && m[y][x] === m[y][x - 1] && m[y][x] === m[y - 1][x] && m[y][x] === m[y - 1][x - 1]) p += 3;
      }
      return p + Math.floor(Math.abs(dark * 20 / (size * size) - 10)) * 10;
    };
    let best = 0, bestP = Infinity;
    for (let i = 0; i < 8; i++) { flip(i); format(i); const p = penalty(); if (p < bestP) { bestP = p; best = i; } flip(i); }
    flip(best); format(best);
    return m;
  }
  function qrSvg(text, label) {
    const m = qrMatrix(text);
    if (!m) return `<span class="muted">${escapeHtml(text)}</span>`;
    const n = m.length + 8; // tepi putih 4 kotak wajib ada supaya kamera mengenali QR
    const path = m.map((row, y) => row.map((on, x) => on ? `M${x + 4} ${y + 4}h1v1h-1z` : '').join('')).join('');
    return `<svg viewBox="0 0 ${n} ${n}" role="img" aria-label="${escapeHtml(label)}" shape-rendering="crispEdges"><rect width="${n}" height="${n}" fill="#fff"/><path d="${path}" fill="#000"/></svg>`;
  }

  async function maybeRedeemEditKey(session) {
    const key = sync.pendingEditKey;
    if (!key || !session?.sharedId || !currentUser || !sync.db) return;
    if (isSessionOwner(session)) {
      sync.pendingEditKey = null;
      clearHashEditKey();
      return;
    }
    if (state._editorGrantSession === session.sharedId && state._editorGrantUid === currentUser.uid) {
      sync.pendingEditKey = null;
      clearHashEditKey();
      return;
    }
    const attempt = session.sharedId + ':' + currentUser.uid + ':' + key;
    if (sync.editKeyTried === attempt) return;
    sync.editKeyTried = attempt;
    try {
      await sync.db.ref('sessionGrants/' + session.sharedId + '/' + currentUser.uid).set({
        key,
        grantedAt: Date.now()
      });
      state._editorGrantSession = session.sharedId;
      state._editorGrantUid = currentUser.uid;
      state._editKey = key;
      state._editKeySession = session.sharedId;
      state._sharedGuest = false;
      sync.pendingEditKey = null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      clearHashEditKey();
      toast(t('share.editActive'));
      render();
    } catch (e) {
      console.warn('Gagal mengaktifkan link edit:', e);
      if (e?.code === 'PERMISSION_DENIED') toast(t('share.editRules'));
      else toast(t('share.editInvalid'));
    }
  }

  function clearEditorState() {
    state._editorGrantSession = null;
    state._editorGrantUid = null;
    state._editKey = '';
    state._editKeySession = '';
    sync.pendingEditKey = null;
    sync.editKeyTried = null;
  }

  function disconnectSync() {
    if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
    if (sync.personalRef) { try { sync.personalRef.off(); } catch {} sync.personalRef = null; }
    if (sync.historyRef) { try { sync.historyRef.off(); } catch {} sync.historyRef = null; }
    if (sync.profilesRef) { try { sync.profilesRef.off(); } catch {} sync.profilesRef = null; }
    if (sync.authUnsub) { try { sync.authUnsub(); } catch {} sync.authUnsub = null; }
    const app = sync.app;
    sync.enabled = false; sync.ready = false; sync.sessionId = null; sync.app = null;
    sync.db = null; sync.auth = null; sync.cfgKey = null; sync.authUid = null; sync.autoRestoreFor = null;
    currentUser = null; mySessions = []; myHistory = []; publicProfiles = []; currentHistoryId = null;
    closeHistoryDetail();
    if (app) { try { app.delete(); } catch {} }
    setSyncConfig(null);
    renderAccountUI(); renderHistoryList();
    syncStatus('Sync diputuskan.');
    toast('Sync online diputuskan.');
  }

  function pushPersonal() {
    if (!sync.db || !isSignedInUser() || !state.session || !state.session.sharedId) return;
    if (!canEditSession(state.session)) return;
    try {
      sync.db.ref('users/' + currentUser.uid + '/sessions/' + state.session.sharedId).set(syncValue({
        session: state.session,
        spin: state.spin,
        updatedAt: Date.now()
      }));
    } catch (e) { console.error(e); }
  }

  function pushPersonalSpin() {
    if (!sync.db || !currentUser || state.session) return;
    try { sync.db.ref('users/' + currentUser.uid + '/spin').set(state.spin); }
    catch (e) { console.error(e); }
  }

  // Pesan tampil di Profil maupun di jendela Sesi & Riwayat (hanya satu yang terbuka).
  function accountStatus(msg) { document.querySelectorAll('.account-status').forEach(el => { el.textContent = msg || ''; }); }
  function authError(e) {
    const messages = {
      'auth/invalid-email': 'Email tidak valid.',
      'auth/user-disabled': 'Akun ini dinonaktifkan.',
      'auth/user-not-found': 'Email belum terdaftar.',
      'auth/wrong-password': 'Password salah.',
      'auth/invalid-credential': 'Email atau password salah.',
      'auth/invalid-login-credentials': 'Email atau password salah.',
      'auth/too-many-requests': 'Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.',
      'auth/email-already-in-use': 'Email sudah terdaftar.',
      'auth/weak-password': 'Password minimal 6 karakter.',
      'auth/popup-closed-by-user': 'Jendela Google ditutup.',
      'auth/popup-blocked': 'Popup diblokir browser. Coba lagi atau izinkan popup.',
      'auth/operation-not-allowed': 'Metode login ini belum diaktifkan di Firebase Console.',
      'auth/network-request-failed': 'Gagal terhubung ke Firebase. Periksa internet.'
    };
    return messages[e?.code] || e?.message || 'Gagal memproses akun.';
  }

  // Akun Google murni tidak punya password sampai pemiliknya membuatnya.
  function accountHasPassword() {
    const providers = sync.auth?.currentUser?.providerData || [];
    return !providers.length || providers.some(p => p?.providerId === 'password');
  }

  function toggleAccountForm(name) {
    ['name', 'password'].forEach(key => {
      const open = key === name && $(`account-form-${key}`).classList.contains('hidden');
      $(`account-form-${key}`).classList.toggle('hidden', !open);
      $(`btn-account-${key}`).setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    ['account-password-current', 'account-password-new', 'account-password-repeat'].forEach(id => { $(id).value = ''; });
    accountStatus('');
  }

  async function changePassword() {
    const user = sync.auth?.currentUser;
    if (!isSignedInUser() || !user) { accountStatus(t('account.nameLoginRequired')); return; }
    const hasPassword = accountHasPassword();
    const current = $('account-password-current').value;
    const next = $('account-password-new').value;
    const repeat = $('account-password-repeat').value;
    if ((hasPassword && !current) || !next || !repeat) { accountStatus(t('account.pwFill')); return; }
    if (next.length < 6) { accountStatus(t('account.pwShort')); return; }
    if (next !== repeat) { accountStatus(t('account.pwMismatch')); return; }
    const btn = $('btn-save-password');
    btn.disabled = true;
    accountStatus(t('account.pwSaving'));
    try {
      const credential = (pw) => firebase.auth.EmailAuthProvider.credential(user.email, pw);
      if (hasPassword) {
        try { await user.reauthenticateWithCredential(credential(current)); }
        catch (e) {
          if (/wrong-password|invalid-credential|invalid-login-credentials/.test(e?.code || '')) { accountStatus(t('account.pwWrong')); return; }
          throw e;
        }
        await user.updatePassword(next);
      } else {
        await user.linkWithCredential(credential(next));
      }
      toggleAccountForm('');
      renderAccountUI();
      accountStatus(t('account.pwSaved'));
      toast(t('account.pwSaved'));
    } catch (e) {
      accountStatus(e?.code === 'auth/requires-recent-login' ? t('account.pwRelogin') : authError(e));
    } finally { btn.disabled = false; }
  }

  async function sendPasswordReset() {
    const email = sync.auth?.currentUser?.email;
    if (!email) return;
    try {
      await sync.auth.sendPasswordResetEmail(email);
      accountStatus(t('account.resetSent', { email }));
    } catch (e) { accountStatus(authError(e)); }
  }

  function renderAccountUI() {
    const btn = $('btn-account');
    if (!btn) return;
    const signed = isSignedInUser();
    const guest = isAnonymousUser();
    if (signed) btn.textContent = (userName() || t('btn.account.account')).slice(0, 22);
    else if (guest) btn.textContent = t('btn.account.guest');
    else btn.textContent = t('btn.account.login');
    btn.title = currentUser ? t('account.manageTitle') : t('account.loginTitle');
    const email = $('account-email');
    if (email) {
      email.textContent = signed
        ? t('account.loggedInAs', { email: currentUser.email || currentUser.displayName || '' })
        : (guest ? t('account.guestMode') : '');
    }
    const nameInput = $('account-display-name');
    if (nameInput) {
      if (document.activeElement !== nameInput) nameInput.value = signed ? (currentUser.displayName || '') : '';
      nameInput.disabled = !signed;
      const field = nameInput.closest('.field');
      if (field) field.classList.toggle('hidden', !signed);
    }
    $('account-name').textContent = signed ? userName() : '';
    $('account-self').classList.toggle('hidden', !signed);
    const hasPassword = accountHasPassword();
    $('btn-account-password').querySelector('span').textContent = t(hasPassword ? 'account.changePassword' : 'account.createPassword');
    $('account-password-current-field').classList.toggle('hidden', !hasPassword);
    $('account-google-note').classList.toggle('hidden', hasPassword);
    $('btn-reset-password').classList.toggle('hidden', !hasPassword);
    const saveName = $('btn-save-display-name');
    if (saveName) saveName.classList.toggle('hidden', !signed);
    const logoutBtn = $('btn-logout');
    if (logoutBtn) logoutBtn.classList.toggle('hidden', !currentUser || guest);
  }

  function subscribeMySessions() {
    if (!sync.db || !currentUser) return;
    if (sync.personalRef) { try { sync.personalRef.off(); } catch {} sync.personalRef = null; }
    sync.personalRef = sync.db.ref('users/' + currentUser.uid + '/sessions');
    sync.personalRef.on('value', (snap) => {
      const val = snap.val() || {};
      mySessions = Object.entries(val).map(([id, item]) => ({
        id,
        session: item?.session || null,
        spin: item?.spin || null,
        updatedAt: Number(item?.updatedAt) || 0
      })).filter(x => x.session).sort((a, b) => b.updatedAt - a.updatedAt);
      // Login di HP lain otomatis memakai sesi berjalan milik akun yang sama.
      if (currentUser && !sync.autoRestoreFor) {
        sync.autoRestoreFor = currentUser.uid;
        const restore = mySessions.find(x => !x.session?.finishedAt);
        if (restore && !getHashSessionId() && state.session?.sharedId !== restore.id) {
          openMySession(restore.id, { silent: true });
        } else if (restore && state.session?.sharedId === restore.id && !sync.ref) {
          subscribeSession(restore.id);
        }
      }
      if (!$('library-modal').classList.contains('hidden')) renderMySessions();
    }, (err) => accountStatus('Gagal memuat sesi akun: ' + (err?.message || err)));

    sync.db.ref('users/' + currentUser.uid + '/spin').once('value').then((snap) => {
      const val = snap.val();
      if (val && Array.isArray(val.names)) {
        state.spin = {
          names: val.names.map(n => String(n).slice(0, 32)).filter(Boolean).slice(0, SPIN_MAX),
          history: Array.isArray(val.history) ? val.history.slice(0, 8) : []
        };
        localStorage.setItem(SPIN_KEY, JSON.stringify(state.spin));
        if (state.ui?.spinOpen) renderSpin();
      }
    }).catch(() => {});
  }

  function renderMySessions() {
    const box = $('my-session-list');
    if (!currentUser) { box.innerHTML = '<div class="session-library-empty">Masuk dulu untuk melihat sesi.</div>'; return; }
    if (!mySessions.length) {
      box.innerHTML = '<div class="session-library-empty">Belum ada sesi di akun ini. Sesi akan tersimpan otomatis saat Anda membuat atau mengubah sesi.</div>';
      return;
    }
    box.innerHTML = mySessions.map((item) => {
      const s = item.session;
      const date = item.updatedAt ? new Date(item.updatedAt).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-';
      const fmt = FORMATS[s.format]?.label || s.format || 'Sesi';
      const safeId = escapeHtml(item.id);
      return `<div class="session-library-item">
        <div class="session-library-info">
          <div class="session-library-title">${escapeHtml(s.name || 'Sesi tanpa nama')}</div>
          <div class="session-library-meta">${escapeHtml(fmt)} • ${s.players?.length || 0} pemain • ${escapeHtml(date)}</div>
        </div>
        <div class="session-library-actions">
          <button class="btn btn-primary btn-sm" data-my-action="open" data-my-id="${safeId}">Buka</button>
          <button class="btn btn-danger btn-sm" data-my-action="delete" data-my-id="${safeId}">Hapus</button>
        </div>
      </div>`;
    }).join('');
  }

  async function openMySession(id, opts = {}) {
    if (!currentUser || !sync.db) return;
    if (!opts.silent) accountStatus('Membuka sesi...');
    try {
      const snap = await sync.db.ref('users/' + currentUser.uid + '/sessions/' + id).once('value');
      const val = snap.val();
      if (!val?.session) { accountStatus('Sesi tidak ditemukan.'); return; }
      if (val.session.finishedAt) {
        accountStatus('Pertandingan ini sudah selesai. Buka tab Riwayat Pertandingan.');
        return;
      }
      if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
      state.session = normalizeSession(val.session);
      state._sharedGuest = false;
      syncCoHostUid();
      if (val.spin && Array.isArray(val.spin.names)) {
        state.spin = {
          names: val.spin.names.map(n => String(n).slice(0, 32)).filter(Boolean).slice(0, SPIN_MAX),
          history: Array.isArray(val.spin.history) ? val.spin.history.slice(0, 8) : []
        };
        localStorage.setItem(SPIN_KEY, JSON.stringify(state.spin));
      }
      if (!state.ui) state.ui = defaultState().ui;
      state.ui.spinOpen = false;
      state.ui.tab = 'matches';
      state.ui.viewingRound = Math.max(0, (state.session.rounds?.length || 1) - 1);
      state.ui.swapOpen = null;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (state.session.sharedId) subscribeSession(state.session.sharedId);
      else sync.sessionId = null;
      $('library-modal').classList.add('hidden');
      render();
      if (!opts.silent) toast('Sesi dibuka dari akun.');
    } catch (e) { accountStatus('Gagal membuka sesi: ' + (e.message || e)); }
  }

  async function deleteMySession(id) {
    if (!currentUser || !sync.db) return;
    if (!confirm('Hapus sesi ini dari akun?')) return;
    try {
      await sync.db.ref('users/' + currentUser.uid + '/sessions/' + id).remove();
      accountStatus('Sesi dihapus dari akun.');
    } catch (e) { accountStatus('Gagal menghapus: ' + (e.message || e)); }
  }

  // ---------- Riwayat pertandingan (account-bound) ----------
  function historyCacheKey() { return HISTORY_CACHE_KEY + '_' + (currentUser?.uid || 'anon'); }

  function loadHistoryCache() {
    try {
      const raw = JSON.parse(localStorage.getItem(historyCacheKey()) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  }

  function saveHistoryCache() {
    try { localStorage.setItem(historyCacheKey(), JSON.stringify(myHistory.slice(0, 50))); } catch {}
  }

  function historyFromValue(val) {
    const entries = Object.entries(val || {}).map(([id, item]) => ({
      id,
      session: item?.session || null,
      standings: Array.isArray(item?.standings) ? item.standings : null,
      endedAt: Number(item?.endedAt) || 0,
      startedAt: Number(item?.startedAt) || 0,
      ownerUid: item?.ownerUid || null,
      ownerEmail: item?.ownerEmail || '',
      coHosts: Array.isArray(item?.coHosts) ? item.coHosts : []
    })).filter(x => x.session);
    return entries.sort((a, b) => b.endedAt - a.endedAt).slice(0, 50);
  }

  function subscribeHistory() {
    if (!sync.db || !currentUser) return;
    if (sync.historyRef) { try { sync.historyRef.off(); } catch {} sync.historyRef = null; }
    sync.historyRef = sync.db.ref('users/' + currentUser.uid + '/history');
    sync.historyRef.on('value', (snap) => {
      myHistory = historyFromValue(snap.val());
      saveHistoryCache();
      renderHistoryList();
      if (currentHistoryId && !myHistory.some(h => h.id === currentHistoryId)) closeHistoryDetail();
    }, (err) => accountStatus('Gagal memuat riwayat: ' + (err?.message || err)));
  }

  function sessionHasScores(session) {
    return !!session && Array.isArray(session.rounds) && session.rounds.some(r => roundHasScores(r, session));
  }

  function makeHistoryRecord(snapshot) {
    const id = snapshot.sharedId || uid();
    // Jangan klaim sesi host lain sebagai milik peserta yang ikut lewat link.
    // Identitas host hanya diisi dari snapshot; currentUser cuma fallback untuk
    // sesi lokal lama yang belum punya owner sama sekali.
    const legacyLocal = !snapshot.ownerUid && !snapshot.ownerEmail && !snapshot.creatorToken;
    const localCreator = snapshot.creatorToken === LOCAL_OWNER_ID && !!currentUser;
    const ownerUid = snapshot.ownerUid || (legacyLocal || localCreator ? currentUser?.uid || null : null);
    const ownerEmail = snapshot.ownerEmail ||
      (ownerUid && currentUser && ownerUid === currentUser.uid ? (currentUser.email || currentUser.displayName || '') : '');
    return {
      id,
      session: snapshot,
      standings: computeStandings(snapshot),
      startedAt: Number(snapshot.createdAt) || 0,
      endedAt: Number(snapshot.finishedAt) || Date.now(),
      ownerUid,
      ownerEmail,
      coHosts: getCoHosts(snapshot)
    };
  }

  async function archiveSnapshot(snapshot, opts = {}) {
    const record = makeHistoryRecord(snapshot);
    myHistory = [record, ...myHistory.filter(h => h.id !== record.id)].sort((a, b) => b.endedAt - a.endedAt).slice(0, 50);
    saveHistoryCache();
    renderHistoryList();
    if (sync.db && currentUser) {
      try {
        await sync.db.ref('users/' + currentUser.uid + '/history/' + record.id).set(record);
        if (!opts.silent) toast('Pertandingan disimpan ke riwayat akun.');
      } catch (e) { accountStatus('Gagal menyimpan riwayat: ' + (e.message || e)); }
    } else if (!opts.silent) {
      toast('Pertandingan disimpan di riwayat perangkat. Masuk akun untuk sinkron.');
    }
    return true;
  }

  async function archiveCurrentSession(opts = {}) {
    const session = getSession();
    if (!session) { if (!opts.silent) toast('Belum ada sesi untuk disimpan.'); return false; }
    if (!isSessionOwner(session)) { if (!opts.silent) toast('Hanya host utama yang bisa menyimpan riwayat.'); return false; }
    if (!sessionHasScores(session) && !opts.force) {
      if (!opts.silent) toast('Belum ada skor untuk disimpan ke riwayat.');
      return false;
    }
    return archiveSnapshot(clone(session), opts);
  }

  async function deleteHistory(id) {
    if (!confirm('Hapus pertandingan ini dari riwayat?')) return;
    try {
      if (sync.db && currentUser) await sync.db.ref('users/' + currentUser.uid + '/history/' + id).remove();
      myHistory = myHistory.filter(h => h.id !== id);
      saveHistoryCache();
      renderHistoryList();
      if (currentHistoryId === id) closeHistoryDetail();
      toast('Pertandingan dihapus dari riwayat.');
    } catch (e) { accountStatus('Gagal menghapus riwayat: ' + (e.message || e)); }
  }

  function historyCanManage(record) {
    if (!record || !currentUser) return false;
    if (!record.ownerUid || record.ownerUid === currentUser.uid) return true;
    const email = (currentUser.email || '').trim().toLowerCase();
    return (Array.isArray(record.coHosts) ? record.coHosts : []).some(c =>
      (c?.uid && c.uid === currentUser.uid) ||
      (c?.email && String(c.email).trim().toLowerCase() === email && !!email)
    );
  }

  // ---------- Profil pemain / host di halaman utama ----------
  const profileKey = (value) => String(value || '').trim().toLowerCase();
  const profileNameFromEmail = (email) => {
    const local = String(email || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
    return local ? local.replace(/\b\w/g, ch => ch.toUpperCase()) : '';
  };
  const userName = (user = currentUser) => {
    if (!user) return '';
    return String(user.displayName || '').trim() || profileNameFromEmail(user.email) || 'Pemain';
  };
  const userEmail = (user = currentUser) => String(user?.email || '').trim().toLowerCase();

  function identityMatches(name, identity) {
    const a = profileKey(name);
    const b = profileKey(identity);
    if (!a || !b) return false;
    if (a === b) return true;
    const local = profileKey(String(identity).includes('@') ? profileNameFromEmail(identity) : String(identity));
    return !!local && (a === local || (local.length >= 3 && (a.includes(local) || local.includes(a))));
  }

  function freshProfile(name) {
    return {
      key: profileKey(name),
      name: String(name || '').trim(),
      sessionsSet: new Set(),
      hostedSet: new Set(),
      coHostedSet: new Set(),
      played: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      lastAt: 0,
      hasAccount: false,
      isMe: false
    };
  }

  function profileOwnerOf(h) {
    const s = h?.session || {};
    const localCreator = s.creatorToken === LOCAL_OWNER_ID && !!currentUser;
    return {
      uid: s.ownerUid || h?.ownerUid || (localCreator ? currentUser.uid : ''),
      email: s.ownerEmail || h?.ownerEmail || (localCreator ? (currentUser.email || currentUser.displayName || '') : '')
    };
  }

  function profileCoHostsOf(h) {
    if (Array.isArray(h?.coHosts) && h.coHosts.length) return h.coHosts;
    return getCoHosts(h?.session || {});
  }

  function buildLocalProfiles() {
    const map = new Map();
    const ensure = (name) => {
      const key = profileKey(name);
      if (!key) return null;
      if (!map.has(key)) map.set(key, freshProfile(name));
      return map.get(key);
    };
    for (const h of myHistory) {
      const s = h.session;
      if (!s) continue;
      const standings = Array.isArray(h.standings) ? h.standings : computeStandings(s);
      const statsById = new Map(standings.map(st => [st.id, st]));
      const owner = profileOwnerOf(h);
      const ownerIdentity = owner.email || owner.uid || '';
      const coHosts = profileCoHostsOf(h);

      for (const player of (s.players || [])) {
        const p = ensure(player.name);
        if (!p) continue;
        p.sessionsSet.add(h.id);
        p.lastAt = Math.max(p.lastAt, Number(h.endedAt) || 0);
        const st = statsById.get(player.id);
        if (st) {
          p.played += Number(st.played) || 0;
          p.wins += Number(st.wins) || 0;
          p.losses += Number(st.losses) || 0;
          p.draws += Number(st.draws) || 0;
        }
        if (ownerIdentity && identityMatches(player.name, ownerIdentity)) {
          p.hostedSet.add(h.id);
          p.hasAccount = true;
        }
        if (coHosts.some(c => identityMatches(player.name, c.email || c.uid || ''))) {
          p.coHostedSet.add(h.id);
          p.hasAccount = true;
        }
      }

      if (ownerIdentity) {
        const ownerProfile = ensure(profileNameFromEmail(ownerIdentity) || ownerIdentity);
        if (ownerProfile) {
          ownerProfile.sessionsSet.add(h.id);
          ownerProfile.hostedSet.add(h.id);
          ownerProfile.hasAccount = true;
          ownerProfile.lastAt = Math.max(ownerProfile.lastAt, Number(h.endedAt) || 0);
        }
      }
      coHosts.forEach(c => {
        const label = profileNameFromEmail(c?.email) || c?.email || c?.uid || 'Host tambahan';
        const p = ensure(label);
        if (!p) return;
        p.sessionsSet.add(h.id);
        p.coHostedSet.add(h.id);
        p.hasAccount = true;
        p.lastAt = Math.max(p.lastAt, Number(h.endedAt) || 0);
      });
    }

    return Array.from(map.values()).map(p => ({
      ...p,
      sessions: p.sessionsSet.size,
      hosted: p.hostedSet.size,
      coHosted: p.coHostedSet.size
    }));
  }

  function computeMyProfileStats() {
    const stats = {
      sessions: myHistory.length,
      played: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      hosted: 0,
      coHosted: 0,
      active: mySessions.length
    };
    for (const h of myHistory) {
      if (currentUser) {
        const owner = profileOwnerOf(h);
        const isOwner = (!!owner.uid && owner.uid === currentUser.uid) ||
          (!owner.uid && !!userEmail() && profileKey(owner.email) === userEmail());
        const isCo = !isOwner && profileCoHostsOf(h).some(c =>
          (c?.uid && c.uid === currentUser.uid) ||
          (!!userEmail() && profileKey(c?.email) === userEmail())
        );
        if (isOwner) stats.hosted++;
        else if (isCo) stats.coHosted++;
      }
      const standings = Array.isArray(h.standings) ? h.standings : computeStandings(h.session);
      const mine = standings.find(st => identityMatches(st.name, userName() || userEmail()));
      if (mine) {
        stats.played += Number(mine.played) || 0;
        stats.wins += Number(mine.wins) || 0;
        stats.losses += Number(mine.losses) || 0;
        stats.draws += Number(mine.draws) || 0;
      }
    }
    return stats;
  }

  function mergeProfiles(localProfiles) {
    const map = new Map(localProfiles.map(p => [p.key, p]));
    for (const cloud of publicProfiles) {
      const name = cloud.name || profileNameFromEmail(cloud.email) || 'Pemain';
      const key = profileKey(name);
      if (!key) continue;
      const existing = map.get(key) || freshProfile(name);
      const stats = cloud.stats || {};
      existing.sessions = Math.max(existing.sessions || 0, Number(stats.sessions) || 0);
      existing.played = Math.max(existing.played || 0, Number(stats.played) || 0);
      existing.wins = Math.max(existing.wins || 0, Number(stats.wins) || 0);
      existing.losses = Math.max(existing.losses || 0, Number(stats.losses) || 0);
      existing.draws = Math.max(existing.draws || 0, Number(stats.draws) || 0);
      existing.hosted = Math.max(existing.hosted || 0, Number(stats.hosted) || 0);
      existing.coHosted = Math.max(existing.coHosted || 0, Number(stats.coHosted) || 0);
      existing.hasAccount = true;
      existing.lastAt = Math.max(existing.lastAt || 0, Number(cloud.updatedAt) || 0);
      map.set(key, existing);
    }
    if (currentUser) {
      const myKey = profileKey(userName());
      const my = map.get(myKey) || freshProfile(userName());
      const stats = computeMyProfileStats();
      my.name = userName();
      my.sessions = Math.max(my.sessions || 0, stats.sessions);
      my.played = Math.max(my.played || 0, stats.played);
      my.wins = Math.max(my.wins || 0, stats.wins);
      my.losses = Math.max(my.losses || 0, stats.losses);
      my.draws = Math.max(my.draws || 0, stats.draws);
      my.hosted = Math.max(my.hosted || 0, stats.hosted);
      my.coHosted = Math.max(my.coHosted || 0, stats.coHosted);
      my.hasAccount = true;
      my.isMe = true;
      map.set(myKey, my);
    }
    return Array.from(map.values()).sort((a, b) => {
      if (!!b.isMe !== !!a.isMe) return b.isMe ? 1 : -1;
      if (!!b.hasAccount !== !!a.hasAccount) return b.hasAccount ? 1 : -1;
      return (b.played || b.sessions || 0) - (a.played || a.sessions || 0) || String(a.name).localeCompare(String(b.name), 'id');
    });
  }

  function profileBadges(p) {
    return [
      p.isMe ? `<span class="profile-badge me">${escapeHtml(t('profile.badge.me'))}</span>` : '',
      p.hasAccount ? `<span class="profile-badge account">${escapeHtml(t('profile.badge.account'))}</span>` : '',
      p.hosted ? `<span class="profile-badge host">${escapeHtml(t('profile.badge.host'))}</span>` : '',
      p.coHosted ? `<span class="profile-badge cohost">${escapeHtml(t('profile.badge.cohost'))}</span>` : ''
    ].join('');
  }

  function profileCardHtml(p) {
    const initial = (String(p.name || '?').trim().charAt(0) || '?').toUpperCase();
    const coHostMeta = p.coHosted ? ` • ${escapeHtml(t('profile.meta.cohosted', { n: p.coHosted }))}` : '';
    return `<div class="profile-card${p.isMe ? ' me' : ''}">
      <div class="profile-card-head">
        <div class="avatar profile-avatar">${escapeHtml(initial)}</div>
        <div class="profile-card-id">
          <div class="profile-name">${escapeHtml(p.name || t('role.player'))}</div>
          <div class="profile-badges">${profileBadges(p)}</div>
        </div>
      </div>
      <div class="profile-stats">
        <div><strong>${p.sessions || 0}</strong><span>${escapeHtml(t('profile.stat.sessions'))}</span></div>
        <div><strong>${p.played || 0}</strong><span>${escapeHtml(t('profile.stat.matches'))}</span></div>
        <div><strong>${p.hosted || 0}</strong><span>${escapeHtml(t('profile.stat.hosted'))}</span></div>
      </div>
      <div class="profile-meta">${escapeHtml(t('profile.meta.wld', { w: p.wins || 0, l: p.losses || 0, d: p.draws || 0 }))}${coHostMeta}</div>
    </div>`;
  }
  function renderHomeDashboard() {
    const loggedIn = !!currentUser;
    const loginBtn = $('btn-home-login');
    if (loginBtn) loginBtn.classList.toggle('hidden', loggedIn);
    const subtitle = $('home-profile-subtitle');
    if (subtitle) {
      subtitle.textContent = loggedIn
        ? t('home.subtitle.user', { name: userName() })
        : t('home.subtitle.default');
    }

    const hero = $('home-my-profile');
    if (hero) {
      if (!loggedIn) {
        hero.innerHTML = `<div class="profile-hero profile-hero-empty">
          <div>
            <strong>${escapeHtml(t('home.noAccount.title'))}</strong>
            <p class="muted small">${escapeHtml(t('home.noAccount.desc'))}</p>
          </div>
          <button class="btn btn-primary btn-sm" data-home-action="login">${escapeHtml(t('home.login'))}</button>
        </div>`;
      } else {
        const stats = computeMyProfileStats();
        const locale = currentLang === 'en' ? 'en-US' : 'id-ID';
        const recent = myHistory.slice(0, 3).map(h => {
          const owner = profileOwnerOf(h);
          const isOwner = (!!owner.uid && owner.uid === currentUser.uid) ||
            (!owner.uid && !!userEmail() && profileKey(owner.email) === userEmail());
          const isCo = !isOwner && profileCoHostsOf(h).some(c => (c?.uid && c.uid === currentUser.uid) || (!!userEmail() && profileKey(c?.email) === userEmail()));
          const role = isOwner ? t('role.host') : (isCo ? t('role.cohost') : t('role.player'));
          const date = h.endedAt ? new Date(h.endedAt).toLocaleDateString(locale, { day: '2-digit', month: 'short' }) : '-';
          return `<button class="profile-recent-item" data-home-history-open="${escapeHtml(h.id)}">
            <span><strong>${escapeHtml(h.session?.name || t('history.matchFallback'))}</strong><small>${escapeHtml(date)} • ${escapeHtml(role)}</small></span>
            <span class="profile-recent-arrow">→</span>
          </button>`;
        }).join('');
        hero.innerHTML = `<div class="profile-hero">
          <div class="profile-hero-main">
            <div class="avatar profile-avatar hero">${escapeHtml((userName() || '?').trim().charAt(0).toUpperCase() || '?')}</div>
            <div>
              <div class="profile-name hero-name">${escapeHtml(userName())} <span class="profile-badge me">${escapeHtml(t('profile.badge.me'))}</span></div>
              <div class="profile-meta">${escapeHtml(currentUser.email || currentUser.displayName || '')}</div>
            </div>
          </div>
          <div class="profile-hero-stats">
            <div><strong>${stats.sessions}</strong><span>${escapeHtml(t('profile.stat.sessionsJoined'))}</span></div>
            <div><strong>${stats.played}</strong><span>${escapeHtml(t('profile.stat.matchesPlayed'))}</span></div>
            <div><strong>${stats.hosted}</strong><span>${escapeHtml(t('profile.stat.hosted'))}</span></div>
            <div><strong>${stats.coHosted}</strong><span>${escapeHtml(t('profile.badge.cohost'))}</span></div>
          </div>
          ${recent ? `<div class="profile-recent"><p class="eyebrow">${escapeHtml(t('profile.recent'))}</p>${recent}</div>` : `<p class="muted small">${escapeHtml(t('profile.noHistory'))}</p>`}
        </div>`;
      }
    }

  }
  function openHomeHistory() {
    if (!currentUser && !myHistory.length) { openAuthModal(); return; }
    renderMySessions();
    renderHistoryList();
    accountStatus('');
    document.querySelectorAll('.account-tab').forEach(t => t.classList.toggle('active', t.dataset.accountTab === 'history'));
    $('account-tab-sessions').classList.add('hidden');
    $('account-tab-history').classList.remove('hidden');
    $('library-modal').classList.remove('hidden');
  }

  function publishMyProfile() {
    if (!sync.db || !currentUser) return;
    const stats = computeMyProfileStats();
    const profile = {
      uid: currentUser.uid,
      name: userName(),
      stats: {
        sessions: stats.sessions,
        played: stats.played,
        wins: stats.wins,
        losses: stats.losses,
        draws: stats.draws,
        hosted: stats.hosted,
        coHosted: stats.coHosted
      },
      updatedAt: Date.now()
    };
    try {
      sync.db.ref('sessions/_profiles/' + currentUser.uid).set(profile).catch(() => {});
    } catch {}
  }

  function subscribePublicProfiles() {
    if (!sync.db) return;
    if (sync.profilesRef) { try { sync.profilesRef.off(); } catch {} sync.profilesRef = null; }
    sync.profilesRef = sync.db.ref('sessions/_profiles');
    sync.profilesRef.on('value', (snap) => {
      const val = snap.val() || {};
      publicProfiles = Object.entries(val)
        .map(([uid, item]) => ({ uid, ...(item || {}) }))
        .filter(item => item && item.name)
        .sort((a, b) => (Number(b.stats?.played) || 0) - (Number(a.stats?.played) || 0));
      renderHomeDashboard();
    }, () => {
      publicProfiles = [];
      renderHomeDashboard();
    });
  }

  function renderHistoryList() {
    const box = $('history-list');
    if (!box) return;
    const cloud = !!currentUser;
    if (!myHistory.length) {
      box.innerHTML = `<div class="session-library-empty">Belum ada riwayat. Klik <strong>Simpan Riwayat</strong> saat pertandingan selesai${cloud ? '' : ', atau masuk akun untuk menyinkronkan riwayat' }.</div>`;
      renderHomeDashboard();
      return;
    }
    box.innerHTML = myHistory.map((h) => {
      const s = h.session;
      const date = h.endedAt ? new Date(h.endedAt).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-';
      const fmt = FORMATS[s.format]?.label || s.format || 'Sesi';
      const matches = (s.rounds || []).reduce((n, r) => n + (r.matches || []).filter(m => isMatchComplete(m, s, r)).length, 0);
      const owner = profileOwnerOf(h);
      const isOwner = !!currentUser && ((!!owner.uid && owner.uid === currentUser.uid) ||
        (!owner.uid && !!userEmail() && profileKey(owner.email) === userEmail()));
      const isCo = !isOwner && !!currentUser && profileCoHostsOf(h).some(c => (c?.uid && c.uid === currentUser.uid) || (!!userEmail() && profileKey(c?.email) === userEmail()));
      const role = !cloud ? '' : (isOwner ? ' • Host utama' : (isCo ? ' • Co-host' : ' • Pemain'));
      return `<div class="session-library-item">
        <div class="session-library-info">
          <div class="session-library-title">${escapeHtml(s.name || 'Pertandingan tanpa nama')}</div>
          <div class="session-library-meta">${escapeHtml(fmt)} • ${s.players?.length || 0} pemain • ${s.rounds?.length || 0} ronde • ${matches} skor${role} • ${escapeHtml(date)}</div>
        </div>
        <div class="session-library-actions">
          <button class="btn btn-primary btn-sm" data-history-action="open" data-history-id="${escapeHtml(h.id)}">Lihat</button>
          ${historyCanManage(h) ? `<button class="btn btn-danger btn-sm" data-history-action="delete" data-history-id="${escapeHtml(h.id)}">Hapus</button>` : ''}
        </div>
      </div>`;
    }).join('');
    renderHomeDashboard();
  }

  const CROWN_ICON = '<svg class="crown-icon" viewBox="0 0 24 18" role="img" aria-label="Menang"><path d="M2 3.5l5.2 4.6L12 1l4.8 7.1L22 3.5 20 14H4zM4 15.5h16V18H4z"/></svg>';
  function renderHistoryScoresheet(session) {
    const wrap = $('history-tab-scores');
    if (!wrap) return;
    const rounds = Array.isArray(session.rounds) ? session.rounds : [];
    if (!rounds.length) { wrap.innerHTML = '<div class="muted">Belum ada ronde.</div>'; return; }
    // entityName juga mengenali tim dan pemain yang sudah dihapus dari sesi.
    const nameOf = (id) => escapeHtml(entityName(session, id));
    const played = rounds.reduce((n, r) => n + (r.matches || []).filter(m => isMatchComplete(m, session, r)).length, 0);
    const nameList = (ids) => (ids || []).map(nameOf).join(' + ');
    wrap.innerHTML = `<div class="history-date">Tanggal pertandingan: <strong>${escapeHtml(new Date(session.createdAt || Date.now()).toLocaleString('id-ID', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }))}</strong> - ${played} match selesai dari ${rounds.reduce((n, r) => n + (r.matches || []).length, 0)} match</div>` + rounds.map((r) => {
      const cards = (r.matches || []).map((m) => {
        const { s1, s2 } = matchScores(m, session, r);
        const complete = isMatchComplete(m, session, r);
        const w1 = complete && s1 > s2, w2 = complete && s2 > s1;
        const scored = complete || roundHasScores({ ...r, matches: [m] }, session);
        const teamRow = (ids, score, won) => `<div class="${won ? 'winner' : ''}">
              <span class="history-team">${won ? CROWN_ICON : ''}<span>${nameList(ids)}</span></span>
              <strong class="history-score">${scored ? score : '-'}</strong>
            </div>`;
        return `<div class="history-match">
          <div class="history-match-court">${escapeHtml(courtName(session, m.court))}</div>
          <div class="history-match-teams">
            ${teamRow(matchTeamIds(m).t1, s1, w1)}
            ${teamRow(matchTeamIds(m).t2, s2, w2)}
          </div>
          <div class="history-match-status">${complete ? 'Selesai' : 'Belum skor'}</div>
        </div>`;
      }).join('');
      const sit = (r.sitOutIds || []).map(nameOf).filter(n => n !== '?').join(', ');
      return `<div class="history-round">
        <div class="history-round-head"><strong>Ronde ${r.number}</strong><span>${(r.matches || []).length} match</span></div>
        <div class="history-matches">${cards || '<div class="muted small">Tidak ada match.</div>'}</div>
        ${sit ? `<div class="muted small" style="margin-top:8px;">Istirahat: ${sit}</div>` : ''}
      </div>`;
    }).join('');
  }

  function renderHistoryLeaderboard(record) {
    const tbody = $('history-leaderboard-body');
    if (!tbody) return;
    const standings = Array.isArray(record.standings) ? record.standings : computeStandings(record.session);
    if (!standings.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="6">Belum ada pemain.</td></tr>'; return; }
    tbody.innerHTML = standings.map((s, i) => {
      const diff = Number(s.diff) || 0;
      const cls = diff > 0 ? 'pos' : diff < 0 ? 'neg' : '';
      const text = diff > 0 ? `+${diff}` : String(diff);
      const rank = s.rank ?? (i + 1);
      const tieBadge = s.tieStatus === 'playoff'
        ? ` <span class="pill playoff">${escapeHtml(t('leaderboard.tie.playoffBadge'))}</span>`
        : (s.tieStatus === 'tied' ? ` <span class="pill tie">${escapeHtml(t('leaderboard.tie.sharedBadge'))}</span>` : '');
      return `<tr>
        <td class="rank ${rank <= 3 ? 'top' : ''}">${rank}</td>
        <td class="player-cell">${playerLinkHtml(s.id, s.name)}${tieBadge}${s.active === false ? ' <span class="muted small">(istirahat)</span>' : ''}</td>
        <td>${s.played ?? 0}</td>
        <td>${s.wins ?? 0}/${s.losses ?? 0}/${s.draws ?? 0}</td>
        <td><strong>${s.points ?? 0}</strong>${s.comp ? ` <span class="leaderboard-comp muted small">(+${s.comp})</span>` : ''}</td>
        <td class="${cls}">${text}</td>
      </tr>`;
    }).join('');
  }

  function setHistoryTab(tab) {
    document.querySelectorAll('.history-tab').forEach(b => b.classList.toggle('active', b.dataset.historyTab === tab));
    $('history-tab-scores').classList.toggle('hidden', tab !== 'scores');
    $('history-tab-leaderboard').classList.toggle('hidden', tab !== 'leaderboard');
  }

  function openHistory(id) {
    const record = myHistory.find(h => h.id === id);
    if (!record) { toast('Riwayat tidak ditemukan.'); return; }
    currentHistoryId = id;
    const s = record.session;
    const date = record.endedAt ? new Date(record.endedAt).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '-';
    $('history-detail-title').textContent = s.name || 'Pertandingan tanpa nama';
    const role = !currentUser ? '' : (!record.ownerUid || record.ownerUid === currentUser.uid ? 'Host utama' : (historyCanManage(record) ? 'Co-Host' : 'Host tambahan'));
    $('history-detail-meta').textContent = `${FORMATS[s.format]?.label || s.format || 'Sesi'} • ${s.players?.length || 0} pemain • ${s.courts || 0} court • ${s.rounds?.length || 0} ronde • ${date}${role ? ` • ${role}` : ''}`;
    renderHistoryScoresheet(s);
    renderHistoryLeaderboard(record);
    setHistoryTab('scores');
    $('history-modal').classList.remove('hidden');
  }

  function closeHistoryDetail() {
    currentHistoryId = null;
    $('history-modal').classList.add('hidden');
  }

  function openAuthModal() {
    if (!sync.enabled) initFirebaseIfConfigured();
    // Tetap dibuka saat offline: Roda Spin ada di sini dan tidak butuh akun.
    $('auth-status').textContent = !sync.enabled ? 'Akun belum bisa dipakai. Periksa koneksi internet lalu coba lagi.' : isSignedInUser()
      ? `Sedang login sebagai ${currentUser.email || currentUser.displayName}.`
      : (isAnonymousUser() ? t('account.guestMode') : '');
    $('auth-modal').classList.remove('hidden');
    applyAuthPersistence().catch(() => {});
  }

  // ---------- Remember Me (Firebase Auth persistence) ----------
  // Dicentang  -> browserLocalPersistence  (tetap login sampai Logout)
  // Tidak      -> browserSessionPersistence (login hilang saat tab/browser ditutup)
  const authPersist = { auth: null, mode: null };
  function wantedPersistenceMode() {
    const box = $('auth-remember');
    return (!box || box.checked) ? 'local' : 'session';
  }
  async function applyAuthPersistence() {
    if (!sync.auth || !window.firebase?.auth?.Auth?.Persistence) return;
    const mode = wantedPersistenceMode();
    if (authPersist.auth === sync.auth && authPersist.mode === mode) return;
    const P = firebase.auth.Auth.Persistence;
    await sync.auth.setPersistence(mode === 'local' ? P.LOCAL : P.SESSION);
    authPersist.auth = sync.auth;
    authPersist.mode = mode;
  }

  async function doLogin(register) {
    if (!sync.auth) { $('auth-status').textContent = 'Firebase Auth belum siap.'; return; }
    const email = $('auth-email').value.trim();
    const password = $('auth-password').value;
    if (!email || !password) { $('auth-status').textContent = 'Email dan password wajib diisi.'; return; }
    $('auth-status').textContent = register ? 'Membuat akun...' : 'Masuk...';
    try {
      await applyAuthPersistence();
      if (register) await sync.auth.createUserWithEmailAndPassword(email, password);
      else await sync.auth.signInWithEmailAndPassword(email, password);
      $('auth-modal').classList.add('hidden');
      $('auth-password').value = '';
      toast(register ? 'Akun berhasil dibuat.' : 'Berhasil masuk.');
    } catch (e) { $('auth-status').textContent = authError(e); }
  }

  async function doGoogleLogin() {
    if (!sync.auth || !window.firebase?.auth?.GoogleAuthProvider) {
      $('auth-status').textContent = 'Firebase Auth belum siap.';
      return;
    }
    $('auth-status').textContent = 'Membuka Google...';
    try {
      // Biasanya sudah diterapkan saat modal dibuka / checkbox diubah, jadi tidak ada await
      // yang menunda popup (penting agar tidak diblokir browser).
      if (authPersist.auth !== sync.auth || authPersist.mode !== wantedPersistenceMode()) await applyAuthPersistence();
      await sync.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
      $('auth-modal').classList.add('hidden');
      toast('Berhasil masuk dengan Google.');
    } catch (e) {
      if (e?.code === 'auth/popup-blocked' || e?.code === 'auth/operation-not-supported-in-this-environment') {
        try { await sync.auth.signInWithRedirect(new firebase.auth.GoogleAuthProvider()); return; } catch (err) { e = err; }
      }
      $('auth-status').textContent = authError(e);
    }
  }

  async function doLogout() {
    accountStatus('Keluar...');
    try {
      if (sync.auth?.currentUser) await sync.auth.signOut();
      else {
        currentUser = null;
        mySessions = [];
        myHistory = loadHistoryCache();
        sync.autoRestoreFor = null;
        renderAccountUI();
        renderHistoryList();
        render();
      }
      $('account-modal').classList.add('hidden');
      toast('Berhasil keluar.');
    } catch (e) {
      accountStatus('Gagal keluar: ' + (e.message || e));
      toast('Gagal keluar.');
    }
  }

  async function saveDisplayName() {
    if (!isSignedInUser()) { accountStatus(t('account.nameLoginRequired')); return; }
    const input = $('account-display-name');
    const name = String(input?.value || '').trim().slice(0, 40);
    if (!name) { accountStatus(t('account.nameEmpty')); input?.focus(); return; }
    accountStatus(t('account.nameSaving'));
    try {
      if (sync.auth?.currentUser) await sync.auth.currentUser.updateProfile({ displayName: name });
      currentUser.displayName = name;
      renderAccountUI();
      render();
      toggleAccountForm('');
      accountStatus(t('account.nameSaved'));
      toast(t('account.nameSaved'));
    } catch (e) {
      accountStatus(t('account.nameFailed', { msg: e.message || e }));
    }
  }

  function renderFormatNote() {
    const fmt = $('session-format')?.value || 'americano';
    $('format-note').textContent = FORMATS[fmt]?.note || '';
  }
  function syncScoreModeUI() {
    const mode = $('session-score-mode').value;
    $('field-points').classList.toggle('hidden', mode !== 'points');
    $('field-tennis').classList.toggle('hidden', mode !== 'tennis');
    updateTennisTargetUI();
  }
  function syncRankingModeUI() {
    const mode = $('session-ranking-mode')?.value === 'wins' ? 'wins' : 'points';
    const help = $('ranking-mode-help');
    if (help) help.textContent = mode === 'wins' ? t('setup.ranking.wins.help') : t('setup.ranking.points.help');
  }

  const FORMAT_FAMILIES = {
    americano: ['americano','mixamericano'],
    mexicano: ['mexicano','mixicano'],
    koth: ['king'],
    bracket: ['knockout','group-stage-ko'],
    club: ['club-americano','club-mexicano','club-custom']
  };

  function syncFormatOptions(preferred) {
    const famEl = $('session-format-family');
    const fmtEl = $('session-format');
    if (!famEl || !fmtEl) return;
    const fam = famEl.value || 'americano';
    const opts = FORMAT_FAMILIES[fam] || FORMAT_FAMILIES.americano;
    const want = preferred && opts.includes(preferred) ? preferred : opts[0];
    fmtEl.innerHTML = opts.map(v => `<option value="${v}">${escapeHtml(FORMATS[v]?.label || v)}</option>`).join('');
    fmtEl.value = want;
  }

  function syncFormatFamilyFromFormat(fmt) {
    const famEl = $('session-format-family');
    if (!famEl) return 'americano';
    const found = Object.entries(FORMAT_FAMILIES).find(([, vals]) => vals.includes(fmt));
    const fam = found ? found[0] : 'americano';
    famEl.value = fam;
    return fam;
  }

  function syncFormatUI() {
    const fmt = $('session-format')?.value || 'americano';
    const showRounds = isAmericanoFamily(fmt) || isKothFamily(fmt) || fmt === 'club-custom' || fmt === 'group-stage-ko';
    $('field-americano-rounds').classList.toggle('hidden', !showRounds);
    $('field-winner-gap').classList.toggle('hidden', !(fmt === 'americano' || fmt === 'mixamericano'));
    $('field-mexicano-pairing').classList.toggle('hidden', !isMexicanoFamily(fmt));
    const bracket = $('field-bracket-type'); if (bracket) bracket.classList.toggle('hidden', !isBracketFamily(fmt));
    const third = $('field-third-place'); if (third) third.classList.toggle('hidden', !isBracketFamily(fmt));
    const gcount = $('field-group-count'); if (gcount) gcount.classList.toggle('hidden', fmt !== 'group-stage-ko');
    const gadv = $('field-group-advance'); if (gadv) gadv.classList.toggle('hidden', fmt !== 'group-stage-ko');
    const rsc = $('field-round-scoring'); if (rsc) rsc.classList.toggle('hidden', !(fmt === 'knockout' || fmt === 'group-stage-ko'));
    const roundsLabel = $('label-rounds');
    if (roundsLabel) roundsLabel.textContent = fmt === 'group-stage-ko' ? t('setup.rounds.groupStage') : t('setup.rounds');
  }

  function courtName(session, court) {
    const custom = session?.courtNames?.[Number(court) - 1];
    return (typeof custom === 'string' && custom.trim()) ? custom.trim() : `Court ${court}`;
  }

  function courtNameInputs(values, editable) {
    return Array.from({ length: Math.max(1, Math.min(50, values.length)) }, (_, i) => {
      const val = escapeHtml(values[i] || '');
      return `<label class="field court-name-row"><span>Court ${i + 1}</span><input type="text" maxlength="24" data-court-name="${i}" placeholder="${editable ? `Court ${i + 1}` : 'Hitam / Biru / Pink'}" value="${val}"></label>`;
    }).join('');
  }

  function readCourtNameInputs(wrap) {
    if (!wrap) return [];
    return [...wrap.querySelectorAll('[data-court-name]')]
      .sort((a, b) => Number(a.dataset.courtName) - Number(b.dataset.courtName))
      .map(i => i.value.trim().slice(0, 24));
  }

  function renderSetupCourtNames() {
    const wrap = $('setup-court-names');
    if (!wrap) return;
    const count = Math.max(1, Math.min(50, parseInt($('session-courts').value, 10) || 1));
    const values = Array.from({ length: count }, (_, i) => state._courtNames?.[i] || '');
    wrap.innerHTML = courtNameInputs(values, false);
  }

  function renderCourtNameModal(count = null, baseNames = null) {
    const session = getSession();
    const wrap = $('court-name-inputs');
    if (!session || !wrap) return;
    const countInput = $('session-court-count-input');
    const total = clampInt(count ?? countInput?.value ?? session.courts, 1, 50, session.courts);
    if (countInput) countInput.value = total;
    const base = baseNames || readCourtNameInputs(wrap);
    const values = Array.from({ length: total }, (_, i) => base[i] ?? session.courtNames?.[i] ?? '');
    wrap.innerHTML = courtNameInputs(values, true);

    const hint = $('court-count-hint');
    if (hint) {
      const active = activePlayers(session);
      let max = Math.floor(active.length / 4);
      if (isMixedFormat(session.format)) {
        const gm = genderMapFor(session);
        const men = active.filter(p => gm.get(p.id) === 'M').length;
        const women = active.filter(p => gm.get(p.id) === 'F').length;
        max = Math.min(max, Math.floor(men / 2), Math.floor(women / 2));
      }
      hint.textContent = max >= 1
        ? `Dengan ${active.length} pemain aktif, maksimal ${max} court bisa terisi penuh.`
        : 'Butuh minimal 4 pemain aktif untuk mengisi court.';
    }
  }

  function saveCourtSettings() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const count = clampInt($('session-court-count-input').value, 1, 50, session.courts);
    const names = readCourtNameInputs($('court-name-inputs'));
    const courtNames = Array.from({ length: count }, (_, i) => names[i] || '');
    const changed = count !== session.courts;
    session.courts = count;
    session.courtNames = courtNames;

    let rebuilt = 0;
    if (changed && session.rounds.length) {
      // Cari ronde pertama yang belum ada skornya setelah ronde terakhir yang
      // sudah diisi. Semua ronde kosong itu disusun ulang sekaligus; ronde
      // berskor tidak pernah diubah.
      let lastScored = -1;
      session.rounds.forEach((r, i) => { if (roundHasScores(r, session)) lastScored = i; });
      rebuilt = rebuildRoundsFrom(session, lastScored + 1);
    }

    saveState();
    render();
    $('court-modal').classList.add('hidden');
    toast(changed
      ? `Jumlah court jadi ${count}.${rebuilt ? ` ${rebuilt} ronde disusun ulang.` : ' Ronde berjalan dipertahankan; jumlah baru dipakai di ronde berikutnya.'}`
      : 'Nama court diperbarui.');
  }

  function getSetupPlayers() {
    return (state._setupPlayers || []);
  }
  function setSetupPlayers(players) {
    state._setupPlayers = players;
  }

  // Daftar pemain dan link ReClub hanya berlaku untuk satu pertandingan.
  // Setelah sesi dimulai / selesai, draft dikosongkan supaya pertandingan baru
  // benar-benar mulai dari nol dan host wajib menempel link ReClub baru.
  function resetSetupDraft() {
    state._setupPlayers = [];
    state._setupPairs = [];
    state._setupPairPools = {};
    state._setupGenders = {};
    state._reclub = defaultReclubInfo();
    state._draftScope = DRAFT_SCOPE_VERSION;
    const urlInput = $('reclub-url-input');
    if (urlInput) urlInput.value = '';
    const auto = $('reclub-auto');
    if (auto) auto.checked = true;
  }

  function genderOptionsHtml(selected) {
    const g = normalizeGender(selected);
    return [
      `<option value="" ${g ? '' : 'selected'}>-</option>`,
      `<option value="M" ${g === 'M' ? 'selected' : ''}>M</option>`,
      `<option value="F" ${g === 'F' ? 'selected' : ''}>F</option>`
    ].join('');
  }

  function renderSetupPlayers() {
    const list = getSetupPlayers();
    $('player-count').textContent = String(list.length);
    const wrap = $('setup-player-list');
    wrap.innerHTML = '';
    list.forEach((name, idx) => {
      const g = getSetupGender(name);
      const chip = document.createElement('div');
      chip.className = 'player-chip';
      chip.innerHTML = `<span>${escapeHtml(name)}</span><select class="gender-select" data-setup-gender="${idx}" title="${t('setup.playerGenderAria')}">${genderOptionsHtml(g)}</select><button class="chip-remove" data-idx="${idx}" title="${t('common.delete')}">&times;</button>`;
      wrap.appendChild(chip);
    });
    renderSetupPairs();
  }

  function addSetupPlayer() {
    const input = $('player-name-input');
    const name = input.value.trim();
    if (!name) return;
    const list = getSetupPlayers();
    if (list.some(n => n.toLowerCase() === name.toLowerCase())) { toast('Nama pemain sudah ada.'); return; }
    list.push(name);
    setSetupGenders(Object.assign(getSetupGenders(), { [setupGenderKey(name)]: normalizeGender($('player-gender-input')?.value) }));
    setSetupPlayers(list);
    input.value = '';
    input.focus();
    renderSetupPlayers();
  syncFormatFamilyFromFormat($('session-format')?.value || 'americano');
  syncFormatOptions($('session-format')?.value || 'americano');
    saveState();
  }

  function removeSetupPlayer(idx) {
    const list = getSetupPlayers();
    const removed = list[idx];
    list.splice(idx, 1);
    if (removed) {
      removeSetupGender(removed);
      // Jangan langsung muncul lagi saat auto-refresh ReClub berjalan.
      const key = setupGenderKey(removed);
      const info = state._reclub;
      if (info && Array.isArray(info.seen) && info.seen.includes(key) && Array.isArray(info.ignored)) {
        if (!info.ignored.includes(key)) info.ignored.push(key);
      }
    }
    setSetupPlayers(list);
    renderSetupPlayers();
    saveState();
  }

  function getSetupPairs() { return Array.isArray(state._setupPairs) ? state._setupPairs : []; }
  function setSetupPairs(pairs) { state._setupPairs = pairs; }

  // v39: pilihan pool manual per Fixed Partner (hanya Group Stage + Knockout).
  // Disimpan terpisah dari daftar pasangan supaya format draft lama tetap valid.
  // Nilai -1 / tidak ada = Auto; 0 = Pool A; 1 = Pool B; dst.
  function setupPairKey(p) { return `${p[0]}\u0001${p[1]}`; }
  function getSetupPairPools() {
    if (!state._setupPairPools || typeof state._setupPairPools !== 'object' || Array.isArray(state._setupPairPools)) state._setupPairPools = {};
    return state._setupPairPools;
  }
  function getSetupPairPool(p) {
    const v = getSetupPairPools()[setupPairKey(p)];
    return Number.isInteger(v) && v >= 0 ? v : -1;
  }
  function setSetupPairPool(p, pool) {
    const map = getSetupPairPools();
    const key = setupPairKey(p);
    if (Number.isInteger(pool) && pool >= 0) map[key] = pool; else delete map[key];
  }
  function setupGroupCount() {
    return Math.max(1, Math.min(16, parseInt($('session-group-count')?.value, 10) || 2));
  }
  function setupUsesManualPools() {
    return ($('session-format')?.value === 'group-stage-ko') && setupGroupCount() >= 2;
  }
  function poolLetter(i) {
    // A..Z lalu AA, AB, ... (jumlah grup maksimal 16, jadi cukup A..P).
    let n = i, out = '';
    do { out = String.fromCharCode(65 + (n % 26)) + out; n = Math.floor(n / 26) - 1; } while (n >= 0);
    return out;
  }
  function poolName(i) { return `Pool ${poolLetter(i)}`; }

  function addSetupPair() {
    const a = $('setup-pair-a').value;
    const b = $('setup-pair-b').value;
    const names = getSetupPlayers();
    if (!a || !b || a === b) { toast('Pilih dua pemain berbeda.'); return; }
    if (!names.includes(a) || !names.includes(b)) { toast('Pemain belum terdaftar.'); return; }
    if (isMixedFormat($('session-format').value)) {
      const ga = getSetupGender(a), gb = getSetupGender(b);
      if (!ga || !gb || ga === gb) {
        toast('Format mix butuh pasangan M + F. Isi gender kedua pemain.');
        return;
      }
    }
    const pairs = getSetupPairs();
    if (pairs.some(p => p.includes(a) || p.includes(b))) { toast('Pemain sudah masuk pasangan lain.'); return; }
    pairs.push([a, b]);
    setSetupPairs(pairs);
    renderSetupPlayers();
    saveState();
    toast(`${a} + ${b} dikunci sebagai pasangan.`);
  }

  function removeSetupPair(idx) {
    const pairs = getSetupPairs();
    if (idx < 0 || idx >= pairs.length) return;
    const removed = pairs.splice(idx, 1)[0];
    if (removed) setSetupPairPool(removed, -1);
    setSetupPairs(pairs);
    renderSetupPlayers();
    saveState();
  }

  function renderSetupPairs() {
    const names = getSetupPlayers();
    setSetupPairs(getSetupPairs().filter(p => Array.isArray(p) && p.length === 2 && names.includes(p[0]) && names.includes(p[1])));
    const pairs = getSetupPairs();
    $('setup-pair-count').textContent = String(pairs.length);
    const aSel = $('setup-pair-a'), bSel = $('setup-pair-b');
    const oldA = aSel.value, oldB = bSel.value;
    const options = names.map(n => {
      const g = getSetupGender(n);
      return `<option value="${escapeHtml(n)}">${escapeHtml(n)}${g ? ` (${g})` : ''}</option>`;
    }).join('');
    aSel.innerHTML = `<option value="">${t('setup.choosePlayerA')}</option>` + options;
    bSel.innerHTML = `<option value="">${t('setup.choosePlayerB')}</option>` + options;
    if (names.includes(oldA)) aSel.value = oldA;
    if (names.includes(oldB)) bSel.value = oldB;
    const list = $('setup-pair-list');
    list.innerHTML = '';
    const manualPools = setupUsesManualPools();
    const gCount = setupGroupCount();
    // Buang pilihan pool milik pasangan yang sudah dilepas.
    const validKeys = new Set(pairs.map(setupPairKey));
    const poolMap = getSetupPairPools();
    Object.keys(poolMap).forEach(k => { if (!validKeys.has(k)) delete poolMap[k]; });
    pairs.forEach((p, idx) => {
      const chip = document.createElement('div');
      chip.className = 'pair-chip';
      let poolHtml = '';
      if (manualPools) {
        const cur = getSetupPairPool(p);
        const opts = [`<option value="-1" ${cur < 0 || cur >= gCount ? 'selected' : ''}>Auto</option>`]
          .concat(Array.from({ length: gCount }, (_, i) => `<option value="${i}" ${cur === i ? 'selected' : ''}>${poolName(i)}</option>`));
        poolHtml = `<select class="pair-pool-select" data-setup-pair-pool="${idx}" title="${escapeHtml(t('setup.pairPool'))}" aria-label="${escapeHtml(t('setup.pairPool'))}">${opts.join('')}</select>`;
      }
      chip.innerHTML = `<span>${escapeHtml(p[0])} + ${escapeHtml(p[1])}</span>${poolHtml}<button class="chip-remove" data-remove-setup-pair="${idx}" title="${t('setup.releasePair')}">&times;</button>`;
      list.appendChild(chip);
    });
    const note = $('setup-pair-pool-note');
    if (note) {
      note.classList.toggle('hidden', !manualPools || !pairs.length);
      note.textContent = t('setup.pairPoolHelp');
    }
  }

  function onSetupPairPoolChange(e) {
    const sel = e.target.closest('[data-setup-pair-pool]');
    if (!sel) return;
    const pair = getSetupPairs()[Number(sel.dataset.setupPairPool)];
    if (!pair) return;
    const v = parseInt(sel.value, 10);
    setSetupPairPool(pair, Number.isInteger(v) && v >= 0 ? v : -1);
    saveState();
  }

  function reClubTargetUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    let m = s.match(/reclub\.co\/(?:[a-z]{2}\/)?m\/([A-Za-z0-9]+)/i);
    if (m) return `https://reclub.co/m/${m[1]}`;
    m = s.match(/discover\.reclub\.co\/meet\/([A-Za-z0-9]+)/i);
    if (m) return `https://discover.reclub.co/meet/${m[1]}`;
    m = s.match(/reclub\.co\/meet\/([A-Za-z0-9]+)/i);
    if (m) return `https://discover.reclub.co/meet/${m[1]}`;
    return '';
  }

  function readReclubCache() {
    try {
      const parsed = JSON.parse(localStorage.getItem(RECLUB_CACHE_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch { return {}; }
  }

  function writeReclubCache(cache) {
    try { localStorage.setItem(RECLUB_CACHE_KEY, JSON.stringify(cache)); } catch {}
  }

  function cachedReClubHtml(target, maxAge = RECLUB_CACHE_MS) {
    const hit = readReclubCache()[target];
    if (!hit?.html || !hit.at) return '';
    return Date.now() - hit.at <= maxAge ? hit.html : '';
  }

  function fetchOneProxy(url, signal) {
    return new Promise((resolve) => {
      const controller = new AbortController();
      const onAbort = () => controller.abort();
      if (signal) {
        if (signal.aborted) controller.abort();
        else signal.addEventListener('abort', onAbort);
      }
      const timer = setTimeout(() => controller.abort(), RECLUB_TIMEOUT_MS);
      fetch(url, { cache: 'no-store', signal: controller.signal })
        .then(res => res.ok ? res.text() : Promise.reject(new Error('HTTP ' + res.status)))
        .then(text => resolve(text && text.length > 200 ? text : ''))
        .catch(() => resolve(''))
        .finally(() => {
          clearTimeout(timer);
          if (signal) signal.removeEventListener('abort', onAbort);
        });
    });
  }

  // Tembak semua proxy bersamaan dan pakai respons valid pertama. Kalau ada
  // yang sukses, request lain langsung dibatalkan supaya tidak menunggu 150 detik.
  async function fetchReClubHtml(target, opts = {}) {
    if (!opts.force) {
      const fresh = cachedReClubHtml(target);
      if (fresh) {
        // Stale-while-revalidate: pakai cache instan, perbarui di belakang.
        fetchReClubHtml(target, { force: true, background: true });
        return fresh;
      }
    }
    if (reclubInflight.has(target)) return reclubInflight.get(target);

    const task = (async () => {
      const encoded = encodeURIComponent(target);
      const encodedHttp = encodeURIComponent(target.replace(/^https:\/\//, 'http://'));
      const bare = target.replace(/^https?:\/\//, '');
      const cb = '_=' + Date.now();
      const urls = [
        `https://r.jina.ai/http://${bare}`,
        `https://corsproxy.io/?${encoded}`,
        `https://api.allorigins.win/raw?url=${encoded}&${cb}`,
        `https://api.codetabs.com/v1/proxy?quest=${encoded}&${cb}`,
        `https://api.allorigins.win/raw?url=${encodedHttp}&${cb}`
      ];
      const controller = new AbortController();
      const attempts = urls.map(url => fetchOneProxy(url, controller.signal));
      const html = await new Promise((resolve) => {
        let done = false, pending = attempts.length;
        attempts.forEach(p => p.then(text => {
          pending--;
          if (!done && text) { done = true; controller.abort(); resolve(text); }
          else if (!done && pending === 0) resolve('');
        }));
      });
      return html;
    })().then((html) => {
      reclubInflight.delete(target);
      if (html) {
        const cache = readReclubCache();
        cache[target] = { html, at: Date.now() };
        // Simpan hanya beberapa link terakhir agar localStorage tidak membengkak.
        const keys = Object.keys(cache).slice(-8);
        writeReclubCache(Object.fromEntries(keys.map(k => [k, cache[k]])));
      }
      return html;
    }).catch(() => {
      reclubInflight.delete(target);
      return '';
    });

    reclubInflight.set(target, task);
    return task;
  }

  function nuxtResolve(data, value, depth = 0) {
    if (depth > 10) return '';
    if (typeof value === 'number') {
      if (!Number.isInteger(value) || value < 0 || !Object.prototype.hasOwnProperty.call(data, value)) return '';
      return nuxtResolve(data, data[value], depth + 1);
    }
    if (Array.isArray(value)) {
      if (['Reactive', 'ShallowReactive', 'Ref'].includes(value[0])) return nuxtResolve(data, value[1], depth + 1);
      return value.map(v => nuxtResolve(data, v, depth + 1));
    }
    if (value && typeof value === 'object') {
      const out = {};
      for (const [k, v] of Object.entries(value)) out[k] = nuxtResolve(data, v, depth + 1);
      return out;
    }
    return value;
  }

  function cleanReClubName(value) {
    const name = String(value || '').replace(/\s+/g, ' ').trim().slice(0, 32);
    if (!name || /more players|^\+|\S@\S/.test(name)) return '';
    return name;
  }

  function parseReClubNuxt(html) {
    const match = String(html).match(/<script[^>]*id="__NUXT_DATA__"[^>]*>([\s\S]*?)<\/script>/i);
    if (!match) return [];
    let data;
    try { data = JSON.parse(match[1]); } catch { return []; }
    if (!Array.isArray(data)) return [];
    const out = [];
    for (const item of data) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
      if (!Object.prototype.hasOwnProperty.call(item, 'userId')) continue;
      if (!Object.prototype.hasOwnProperty.call(item, 'name') || !Object.prototype.hasOwnProperty.call(item, 'gender')) continue;
      const name = cleanReClubName(nuxtResolve(data, item.name));
      if (!name) continue;
      out.push({ name, gender: normalizeGender(nuxtResolve(data, item.gender)) });
    }
    return out;
  }

  function parseReClubDom(html) {
    if (typeof DOMParser === 'undefined') return [];
    const doc = new DOMParser().parseFromString(String(html), 'text/html');
    const out = [];
    const seen = new Set();
    const push = (name, gender = '') => {
      const n = cleanReClubName(name);
      const key = setupGenderKey(n);
      if (!n || !key || seen.has(key)) return;
      seen.add(key);
      out.push({ name: n, gender: normalizeGender(gender) });
    };

    // Current ReClub layout: player links/cards in "Who's joining" section.
    const heading = Array.from(doc.querySelectorAll('h2,h3,h4,div,p')).find(el => /who.?s joining|confirmed|dikonfirmasi/i.test(el.textContent || ''));
    const scope = heading?.closest('section,div')?.parentElement || doc;
    scope.querySelectorAll('a[href*="/players/"]').forEach(a => {
      const txt = cleanReClubName(a.textContent);
      if (txt) push(txt, '');
    });

    // Older layout fallback.
    if (!out.length) {
      const h2 = Array.from(doc.querySelectorAll('h2,h3')).find(el => /who.?s joining/i.test(el.textContent || ''));
      if (h2) {
        const section = h2.closest('section') || h2.parentElement;
        const rows = Array.from(section.querySelectorAll('div')).filter(el => {
          const cls = String(el.className || '');
          return cls.includes('text-xs') && cls.includes('font-semibold');
        });
        rows.forEach(el => push(el.textContent, ''));
      }
    }
    return out;
  }

  function parseReClubMarkdown(text) {
    const out = [];
    const seen = new Set();
    const src = String(text || '');
    const add = (raw) => {
      let name = cleanReClubName(raw);
      if (!name) return;
      if (/^image\s*\d+$/i.test(name) || /^https?:/i.test(name) || /\.(webp|png|jpe?g|svg|gif|avif)/i.test(name)) return;
      const key = setupGenderKey(name);
      if (key && !seen.has(key)) { seen.add(key); out.push({ name, gender: '' }); }
    };
    // Handle nested markdown like [![Image 2](img) Vany](https://reclub.co/id/players/@vany_un)
    const nested = /\[!\[[^\]]*\]\([^)]+\)\s*([^\]]+)\]\(([^)]*\/(?:id\/)?players\/@[^)]+)\)/gi;
    let m;
    while ((m = nested.exec(src))) add(m[1]);
    // Handle plain [Name](.../players/@handle)
    const plain = /\[([^\]]+)\]\(([^)]*\/(?:id\/)?players\/@[^)]+)\)/gi;
    while ((m = plain.exec(src))) {
      const label = m[1] || '';
      if (/^!\[/.test(label) || /^image\s*\d+$/i.test(label.trim())) continue;
      add(label);
    }
    // Fallback: extract from lines containing player links
    if (!out.length) {
      for (const line of src.split(/\r?\n/)) {
        if (!/\/(?:id\/)?players\/@/i.test(line)) continue;
        const stripped = line.replace(/!?\[[^\]]*\]\([^)]+\)/g, ' ').replace(/[*_#>|`]/g, ' ');
        add(stripped);
      }
    }
    return out;
  }

  window.__bs = Object.assign(window.__bs || {}, { parseReClubNuxt, parseReClubDom, parseReClubMarkdown, cleanReClubName, normalizeGender });
  function reclubInfo() {
    if (!state._reclub || typeof state._reclub !== 'object') {
      state._reclub = defaultReclubInfo();
    }
    const info = state._reclub;
    if (!Array.isArray(info.ignored)) info.ignored = [];
    if (!Array.isArray(info.seen)) info.seen = [];
    if (typeof info.auto !== 'boolean') info.auto = true;
    return info;
  }

  function timeLabel(ts) {
    if (!ts) return '-';
    try { return new Date(ts).toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'id-ID', { hour: '2-digit', minute: '2-digit' }); } catch { return '-'; }
  }

  function renderReclubStatus(override) {
    const el = $('reclub-status-text');
    const toggle = $('reclub-auto');
    const info = reclubInfo();
    if (toggle) toggle.checked = info.auto !== false;
    const input = $('reclub-url-input');
    if (input && !input.value && info.url) input.value = info.url;
    if (!el) return;
    el.classList.toggle('busy', !!override?.busy);
    if (override?.text) { el.textContent = override.text; return; }
    if (!info.url) {
      el.textContent = t('reclub.status.empty');
      return;
    }
    const mode = info.auto === false ? t('reclub.status.off') : t('reclub.status.on');
    const last = info.lastAt ? t('reclub.status.updated', { time: timeLabel(info.lastAt) }) : t('reclub.status.notYet');
    el.textContent = `${mode} • ${t('reclub.status.count', { n: info.count || 0 })} • ${last}`;
  }
  function applyReClubPeople(people) {
    const info = reclubInfo();
    const ignored = new Set(info.ignored);
    const names = getSetupPlayers();
    const genders = getSetupGenders();
    const seen = new Set(info.seen);
    const unique = new Map();
    let added = 0, genderFilled = 0;
    for (const p of people) {
      const key = setupGenderKey(p.name);
      if (!key) continue;
      seen.add(key);
      if (!unique.has(key)) unique.set(key, p);
      else if (p.gender && !unique.get(key).gender) unique.get(key).gender = p.gender;
    }
    for (const [key, p] of unique) {
      if (ignored.has(key)) continue;
      if (!names.some(n => setupGenderKey(n) === key)) { names.push(p.name); added++; }
      if (p.gender && !genders[key]) { genders[key] = p.gender; genderFilled++; }
    }
    setSetupPlayers(names);
    setSetupGenders(genders);
    info.seen = Array.from(seen);
    info.count = unique.size;
    info.lastAt = Date.now();
    renderSetupPlayers();
    saveState();
    renderReclubStatus();
    return { added, genderFilled, total: unique.size };
  }

  async function refreshReClub(opts = {}) {
    const info = reclubInfo();
    const raw = opts.url || info.url || $('reclub-url-input')?.value;
    const target = reClubTargetUrl(raw);
    if (!target) {
      if (!opts.silent) toast('Tempel link ReClub, misalnya https://reclub.co/m/XXXXXX');
      return null;
    }
    if (reclubBusy) return null;
    reclubBusy = true;
    renderReclubStatus({ busy: true, text: 'Mengambil daftar pemain dari ReClub...' });
    try {
      const html = await fetchReClubHtml(target, { force: !!opts.force });
      // Sesi bisa dimulai/direset saat request masih berjalan. Jangan masukkan
      // nama dari link lama ke draft pertandingan yang baru.
      if (info !== state._reclub) return null;
      if (!html) {
        if (!opts.silent) toast(t('reclub.fetchFailed'));
        return null;
      }
      let people = parseReClubNuxt(html);
      let source = 'ReClub';
      if (!people.length) { people = parseReClubDom(html); source = 'halaman ReClub'; }
      if (!people.length) { people = parseReClubMarkdown(html); source = 'ReClub'; }
      if (!people.length) {
        if (!opts.silent) toast(t('reclub.noneFound'));
        renderReclubStatus();
        return null;
      }
      info.url = String(raw).trim();
      info.target = target;
      if (opts.auto !== undefined) info.auto = !!opts.auto;
      const result = applyReClubPeople(people);
      if (result.added) {
        toast(`ReClub: ${result.added} nama baru ditambahkan${result.genderFilled ? `, ${result.genderFilled} gender terisi` : ''}.`);
      } else if (!opts.silent) {
        toast(`ReClub sudah sinkron (${result.total} nama).`);
      }
      return { source, ...result };
    } finally {
      reclubBusy = false;
      renderReclubStatus();
    }
  }

  async function importReClubNames() {
    const input = $('reclub-url-input');
    const raw = input?.value;
    const target = reClubTargetUrl(raw);
    if (!target) { toast('Tempel link ReClub, misalnya https://reclub.co/m/XXXXXX'); return; }
    const info = reclubInfo();
    info.url = String(raw).trim();
    info.target = target;
    info.auto = $('reclub-auto')?.checked !== false;
    await refreshReClub({ url: raw, force: false, auto: info.auto });
  }

  function startReclubAutoRefresh() {
    const info = reclubInfo();
    const toggle = $('reclub-auto');
    if (toggle) {
      toggle.checked = info.auto !== false;
      toggle.addEventListener('change', () => {
        // Ambil objek terbaru: resetSetupDraft() mengganti state._reclub
        // dengan objek kosong untuk pertandingan berikutnya.
        const current = reclubInfo();
        current.auto = toggle.checked;
        saveState();
        renderReclubStatus();
        if (current.auto && current.url) refreshReClub({ silent: true, force: true });
        toast(current.auto ? t('reclub.autoOn') : t('reclub.autoOff'));
      });
    }
    const refreshBtn = $('btn-reclub-refresh');
    if (refreshBtn) refreshBtn.addEventListener('click', () => refreshReClub({ force: true }));

    const urlInput = $('reclub-url-input');
    if (urlInput) {
      urlInput.addEventListener('input', () => {
        clearTimeout(reclubUrlTimer);
        const target = reClubTargetUrl(urlInput.value);
        if (!target) return;
        reclubUrlTimer = setTimeout(() => {
          const current = reclubInfo();
          if (current.target === target && current.lastAt) return;
          importReClubNames();
        }, 900);
      });
    }

    renderReclubStatus();

    setInterval(() => {
      if (document.hidden || reclubBusy) return;
      const current = reclubInfo();
      if (!current.url || current.auto === false) return;
      refreshReClub({ silent: true, force: true });
    }, RECLUB_AUTO_MS);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden || reclubBusy) return;
      const current = reclubInfo();
      if (!current.url || current.auto === false) return;
      if (Date.now() - (current.lastAt || 0) < RECLUB_CACHE_MS) return;
      refreshReClub({ silent: true, force: true });
    });

    if (info.url && info.auto !== false) refreshReClub({ silent: true, force: false });
  }

  function clampInt(value, min, max, fallback) {
    const n = parseInt(value, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function readTennisFormat() {
    const type = $('session-tennis-type').value === 'bestof' ? 'bestof' : 'race';
    const target = clampInt($('session-tennis-target').value, TENNIS_MIN, TENNIS_MAX, 5);
    $('session-tennis-target').value = String(target);
    return { type, target };
  }

    function updateTennisTargetUI() {
    const type = $('session-tennis-type').value === 'bestof' ? 'bestof' : 'race';
    const target = clampInt($('session-tennis-target').value, TENNIS_MIN, TENNIS_MAX, 5);
    $('tennis-target-help').textContent = type === 'bestof'
      ? `Best of ${target} game - yang pertama menang ${Math.floor(target / 2) + 1} game.${target % 2 ? '' : ` Bisa seri ${target / 2}-${target / 2}, jadi untuk knockout pilih angka ganjil.`}`
      : `Race to ${target} game - yang pertama capai ${target} game.`;
  }

  function tennisTotalGames(session) {
    const tf = session.tennisFormat || { type: 'race', target: 5 };
    return clampInt(tf.target, TENNIS_MIN, TENNIS_MAX, 5);
  }

  function tennisTargetWins(session) {
    const tf = session.tennisFormat || { type: 'race', target: 5 };
    const total = tennisTotalGames(session);
    return tf.type === 'bestof' ? Math.floor(total / 2) + 1 : total;
  }

  function tennisFormatLabel(session) {
    const tf = session.tennisFormat || { type: 'race', target: 5 };
    const target = clampInt(tf.target, TENNIS_MIN, TENNIS_MAX, 5);
    return tf.type === 'bestof'
      ? t('tennis.label.bestof', { n: target, w: Math.floor(target / 2) + 1 })
      : t('tennis.label.race', { n: target });
  }

  function ensureTeams(session) {
    if (!usesTeams(session)) { session.teams = session.teams || []; return session.teams; }
    if (!Array.isArray(session.teams)) session.teams = [];
    if (session.teams.length) return session.teams;
    const players = session.players || [];
    const byId = new Map(players.map(p => [p.id, p]));
    const teams = [];
    const used = new Set();
    // Pasangan tetap (Fixed Partner) SELALU jadi satu tim. Sisa pemain baru
    // dipasangkan berurutan. Dulu semua pemain dipasangkan berurutan sehingga
    // pasangan tetap yang tidak bersebelahan di daftar terpisah.
    for (const pair of getFixedPairs(session)) {
      const ids = pair?.playerIds;
      if (!Array.isArray(ids) || ids.length !== 2 || ids[0] === ids[1]) continue;
      const p1 = byId.get(ids[0]), p2 = byId.get(ids[1]);
      if (!p1 || !p2 || used.has(p1.id) || used.has(p2.id)) continue;
      used.add(p1.id); used.add(p2.id);
      const team = { id: uid(), name: `${p1.name} / ${p2.name}`, playerIds: [p1.id, p2.id], club: '', active: true };
      if (Number.isInteger(pair.pool) && pair.pool >= 0) team.pool = pair.pool;
      teams.push(team);
    }
    const rest = players.filter(p => !used.has(p.id));
    for (let i = 0; i < rest.length; i += 2) {
      const p1 = rest[i], p2 = rest[i + 1];
      if (!p1 || !p2) break;
      teams.push({ id: uid(), name: `${p1.name} / ${p2.name}`, playerIds: [p1.id, p2.id], club: '', active: true });
    }
    session.teams = teams;
    return teams;
  }
  function activeTeams(session = getSession()) { ensureTeams(session); return (session.teams || []).filter(t => t.active !== false); }
  function teamById(session, id) { ensureTeams(session); return (session.teams || []).find(t => t.id === id); }
  function entityById(session, id) { return usesTeams(session) ? teamById(session, id) : playerById(session, id); }
  // Pemain yang sudah dihapus tetap punya nama di match yang pernah dimainkannya.
  function playerName(session, id) {
    return playerById(session, id)?.name || session?.formerPlayers?.[id] || '?';
  }

  function entityName(session, id) {
    if (usesTeams(session)) {
      const t = teamById(session, id);
      if (t) return t.name || (t.playerIds || []).map(pid => playerName(session, pid)).join(' / ');
    }
    return playerName(session, id);
  }

  function startSession() {
    const name = $('session-name').value.trim() || 'Sesi Padel';
    const format = $('session-format').value;
    const scoringMode = $('session-score-mode').value || 'points';
    const pointsPerMatch = parseInt($('session-points').value, 10) || 21;
    const tennisFormat = readTennisFormat();
    const courts = Math.max(1, Math.min(50, parseInt($('session-courts').value, 10) || 1));
    const roundsCount = Math.max(1, Math.min(50, parseInt($('session-rounds').value, 10) || 6));
    const winnerGap = Math.max(0, Math.min(3, parseInt($('session-winner-gap').value, 10) || 0));
    const courtNames = readCourtNameInputs($('setup-court-names'));
    const bracketType = $('session-bracket-type')?.value === 'double' ? 'double' : 'single';
    const thirdPlace = $('session-third-place')?.value !== 'off';
    const groupCount = Math.max(1, Math.min(16, parseInt($('session-group-count')?.value, 10) || 2));
    const groupAdvance = Math.max(1, Math.min(8, parseInt($('session-group-advance')?.value, 10) || 2));
    const names = getSetupPlayers();
    if (names.length < 4) { toast('Minimal 4 pemain untuk mulai sesi.'); return; }
    if (isTeamFormat(format) && names.length < 4) { toast('Mode tim butuh minimal 4 pemain (2 tim).'); return; }
    if (isMixedFormat(format)) {
      const genders = names.map(n => getSetupGender(n));
      const men = genders.filter(g => g === 'M').length;
      const women = genders.filter(g => g === 'F').length;
      if (men < 2 || women < 2) {
        toast('Mix butuh minimal 2 pria dan 2 wanita. Isi gender pemain di daftar.');
        return;
      }
    }

    const players = names.map(n => ({ id: uid(), name: n, gender: getSetupGender(n), active: true }));
    const nameToId = new Map(players.map(p => [p.name, p.id]));
    const gm = genderMapFor({ players });
    const manualPools = format === 'group-stage-ko' && groupCount >= 2;
    const fixedPairs = getSetupPairs()
      .map(p => {
        const fp = { id: uid(), playerIds: [nameToId.get(p[0]), nameToId.get(p[1])] };
        // v39: pool manual (0 = Pool A). Field hanya ada kalau dipilih, sesi lama tidak terpengaruh.
        const pool = manualPools ? getSetupPairPool(p) : -1;
        if (pool >= 0 && pool < groupCount) fp.pool = pool;
        return fp;
      })
      .filter(p => p.playerIds.every(Boolean))
      .filter(p => !isMixedFormat(format) || teamIsMixed(gm, p.playerIds));
    if (manualPools) {
      const teamTotal = Math.floor(names.length / 2);
      const cap = Math.ceil(teamTotal / groupCount);
      const counts = new Array(groupCount).fill(0);
      fixedPairs.forEach(fp => { if (Number.isInteger(fp.pool)) counts[fp.pool]++; });
      const over = counts.map((c, i) => c > cap ? poolName(i) : null).filter(Boolean);
      if (over.length && !confirm(`${over.join(', ')} berisi lebih dari ${cap} tim (jumlah seimbang untuk ${teamTotal} tim / ${groupCount} pool). Tetap mulai sesi?`)) return;
    }
    if (isTeamFormat(format)) {
      const teamTotal = Math.floor(names.length / 2);
      if (format === 'group-stage-ko') {
        // Setiap pool butuh minimal 2 tim. Dulu sesi tetap mulai tanpa satu pun match.
        const sizes = new Array(groupCount).fill(0);
        fixedPairs.forEach(fp => { if (Number.isInteger(fp.pool)) sizes[fp.pool]++; });
        for (let i = fixedPairs.filter(fp => Number.isInteger(fp.pool)).length; i < teamTotal; i++) sizes[sizes.indexOf(Math.min(...sizes))]++;
        if (Math.min(...sizes) < 2) {
          toast(teamTotal < groupCount * 2
            ? `${groupCount} pool butuh minimal ${groupCount * 2} tim (${groupCount * 4} pemain). Sekarang ${teamTotal} tim. Kurangi jumlah pool atau tambah pemain.`
            : 'Setiap pool butuh minimal 2 tim. Ratakan pembagian pool dulu.');
          return;
        }
        if (groupCount === 1 && groupAdvance < 2) { toast('Dengan 1 pool, minimal 2 tim harus lolos ke knockout.'); return; }
      }
      if (names.length % 2) {
        const paired = new Set(fixedPairs.flatMap(fp => fp.playerIds));
        const left = players.filter(p => !paired.has(p.id)).pop();
        if (!confirm(`Jumlah pemain ganjil. ${left?.name || 'Satu pemain'} tidak punya pasangan, jadi tidak akan main. Tetap mulai sesi?`)) return;
      }
    }
    const rankingMode = $('session-ranking-mode')?.value === 'wins' ? 'wins' : 'points';
    const compensationEnabled = $('session-compensation')?.value !== 'off';
    const lateRule = { on: 'noCompFewer', share: 'noCatchUp' }[$('session-late-rule')?.value] || 'normal';
    const mexicanoPairing = $('session-mexicano-pairing')?.value === 'competitive' ? 'competitive' : 'smart';
    const session = {
      id: uid(),
      name,
      format,
      scoringMode,
      rankingMode,
      compensationEnabled,
      lateRule,
      mexicanoPairing: isMexicanoFamily(format) ? mexicanoPairing : 'smart',
      pointsPerMatch,
      tennisFormat,
      fixedPairs,
      courts,
      courtNames,
      winnerGap: isAmericanoFamily(format) ? winnerGap : 0,
      plannedRounds: (isAmericanoFamily(format) || isKothFamily(format) || format === 'club-custom') ? roundsCount : null,
      bracketType: isBracketFamily(format) ? bracketType : null,
      thirdPlace: isBracketFamily(format) ? thirdPlace : false,
      stageScoring: {},
      groupRounds: format === 'group-stage-ko' ? roundsCount : null,
      groupCount: format === 'group-stage-ko' ? groupCount : null,
      groupAdvance: format === 'group-stage-ko' ? groupAdvance : null,
      bracket: null,
      players,
      teams: [],
      rounds: [],
      ownerUid: currentUser?.uid || null,
      ownerEmail: currentUser ? (currentUser.email || currentUser.displayName || '') : '',
      creatorToken: LOCAL_OWNER_ID,
      coHosts: [],
      hostUids: currentUser ? { [currentUser.uid]: true } : {},
      createdAt: Date.now()
    };
    ensureTeams(session);
    if (isBracketFamily(format)) applyInitialStageScoring(session, parseRoundScoringInput($('session-round-scoring')?.value));
    state.session = session;
    state._sharedGuest = false;
    state.ui.tab = 'matches';
    state.ui.viewingRound = 0;
    // Nama yang dipakai di sesi ini sudah menjadi session.players. Draft setup
    // (termasuk link ReClub) tidak boleh terbawa ke pertandingan berikutnya.
    resetSetupDraft();
    // King of the Hill bergantung hasil ronde sebelumnya (naik/turun court), jadi
    // seperti Mexicano hanya ronde pertama yang dibuat di awal. Dulu semua ronde
    // dibuat sekaligus sebelum ada skor, sehingga pemain tidak pernah pindah court.
    const initialRounds = (isAmericanoFamily(format) || format === 'group-stage-ko' || format === 'club-custom') ? roundsCount : 1;
    for (let i = 0; i < initialRounds; i++) {
      if (!generateNextRound(session, { silent: true, keepView: true })) break;
    }
    // Tampilkan ronde pertama saat sesi baru dibuka, bukan ronde terakhir.
    state.ui.viewingRound = 0;
    if (sync.enabled && sync.ready) {
      const sid = session.sharedId || ('sess_' + uid());
      setSharedSessionId(sid);
      subscribeSession(sid);
    }
    saveState();
    render();
    toast(sync.sessionId
      ? (isSignedInUser() ? 'Sesi dimulai & link sinkron siap dibagikan.' : 'Sesi dimulai mode tamu. Link tetap bisa dibagikan tanpa login.')
      : 'Sesi dimulai!');
  }

  // ---------- Round generation ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function tennisPointLabel(p) {
    return ['0', '15', '30', '40', 'Ad'][p] || '0';
  }

  function ensureTennisMatch(m) {
    if (!m.tennis) m.tennis = { games1: 0, games2: 0, p1: 0, p2: 0 };
    if (typeof m.tennis.games1 !== 'number') m.tennis.games1 = 0;
    if (typeof m.tennis.games2 !== 'number') m.tennis.games2 = 0;
    if (typeof m.tennis.p1 !== 'number') m.tennis.p1 = 0;
    if (typeof m.tennis.p2 !== 'number') m.tennis.p2 = 0;
    return m.tennis;
  }

  function tennisMatchWinner(m, session) {
    const t = ensureTennisMatch(m);
    const tw = tennisTargetWins(session);
    if (t.games1 >= tw && t.games1 > t.games2) return 1;
    if (t.games2 >= tw && t.games2 > t.games1) return 2;
    return 0;
  }

  function addTennisPoint(m, session, team) {
    const t = ensureTennisMatch(m);
    if (tennisMatchWinner(m, session)) return;
    const isT1 = team === 1;
    let a = isT1 ? t.p1 : t.p2;
    let b = isT1 ? t.p2 : t.p1;
    if (a <= 2) {
      a += 1;
    } else if (a === 3) {
      if (b <= 2) { // win game
        if (isT1) t.games1++; else t.games2++;
        t.p1 = 0; t.p2 = 0; return;
      } else if (b === 3) { // deuce -> advantage
        a = 4;
      } else if (b === 4) { // opponent had ad, back to deuce
        a = 3; b = 3;
      }
    } else if (a === 4) { // had advantage, wins game
      if (isT1) t.games1++; else t.games2++;
      t.p1 = 0; t.p2 = 0; return;
    }
    if (isT1) { t.p1 = a; t.p2 = b; } else { t.p1 = b; t.p2 = a; }
  }

  function undoTennisPoint(m, session) {
    // Simple reset for current game points; full undo is complex. Provide reset-game-points instead.
    const t = ensureTennisMatch(m);
    t.p1 = 0; t.p2 = 0;
  }

  function isMatchComplete(m, sessionOrPoints, round) {
    const session = typeof sessionOrPoints === 'object' ? sessionOrPoints : null;
    const sc = roundScoring(session || {}, round);
    if (sc.scoringMode === 'tennis') {
      const fakeSession = { ...(session || {}), ...sc };
      if (tennisMatchWinner(m, fakeSession) > 0) return true;
      // Best of angka genap bisa berakhir seri (mis. 2-2): semua game sudah dimainkan.
      const tn = ensureTennisMatch(m);
      return fakeSession.tennisFormat?.type === 'bestof' && tn.games1 + tn.games2 >= tennisTotalGames(fakeSession);
    }
    if (m.score1 === '' || m.score1 === null || m.score1 === undefined) return false;
    if (m.score2 === '' || m.score2 === null || m.score2 === undefined) return false;
    const s1 = Number(m.score1), s2 = Number(m.score2);
    if (!Number.isFinite(s1) || !Number.isFinite(s2)) return false;
    if (s1 < 0 || s2 < 0) return false;
    return (s1 + s2) > 0 || (s1 === 0 && s2 === 0);
  }

  function roundScoring(session, round) {
    if (round && round.scoringMode) {
      return { scoringMode: round.scoringMode, pointsPerMatch: Number(round.pointsPerMatch) || session.pointsPerMatch || 21, tennisFormat: round.tennisFormat || session.tennisFormat || { type:'race', target:5 } };
    }
    return { scoringMode: session.scoringMode || 'points', pointsPerMatch: Number(session.pointsPerMatch) || 21, tennisFormat: session.tennisFormat || { type:'race', target:5 } };
  }
  function parseRoundScoringInput(raw) {
    return String(raw || '').split(',').map(s => clampInt(s.trim(), 1, 200, 0)).filter(n => n > 0);
  }

  // Label skor ronde yang punya pengaturan sendiri (mis. Final = tenis race to 3).
  function roundScoringLabel(session, round) {
    if (!round || !round.scoringMode) return '';
    const rs = roundScoring(session, round);
    return rs.scoringMode === 'tennis' ? ` \u2022 ${tennisFormatLabel({ ...session, ...rs })}` : ` \u2022 ${rs.pointsPerMatch} poin`;
  }

  function matchTeamIds(m) {
    if (m.team1Id || m.team2Id) return { t1:[m.team1Id].filter(Boolean), t2:[m.team2Id].filter(Boolean) };
    return { t1: m.team1 || [], t2: m.team2 || [] };
  }
  function matchEntityIds(m) { return matchTeamIds(m); }
  // Knockout harus punya pemenang: skor seri membuat bagan tidak bisa lanjut.
  function isKnockoutTie(m, session, round) {
    if (!m.bracketMatchId || !isMatchComplete(m, session, round)) return false;
    const { s1, s2 } = matchScores(m, session, round);
    return s1 === s2;
  }

  function matchScores(m, session, round) {
    const sc = roundScoring(session, round);
    if (sc.scoringMode === 'tennis') {
      const t = ensureTennisMatch(m);
      return { s1: t.games1, s2: t.games2 };
    }
    return { s1: Number(m.score1) || 0, s2: Number(m.score2) || 0 };
  }

  function headToHeadMiniTable(session, ids) {
    const set = new Set(ids);
    const mini = new Map(ids.map(id => [id, { wins: 0, losses: 0, draws: 0, diff: 0, played: 0 }]));
    for (const round of session.rounds || []) {
      for (const m of round.matches || []) {
        if (!isMatchComplete(m, session, round)) continue;
        const { t1, t2 } = matchTeamIds(m);
        const a = (t1 || []).find(id => set.has(id));
        const b = (t2 || []).find(id => set.has(id));
        if (!a || !b || a === b) continue;
        const { s1, s2 } = matchScores(m, session, round);
        const A = mini.get(a), B = mini.get(b);
        A.played++; B.played++;
        A.diff += s1 - s2; B.diff += s2 - s1;
        if (s1 > s2) { A.wins++; B.losses++; }
        else if (s2 > s1) { B.wins++; A.losses++; }
        else { A.draws++; B.draws++; }
      }
    }
    return mini;
  }

  function compareStandings(a, b, rankMode) {
    // v39: klasemen pool = Menang -> Selisih (+/-) -> Total poin/game menang (+) -> H2H.
    if (rankMode === 'pool') {
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (b.diff !== a.diff) return b.diff - a.diff;
      if (b.pointsFor !== a.pointsFor) return b.pointsFor - a.pointsFor;
      return 0;
    }
    if (rankMode === 'wins') {
      if (b.wins !== a.wins) return b.wins - a.wins;
      if (b.diff !== a.diff) return b.diff - a.diff;
      return 0;
    }
    if (b.points !== a.points) return b.points - a.points;
    if (b.diff !== a.diff) return b.diff - a.diff;
    if (b.wins !== a.wins) return b.wins - a.wins;
    return 0;
  }

  function rankingGroups(session, rows, rankMode) {
    const out = [];
    let i = 0;
    while (i < rows.length) {
      let j = i + 1;
      while (j < rows.length && compareStandings(rows[i], rows[j], rankMode) === 0) j++;
      const group = rows.slice(i, j);
      if (group.length === 1) {
        group[0].tieStatus = '';
        group[0].tieBreak = '';
        out.push(...group);
      } else {
        const ids = group.map(r => r.id);
        const mini = headToHeadMiniTable(session, ids);
        const hasH2H = Array.from(mini.values()).some(m => m.played > 0);
        const sortedGroup = group.slice().sort((a, b) => {
          const ha = mini.get(a.id) || { wins: 0, diff: 0 };
          const hb = mini.get(b.id) || { wins: 0, diff: 0 };
          if (hb.wins !== ha.wins) return hb.wins - ha.wins;
          if (hb.diff !== ha.diff) return hb.diff - ha.diff;
          return a.name.localeCompare(b.name);
        });
        let k = 0;
        while (k < sortedGroup.length) {
          let m = k + 1;
          while (m < sortedGroup.length) {
            const A = mini.get(sortedGroup[k].id) || { wins: 0, diff: 0 };
            const B = mini.get(sortedGroup[m].id) || { wins: 0, diff: 0 };
            const h2hEqual = A.wins === B.wins && A.diff === B.diff;
            if (!h2hEqual) break;
            m++;
          }
          const tied = sortedGroup.slice(k, m);
          if (tied.length > 1) {
            tied.forEach(r => {
              r.tieStatus = rankMode === 'wins' ? 'playoff' : 'tied';
              r.tieBreak = hasH2H ? 'h2h' : 'base';
            });
          } else {
            tied[0].tieStatus = '';
            tied[0].tieBreak = hasH2H ? 'h2h' : '';
          }
          out.push(...tied);
          k = m;
        }
      }
      i = j;
    }
    // Assign display rank: same rank for rows still tied after h2h.
    for (let idx = 0; idx < out.length; idx++) {
      if (idx === 0) { out[idx].rank = 1; continue; }
      const prev = out[idx - 1], cur = out[idx];
      const baseEqual = compareStandings(prev, cur, rankMode) === 0;
      if (!baseEqual) { cur.rank = idx + 1; continue; }
      const mini = headToHeadMiniTable(session, [prev.id, cur.id]);
      const a = mini.get(prev.id) || { wins: 0, diff: 0, played: 0 };
      const b = mini.get(cur.id) || { wins: 0, diff: 0, played: 0 };
      const h2hEqual = a.wins === b.wins && a.diff === b.diff;
      cur.rank = (h2hEqual || (prev.tieStatus && cur.tieStatus && prev.tieStatus === cur.tieStatus)) ? prev.rank : idx + 1;
    }
    return out;
  }

  function computeStandings(session, opts = {}) {
    const stats = new Map();
    const compEnabled = compensationEnabledFor(session);
    const rankMode = opts.rankMode || rankingModeFor(session);
    const teamMode = usesTeams(session);
    if (teamMode) ensureTeams(session);
    const ents = teamMode ? (session.teams || []) : (session.players || []);
    for (const e of ents) {
      const name = teamMode ? entityName(session, e.id) : e.name;
      stats.set(e.id, { id: e.id, name, active: e.active !== false, lateArrived: !!e.lateArrived, played: 0, wins: 0, draws: 0, losses: 0, pointsFor: 0, pointsAgainst: 0, diff: 0, comp: 0, points: 0 });
    }
    // Kompensasi hanya dihitung dari ronde yang sudah "selesai": semua ronde sebelum
    // ronde terakhir yang punya skor, plus ronde itu sendiri kalau semua match-nya
    // sudah diisi. Dulu pemain yang match-nya di ronde berjalan belum diskor langsung
    // dapat kompensasi seolah-olah istirahat, sehingga leaderboard live melonjak.
    const roundsArr = session.rounds || [];
    let lastScoredIdx = -1;
    roundsArr.forEach((round, ri) => { if ((round.matches || []).some(m => isMatchComplete(m, session, round))) lastScoredIdx = ri; });
    // Court lambat: ronde sebelumnya yang masih dimainkan juga belum dihitung selesai.
    const overlap = overlapRoundIndex(session);
    const settledUntil = overlap >= 0 ? overlap - 1
      : lastScoredIdx >= 0 && roundComplete(roundsArr[lastScoredIdx], session) ? lastScoredIdx : lastScoredIdx - 1;
    const settledPlayed = new Map();
    for (const [ri, round] of roundsArr.entries()) {
      for (const m of round.matches || []) {
        if (!isMatchComplete(m, session, round)) continue;
        const { s1, s2 } = matchScores(m, session, round);
        const t1win = s1 > s2, draw = s1 === s2;
        const award = (ids, forPts, againstPts, won, lost, drew) => {
          for (const id of ids || []) {
            const st = stats.get(id); if (!st) continue;
            st.played++; st.pointsFor += forPts; st.pointsAgainst += againstPts;
            if (ri <= settledUntil) settledPlayed.set(id, (settledPlayed.get(id) || 0) + 1);
            if (drew) st.draws++; else if (won) st.wins++; else if (lost) st.losses++;
          }
        };
        const ids = matchTeamIds(m);
        award(ids.t1, s1, s2, t1win, !t1win && !draw, draw);
        award(ids.t2, s2, s1, !t1win && !draw, t1win, draw);
      }
    }
    const all = [...stats.values()];
    const maxSettled = all.reduce((m, st) => Math.max(m, settledPlayed.get(st.id) || 0), 0);
    // Format tim non-bracket (Club Americano/Mexicano) juga dapat kompensasi untuk
    // tim yang kebagian istirahat. Bracket & fase grup tidak memakai kompensasi.
    const compAllowed = compEnabled && !(teamMode && isBracketFamily(session.format));
    const totalPoints = all.reduce((sum, st) => sum + st.pointsFor, 0);
    const totalPlayed = all.reduce((sum, st) => sum + st.played, 0);
    const avgPoints = totalPlayed ? totalPoints / totalPlayed : 0;
    for (const st of all) {
      st.diff = st.pointsFor - st.pointsAgainst;
      const lateNoComp = !teamMode && isLateNoCompPlayer(session, st);
      const mine = settledPlayed.get(st.id) || 0;
      st.comp = compAllowed && !lateNoComp && maxSettled > mine ? Math.round((maxSettled - mine) * avgPoints) : 0;
      st.points = st.pointsFor + st.comp;
      st.rank = 0;
      st.tieStatus = '';
    }
    const baseSorted = all.slice().sort((a, b) => {
      const base = compareStandings(a, b, rankMode);
      return base || a.name.localeCompare(b.name);
    });
    return rankingGroups(session, baseSorted, rankMode);
  }
  // v39: klasemen per pool, hanya dari match fase grup. Peringkat diulang 1..n di
  // tiap pool (A1..A4, B1..B4) dan dipakai juga untuk seeding knockout.
  function isPoolSession(session) {
    return session?.format === 'group-stage-ko' && Array.isArray(session.groups) && session.groups.length >= 2;
  }
  function poolStandings(session) {
    const groups = Array.isArray(session?.groups) ? session.groups : [];
    if (!groups.length) return [];
    const groupRounds = (session.rounds || [])
      .map(r => ({ ...r, matches: (r.matches || []).filter(m => !m.stage || m.stage === 'group') }))
      .filter(r => !r.stage || r.stage === 'group');
    const view = { ...session, rounds: groupRounds };
    const all = computeStandings(view, { rankMode: 'pool' });
    return groups.map((g, gi) => {
      const ids = new Set(g.teamIds || []);
      const base = all.filter(row => ids.has(row.id)).map(row => ({ ...row, rank: 0, tieStatus: '', tieBreak: '' }));
      base.sort((a, b) => compareStandings(a, b, 'pool') || a.name.localeCompare(b.name));
      const rows = rankingGroups(view, base, 'pool');
      const letter = (/^(?:Pool|Group)\s+(.+)$/.exec(g.name || '') || [])[1] || poolLetter(gi);
      rows.forEach((row, i) => { row.poolRank = i + 1; row.seed = `${letter}${i + 1}`; });
      return { group: g, letter, rows };
    });
  }

  window.__bs = Object.assign(window.__bs || {}, { poolStandings, isPoolSession, buildPoolGroups: (...a) => buildPoolGroups(...a), createBracketV2: (...a) => createBracketV2(...a), recomputeBracketV2: (...a) => recomputeBracketV2(...a), bracketV2Entries: (...a) => bracketV2Entries(...a), computeStandings, rankingGroups, compareStandings, headToHeadMiniTable, generateNextRound, partnerUnitsForRound, activeFixedPairs, getFixedPairs, parseReClubNuxt, parseReClubDom, parseReClubMarkdown, cleanReClubName });

  function roundComplete(round, session) {
    return round.matches.length > 0 && round.matches.every(m => isMatchComplete(m, session, round));
  }

  function generateNextRound(session, opts = {}) {
    const roundNum = session.rounds.length + 1;
    if (usesTeams(session)) {
      ensureTeams(session);
      const teams = shuffle(activeTeams(session).map(t => t.id));
      if (teams.length < 2) { if (!opts.silent) toast('Butuh minimal 2 tim aktif.'); return false; }
      let matches = [], sitOutIds = [];
      if (session.format === 'group-stage-ko') ({ matches, sitOutIds } = generateRoundRobin(session, teams, opts));
      else if (session.format === 'knockout') ({ matches, sitOutIds } = generateKnockout(session, teams));
      else if (isKothFamily(session.format)) ({ matches, sitOutIds } = generateTeamKoth(session, teams));
      else ({ matches, sitOutIds } = generateTeamAmericano(session, teams));
      if (!matches.length) {
        if (!opts.silent) {
          const champ = bracketChampionName(session);
          const podium = bracketPodiumText(session);
          const tied = (session.rounds || []).some(r => (r.matches || []).some(m => isKnockoutTie(m, session, r)));
          toast(podium ? `Knockout selesai. ${podium}` : (champ ? `Knockout selesai. Juara: ${champ}` : tied ? t('score.koTie') : 'Tidak ada match yang bisa dibuat. Isi skor semua match di babak ini dulu.'));
        }
        return false;
      }
      const newRound = { number: roundNum, matches, sitOutIds, stage: (session.format === 'knockout' || session.format === 'group-stage-ko') ? (session.bracket?.stage || session.stage || 'group') : undefined };
      applyStageScoring(session, newRound);
      session.rounds.push(newRound);
      if (!opts.keepView) state.ui.viewingRound = session.rounds.length - 1;
      return true;
    }
    const players = shuffle(activePlayers(session).map(p => p.id));
    if (players.length < 4) {
      if (!opts.silent) toast('Butuh minimal 4 pemain aktif.');
      return false;
    }

    let matches = [];
    let sitOutIds = [];

    if (isMixedFormat(session.format)) {
      const gm = genderMapFor(session);
      const men = players.filter(id => gm.get(id) === 'M').length;
      const women = players.filter(id => gm.get(id) === 'F').length;
      if (men < 2 || women < 2) {
        if (!opts.silent) toast('Format mix butuh minimal 2 pria dan 2 wanita aktif.');
        return false;
      }
    }

    if (isAmericanoFamily(session.format)) {
      ({ matches, sitOutIds } = generateAmericano(session, players));
    } else if (isMexicanoFamily(session.format)) {
      ({ matches, sitOutIds } = generateMexicano(session, players));
    } else {
      ({ matches, sitOutIds } = generateKing(session, players));
    }
    if (!matches.length) {
      if (!opts.silent) toast('Tidak ada court yang bisa dibuat dari pemain aktif.');
      return false;
    }

    session.rounds.push({ number: roundNum, matches, sitOutIds });
    if (!opts.keepView) state.ui.viewingRound = session.rounds.length - 1;
    return true;
  }

  // Pilih court untuk tiap grup: sebisa mungkin pindah dari court terakhir, dan jumlah main
  // tiap pemain di setiap court merata. Isi grup (siapa lawan siapa) tidak diubah.
  function balancedCourts(groups, session) {
    const n = groups.length;
    const used = new Map(), last = new Map();
    for (const r of session?.rounds || []) for (const m of r.matches || []) {
      const x = matchTeamIds(m);
      for (const id of [...x.t1, ...x.t2]) {
        const k = id + '|' + m.court, prev = last.get(id);
        used.set(k, (used.get(k) || 0) + 1);
        last.set(id, { court: m.court, streak: prev?.court === m.court ? prev.streak + 1 : 1 });
      }
    }
    const cost = groups.map(g => Array.from({ length: n + 1 }, (_, c) => g.reduce((sum, id) => {
      const v = used.get(id + '|' + c) || 0, l = last.get(id);
      return sum + v * v + (l && l.court === c ? 2 * l.streak * l.streak : 0);
    }, 0)));
    let best = null, bestCost = Infinity;
    for (let start = 0; start < 8; start++) {
      const courts = shuffle(groups.map((_, i) => i + 1));
      for (let pass = 0, moved = true; moved && pass < 20; pass++) {
        moved = false;
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
          if (cost[i][courts[j]] + cost[j][courts[i]] < cost[i][courts[i]] + cost[j][courts[j]]) {
            [courts[i], courts[j]] = [courts[j], courts[i]];
            moved = true;
          }
        }
      }
      const total = courts.reduce((sum, c, i) => sum + cost[i][c], 0);
      if (total < bestCost) { bestCost = total; best = courts; }
    }
    return best || [];
  }

  function buildMatchesFromGroups(groups, session) {
    const matches = [];
    // Buang grup yang tidak lengkap lebih dulu supaya nomor court tidak bolong.
    const valid = (groups || []).filter(g => Array.isArray(g) && g.length >= 4);
    // Jangan terpatok court 1 selalu grup teratas; acak penempatan grup ke lapangan.
    const shuffledCourts = balancedCourts(valid, session);
    valid.forEach((g, i) => {
      matches.push({
        id: uid(),
        court: shuffledCourts[i] || (i + 1),
        team1: [g[0], g[1]],
        team2: [g[2], g[3]],
        score1: '',

        score2: ''
      });
    });
    matches.sort((a, b) => a.court - b.court);
    return matches;
  }

  function buildTeamMatches(pairs, session) {
    const matches = [];
    const valid = (pairs || []).filter(p => Array.isArray(p) && p.length === 2);
    const shuffledCourts = balancedCourts(valid, session);
    valid.forEach((p, i) => matches.push({ id: uid(), court: shuffledCourts[i] || (i + 1), team1Id: p[0], team2Id: p[1], score1: '', score2: '' }));
    matches.sort((a, b) => a.court - b.court);
    return matches;
  }

  function generateTeamAmericano(session, teamIds) {
    const courtCount = Math.min(session.courts || 1, Math.floor(teamIds.length / 2));
    if (courtCount < 1) return { matches: [], sitOutIds: teamIds.slice() };
    const usable = courtCount * 2;
    const counts = new Map((session.teams || []).map(t => [t.id, 0]));
    for (const r of session.rounds || []) for (const m of r.matches || []) for (const id of [m.team1Id, m.team2Id]) if (id) counts.set(id, (counts.get(id) || 0) + 1);
    const sitCounts = new Map((session.teams || []).map(t => [t.id, 0]));
    for (const r of session.rounds || []) for (const id of (r.sitOutIds || [])) sitCounts.set(id, (sitCounts.get(id) || 0) + 1);
    const missed = new Map((session.teams || []).map(t => [t.id, roundsMissed(t)]));
    const ranked = teamIds.slice().sort((a,b) => (counts.get(a)||0)-(counts.get(b)||0) || (missed.get(a)||0)-(missed.get(b)||0) || (sitCounts.get(b)||0)-(sitCounts.get(a)||0) || Math.random()-0.5);
    const playing = ranked.slice(0, usable);
    const sitOutIds = ranked.slice(usable);
    const opp = new Map();
    const key = (a,b) => [a,b].sort().join('|');
    for (const r of session.rounds || []) for (const m of r.matches || []) if (m.team1Id && m.team2Id) { const k = key(m.team1Id, m.team2Id); opp.set(k, (opp.get(k)||0)+1); }
    const pairs = [];
    let pool = playing.slice();
    while (pool.length >= 2) {
      const a = pool.shift();
      let bestIdx = 0, bestScore = Infinity;
      for (let i = 0; i < pool.length; i++) {
        const b = pool[i]; const s = opp.get(key(a,b)) || 0;
        if (s < bestScore) { bestScore = s; bestIdx = i; if (s === 0) break; }
      }
      const b = pool.splice(bestIdx, 1)[0];
      pairs.push([a,b]);
    }
    return { matches: buildTeamMatches(pairs, session), sitOutIds };
  }

  function generateTeamKoth(session, teamIds) {
    const courtCount = Math.min(session.courts || 1, Math.floor(teamIds.length / 2));
    if (courtCount < 1) return { matches: [], sitOutIds: teamIds.slice() };
    const prev = session.rounds?.[session.rounds.length - 1];
    if (!prev || !prev.matches?.length) return generateTeamAmericano(session, teamIds);
    const buckets = Array.from({ length: courtCount }, () => []);
    const placed = new Set();
    prev.matches.forEach((m, ci) => {
      if (!m.team1Id || !m.team2Id) return;
      let w=m.team1Id, l=m.team2Id;
      if (isMatchComplete(m, session, prev)) { const {s1,s2}=matchScores(m,session,prev); if (s2>s1) { w=m.team2Id; l=m.team1Id; } }
      const up = Math.max(0, ci-1), down = Math.min(courtCount-1, ci+1);
      buckets[ci===0?0:up].push(w); buckets[ci>=courtCount-1?courtCount-1:down].push(l); placed.add(w); placed.add(l);
    });
    for (const id of teamIds) if (!placed.has(id)) { const b = buckets.find(x => x.length < 2); (b || buckets[buckets.length-1]).push(id); }
    const overflow = [];
    buckets.forEach(b => { while (b.length > 2) overflow.push(b.pop()); });
    for (const id of overflow) { const b = buckets.find(x => x.length < 2); if (b) b.push(id); }
    const pairs = buckets.filter(b => b.length === 2).map(b => b.slice(0,2));
    const used = new Set(pairs.flat());
    return { matches: buildTeamMatches(pairs, session), sitOutIds: teamIds.filter(id => !used.has(id)) };
  }

  // Fase grup dengan court lebih sedikit dari jumlah match per putaran. Tim yang
  // paling sedikit main (dan yang istirahat di ronde sebelumnya) didahulukan, lalu
  // lawan yang belum pernah dihadapi. Setelah semua lawan habis, siklus mengulang.
  function pickLimitedGroupMatches(session, groups, teamIds, limit) {
    const key = (a, b) => [a, b].sort().join('|');
    const pairPlayed = new Map(), teamPlayed = new Map();
    let lastGroupRound = null;
    for (const r of session.rounds || []) {
      if (r.stage && r.stage !== 'group') continue;
      lastGroupRound = r;
      for (const m of r.matches || []) {
        if (!m.team1Id || !m.team2Id) continue;
        pairPlayed.set(key(m.team1Id, m.team2Id), (pairPlayed.get(key(m.team1Id, m.team2Id)) || 0) + 1);
        teamPlayed.set(m.team1Id, (teamPlayed.get(m.team1Id) || 0) + 1);
        teamPlayed.set(m.team2Id, (teamPlayed.get(m.team2Id) || 0) + 1);
      }
    }
    const lastSit = new Set(lastGroupRound ? (lastGroupRound.sitOutIds || []) : []);
    const members = groups.map(g => ({ g, ids: (g.teamIds || []).filter(id => teamIds.includes(id)) })).filter(m => m.ids.length >= 2);
    const prio = (id) => (teamPlayed.get(id) || 0) * 50 - (lastSit.has(id) ? 25 : 0);
    let best = null;
    for (let attempt = 0; attempt < 150; attempt++) {
      const order = members.flatMap(m => m.ids.map(id => ({ id, m, r: prio(id) + Math.random() * 30 }))).sort((a, b) => a.r - b.r);
      const used = new Set(), chosen = [];
      let cost = 0;
      for (const t of order) {
        if (chosen.length >= limit) break;
        if (used.has(t.id)) continue;
        let bestB = null, bestS = Infinity;
        for (const b of t.m.ids) {
          if (b === t.id || used.has(b)) continue;
          const sc = (pairPlayed.get(key(t.id, b)) || 0) * 1000 + prio(b) + Math.random() * 5;
          if (sc < bestS) { bestS = sc; bestB = b; }
        }
        if (!bestB) continue;
        used.add(t.id); used.add(bestB);
        chosen.push([t.id, bestB, t.m.g]);
        cost += bestS + prio(t.id);
      }
      if (!best || chosen.length > best.chosen.length || (chosen.length === best.chosen.length && cost < best.cost)) best = { chosen, cost, used };
    }
    const matches = best.chosen.map(([a, b, g], i) => ({ id: uid(), court: i + 1, team1Id: a, team2Id: b, score1: '', score2: '', groupId: g.id, groupName: g.name, stage: 'group' }));
    const sitOutIds = members.flatMap(m => m.ids).filter(id => !best.used.has(id));
    return { matches, sitOutIds };
  }

  // v39: seeding knockout dari klasemen pool (Menang -> +/- -> + -> H2H). Urutan
  // seed: semua juara pool (A1, B1, ...), lalu runner-up (A2, B2, ...), dst. Dengan
  // penempatan bracket standar (1v8, 4v5, 2v7, 3v6) untuk 2 pool x 4 tim hasilnya
  // cross-seeding: QF1 A1-B4, QF2 B2-A3, QF3 B1-A4, QF4 A2-B3.
  // Tim yang lolos dari tiap pool, diurutkan menurut peringkat pool (juara pool dulu).
  function groupQualifiers(session, groups, teamIds) {
    const adv = Math.max(1, Number(session.groupAdvance) || 1);
    const pools = poolStandings({ ...session, groups });
    const active = new Set(teamIds);
    const perPool = pools.map(p => p.rows.filter(r => active.has(r.id)));
    const ranked = [];
    const seedLabels = {};
    for (let tier = 0; tier < adv; tier++) {
      perPool.forEach((rows, pi) => {
        const row = rows[tier];
        if (!row) return;
        ranked.push(row.id);
        seedLabels[row.id] = `${pools[pi].letter}${tier + 1}`;
      });
    }
    return { ranked, seedLabels };
  }
  function startKnockoutFromGroups(session, groups, teamIds) {
    const { ranked, seedLabels } = groupQualifiers(session, groups, teamIds);
    if (ranked.length < 2) return { matches: [], sitOutIds: [] };
    session.stage = 'knockout';
    session.bracketTeams = ranked;
    session.bracket = createBracketV2(session, ranked, seedLabels);
    const res = generateKnockout(session, ranked);
    if (!res.matches.length) { session.stage = 'group'; session.bracket = null; }
    return res;
  }

  // v39: bagi tim ke pool. Tim dengan pool manual (dari Fixed Partner) ditempatkan
  // lebih dulu; tim "Auto" (urutan sudah diacak) mengisi pool yang paling sedikit
  // anggotanya sehingga jumlah tim per pool tetap seimbang. Tanpa pilihan manual
  // hasilnya tetap acak dan seimbang seperti pembagian otomatis sebelumnya.
  function buildPoolGroups(session, teamIds, gCount) {
    const gs = Array.from({ length: gCount }, (_, i) => ({ id: uid(), name: poolName(i), teamIds: [] }));
    const byId = new Map((session.teams || []).map(t => [t.id, t]));
    const auto = [];
    teamIds.forEach(id => {
      const pool = byId.get(id)?.pool;
      if (Number.isInteger(pool) && pool >= 0 && pool < gCount) gs[pool].teamIds.push(id);
      else auto.push(id);
    });
    auto.forEach(id => {
      const min = Math.min(...gs.map(g => g.teamIds.length));
      const candidates = gs.filter(g => g.teamIds.length === min);
      candidates[Math.floor(Math.random() * candidates.length)].teamIds.push(id);
    });
    return gs;
  }

  function generateRoundRobin(session, teamIds, opts = {}) {
    ensureTeams(session);
    if (session.format === 'group-stage-ko' && session.stage === 'knockout') {
      return generateKnockout(session, teamIds);
    }
    const gCount = Math.max(1, Math.min(Number(session.groupCount) || 2, teamIds.length));
    const groups = Array.isArray(session.groups) && session.groups.length ? session.groups : (() => {
      session.groups = buildPoolGroups(session, teamIds, gCount);
      return session.groups;
    })();
    if (groups.some(g => (g.teamIds || []).filter(id => teamIds.includes(id)).length < 2)) {
      session.groups = null;
      return { matches: [], sitOutIds: teamIds.slice() };
    }
    const roundIdx = session.rounds.filter(r => !r.stage || r.stage === 'group').length;
    // Setelah semua ronde grup yang direncanakan selesai dibuat, "Ronde Berikutnya"
    // memulai knockout dari juara grup. Dulu transisi ini tidak pernah terjadi: ronde
    // grup terus dibuat ulang tanpa akhir.
    const plannedGroupRounds = Number(session.groupRounds) || (opts.silent ? 0 : roundIdx);
    if (session.format === 'group-stage-ko' && plannedGroupRounds > 0 && roundIdx >= plannedGroupRounds) {
      return startKnockoutFromGroups(session, groups, teamIds);
    }
    // Kalau pertandingan alami satu putaran melebihi jumlah court, jangan buat court
    // tambahan: pilih sebanyak court yang ada, sisanya jatuh ke ronde berikutnya.
    const courtLimit = Math.max(1, Number(session.courts) || 1);
    const natural = groups.reduce((sum, g) => sum + Math.floor((g.teamIds || []).filter(id => teamIds.includes(id)).length / 2), 0);
    // Kalau ada tim yang berhenti, rotasi tetap bisa mengulang lawan: pilih yang paling jarang bertemu.
    const shrunk = groups.some(g => (g.teamIds || []).some(id => !teamIds.includes(id)));
    if (natural > courtLimit || shrunk) return numberPoolMatches(session, pickLimitedGroupMatches(session, groups, teamIds, courtLimit));
    const matches = [];
    const sitOutIds = [];
    groups.forEach((g) => {
      const ids = (g.teamIds || []).filter(id => teamIds.includes(id));
      const n = ids.length;
      if (n < 2) return;
      const arr = ids.slice();
      if (n % 2 === 1) arr.push(null);
      const m = arr.length;
      const totalRounds = m - 1;
      const r = roundIdx % totalRounds;
      for (let i = 0; i < m / 2; i++) {
        const a = arr[(r + i) % (m - 1)];
        let b = arr[(m - 1 - i + r) % (m - 1)];
        if (i === 0) b = arr[m - 1];
        if (!a || !b) { if (a) sitOutIds.push(a); if (b) sitOutIds.push(b); continue; }
        matches.push({ id: uid(), court: matches.length + 1, team1Id: a, team2Id: b, score1: '', score2: '', groupId: g.id, groupName: g.name, stage: 'group' });
      }
    });
    // Semua pool main bersamaan dalam satu wave: Pool A di court awal, lalu Pool B, dst.
    return numberPoolMatches(session, { matches, sitOutIds });
  }

  // Nomor match berurutan per pool (Pool A Match 1, 2, 3, ...) untuk label kartu.
  function numberPoolMatches(session, res) {
    const counts = new Map();
    for (const r of session.rounds || []) for (const m of r.matches || []) {
      if (m.groupId) counts.set(m.groupId, (counts.get(m.groupId) || 0) + 1);
    }
    for (const m of res.matches || []) {
      if (!m.groupId) continue;
      const n = (counts.get(m.groupId) || 0) + 1;
      counts.set(m.groupId, n);
      m.poolMatchNo = n;
    }
    return res;
  }

  function nextPowerOfTwo(n) { let p = 1; while (p < n) p <<= 1; return p; }
  function generateKnockout(session, teamIds) {
    ensureTeams(session);
    if (!session.bracket) session.bracket = createBracketV2(session, teamIds, {});
    if (session.bracket.v === 2) return advanceBracketV2(session);
    return generateKnockoutLegacy(session, teamIds);
  }

  // ---------- Bracket v2 (v39) ----------
  // Struktur: main = upper bracket (babak 1 berisi seed), lower = lower bracket,
  // grandFinal (+ grandFinalReset bila juara lower menang). Semua slot selain seed
  // babak 1 dihitung ulang dari skor ronde (bracketMatchId) setiap kali dibaca,
  // jadi state yang dimuat dari Firebase / refresh / link editor selalu konsisten.
  function bracketSeedPositions(size) {
    let list = [1];
    while (list.length < size) {
      const n = list.length * 2;
      list = list.flatMap(sd => [sd, n + 1 - sd]);
    }
    return list;
  }
  function createBracketV2(session, seeds, seedLabels) {
    const n = seeds.length;
    const size = nextPowerOfTwo(Math.max(2, n));
    const k = Math.round(Math.log2(size));
    const type = session.bracketType === 'double' ? 'double' : 'single';
    const pos = bracketSeedPositions(size);
    const mk = (extra) => Object.assign({ id: uid(), aSet: false, bSet: false, done: false }, extra);
    const main = [];
    for (let r = 0; r < k; r++) {
      const count = size / Math.pow(2, r + 1);
      const round = [];
      for (let j = 0; j < count; j++) {
        if (r === 0) {
          const a = seeds[pos[2 * j] - 1] || null;
          const b = seeds[pos[2 * j + 1] - 1] || null;
          round.push(mk({ a, b, aSet: true, bSet: true }));
        } else round.push(mk({}));
      }
      main.push(round);
    }
    const lower = [];
    if (type === 'double' && k >= 2) {
      lower.push(Array.from({ length: size / 4 }, () => mk({})));
      for (let j = 2; j <= k; j++) {
        lower.push(Array.from({ length: size / Math.pow(2, j) }, () => mk({})));
        if (j < k) lower.push(Array.from({ length: size / Math.pow(2, j + 1) }, () => mk({})));
      }
    }
    const labels = {};
    Object.keys(seedLabels || {}).forEach(id => { if (seedLabels[id]) labels[id] = seedLabels[id]; });
    return {
      v: 2, type, size, teamCount: n, seeds: seeds.slice(), seedLabels: labels,
      main, lower, grandFinal: type === 'double' ? mk({}) : null, grandFinalReset: null, stage: 'Main R1', champion: null
    };
  }
  const asArr = (v) => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.keys(v).sort((a, b) => a - b).map(k => v[k]) : []);
  function normalizeBracketV2(b) {
    b.main = asArr(b.main).map(asArr);
    b.lower = asArr(b.lower).map(asArr);
    if (!b.seedLabels || typeof b.seedLabels !== 'object') b.seedLabels = {};
    return b;
  }
  function bracketResults(session) {
    const res = new Map(), created = new Set();
    for (const r of session.rounds || []) for (const m of r.matches || []) {
      if (!m.bracketMatchId) continue;
      created.add(m.bracketMatchId);
      if (!isMatchComplete(m, session, r)) continue;
      const { s1, s2 } = matchScores(m, session, r);
      if (s1 === s2) continue; // seri tidak menentukan pemenang knockout
      const winner = s1 > s2 ? m.team1Id : m.team2Id;
      res.set(m.bracketMatchId, { winner, loser: winner === m.team1Id ? m.team2Id : m.team1Id });
    }
    return { res, created };
  }
  // Hitung ulang seluruh slot, pemenang, bye, dan juara. Idempoten.
  function recomputeBracketV2(session) {
    const b = normalizeBracketV2(session.bracket);
    const { res, created } = bracketResults(session);
    const setSlot = (bm, side, src, pick) => {
      const ready = !!src && !!src.done;
      bm[side + 'Set'] = ready;
      bm[side] = ready ? (src[pick] || null) : null;
    };
    const finish = (bm) => {
      bm.winner = null; bm.loser = null; bm.done = false; bm.bye = false;
      if (!bm.aSet || !bm.bSet) return;
      if (bm.a && bm.b) {
        const r = res.get(bm.id);
        if (r) { bm.winner = r.winner; bm.loser = r.loser; bm.done = true; }
      } else {
        bm.winner = bm.a || bm.b || null; bm.loser = null; bm.done = true; bm.bye = true;
      }
    };
    b.main.forEach((round, r) => round.forEach((bm, j) => {
      if (r > 0) {
        const prev = b.main[r - 1];
        setSlot(bm, 'a', prev[2 * j], 'winner');
        setSlot(bm, 'b', prev[2 * j + 1], 'winner');
      } else { bm.aSet = true; bm.bSet = true; bm.a = bm.a || null; bm.b = bm.b || null; }
      finish(bm);
    }));
    const k = b.main.length;
    b.lower.forEach((round, i) => round.forEach((bm, j) => {
      if (i === 0) {
        setSlot(bm, 'a', b.main[0][2 * j], 'loser');
        setSlot(bm, 'b', b.main[0][2 * j + 1], 'loser');
      } else if (i % 2 === 1) {
        // Babak drop: pemenang lower vs yang kalah di upper (urutan dibalik / cross-drop
        // supaya tim tidak langsung bertemu lawan yang sama).
        const up = b.main[(i + 1) / 2] || [];
        setSlot(bm, 'a', b.lower[i - 1][j], 'winner');
        setSlot(bm, 'b', up[up.length - 1 - j], 'loser');
      } else {
        setSlot(bm, 'a', b.lower[i - 1][2 * j], 'winner');
        setSlot(bm, 'b', b.lower[i - 1][2 * j + 1], 'winner');
      }
      finish(bm);
    }));
    const upperFinal = b.main[k - 1]?.[0] || null;
    b.champion = null;
    b.podium = null;
    if (b.type !== 'double') {
      // Perebutan juara 3 (Single Elimination): dua tim yang kalah di semifinal.
      // Dibuat saat dibutuhkan dari pengaturan sesi, jadi bracket lama tetap valid.
      if (session.thirdPlace && k >= 2 && !b.thirdPlace) b.thirdPlace = { id: uid(), aSet: false, bSet: false, done: false };
      if (!session.thirdPlace && b.thirdPlace && !created.has(b.thirdPlace.id)) b.thirdPlace = null;
      if (b.thirdPlace) {
        const semis = b.main[k - 2] || [];
        setSlot(b.thirdPlace, 'a', semis[0], 'loser');
        setSlot(b.thirdPlace, 'b', semis[1], 'loser');
        finish(b.thirdPlace);
      }
      b.champion = upperFinal?.done ? (upperFinal.winner || null) : null;
      if (b.champion) {
        b.podium = {
          first: b.champion,
          second: upperFinal.loser || null,
          third: b.thirdPlace ? (b.thirdPlace.done ? (b.thirdPlace.winner || null) : undefined) : null
        };
      }
      return { b, res, created };
    }
    const lowerChampSrc = b.lower.length
      ? b.lower[b.lower.length - 1][0]
      : (upperFinal ? { done: upperFinal.done, winner: upperFinal.loser } : null);
    if (!b.grandFinal) b.grandFinal = { id: uid(), aSet: false, bSet: false, done: false };
    const gf = b.grandFinal;
    setSlot(gf, 'a', upperFinal, 'winner');
    setSlot(gf, 'b', lowerChampSrc, 'winner');
    finish(gf);
    const needReset = gf.done && !gf.bye && gf.winner && gf.winner === gf.b;
    if (needReset) {
      if (!b.grandFinalReset) b.grandFinalReset = { id: uid() };
      const gr = b.grandFinalReset;
      gr.aSet = true; gr.bSet = true; gr.a = gf.a; gr.b = gf.b;
      finish(gr);
      b.champion = gr.done ? gr.winner : null;
      if (b.champion) b.podium = { first: b.champion, second: gr.loser || null };
    } else {
      if (b.grandFinalReset && !created.has(b.grandFinalReset.id)) b.grandFinalReset = null;
      b.champion = gf.done ? (gf.winner || null) : null;
      if (b.champion) b.podium = { first: b.champion, second: gf.loser || null };
    }
    // Double Elimination: juara 3 = tim yang kalah di Lower Final.
    if (b.podium) {
      const lowerFinal = b.lower.length ? b.lower[b.lower.length - 1][0] : null;
      b.podium.third = lowerFinal?.done ? (lowerFinal.loser || null) : null;
    }
    return { b, res, created };
  }
  function bracketUpperRoundName(b, r) {
    const dist = b.main.length - r;
    const dbl = b.type === 'double';
    if (dist === 1) return dbl ? 'Upper Final' : 'Final';
    if (dist === 2) return dbl ? 'Upper SF' : 'SF';
    if (dist === 3) return 'QF';
    return `R${Math.pow(2, dist)}`;
  }
  function bracketLowerRoundName(b, i) {
    const fromEnd = b.lower.length - 1 - i;
    if (fromEnd === 0) return 'Lower Final';
    if (fromEnd === 1) return 'Lower SF';
    if (fromEnd === 2) return 'Lower QF';
    return `Lower R${i + 1}`;
  }
  function bracketMatchLabel(b, path, ri, j) {
    if (path === 'grand') return ri === 1 ? 'Grand Final Reset' : 'Grand Final';
    if (path === 'third') return 'Perebutan Juara 3';
    if (path === 'upper') {
      const name = bracketUpperRoundName(b, ri);
      const count = b.main[ri].length;
      if (count <= 1) return name;
      return /^R\d+$/.test(name) ? `${name} #${j + 1}` : `${name}${j + 1}`;
    }
    const name = bracketLowerRoundName(b, ri);
    const count = b.lower[ri].length;
    if (count <= 1) return name;
    return /^Lower R\d+$/.test(name) ? `${name} (${poolLetter(j)})` : `${name}${j + 1}`;
  }
  // Daftar semua match bracket (urut tampilan) dengan info jalur & label.
  function bracketV2Entries(b) {
    const out = [];
    b.main.forEach((round, r) => round.forEach((bm, j) => out.push({ bm, path: 'upper', ri: r, j, wave: r, stageStr: `Main R${r + 1}`, label: bracketMatchLabel(b, 'upper', r, j) })));
    b.lower.forEach((round, i) => round.forEach((bm, j) => out.push({ bm, path: 'lower', ri: i, j, wave: i + 1, stageStr: `Lower R${i + 1}`, label: bracketMatchLabel(b, 'lower', i, j) })));
    if (b.thirdPlace) out.push({ bm: b.thirdPlace, path: 'third', ri: 0, j: 0, wave: b.main.length - 1, stageStr: 'Third Place', label: 'Perebutan Juara 3' });
    const gfWave = Math.max(b.main.length, b.lower.length + 1);
    if (b.grandFinal) out.push({ bm: b.grandFinal, path: 'grand', ri: 0, j: 0, wave: gfWave, stageStr: 'Grand Final', label: 'Grand Final' });
    if (b.grandFinalReset) out.push({ bm: b.grandFinalReset, path: 'grand', ri: 1, j: 0, wave: gfWave + 1, stageStr: 'Grand Final Reset', label: 'Grand Final Reset' });
    return out;
  }
  // Skor babak sebelumnya dikoreksi setelah babak berikutnya dibuat: tim di match yang belum
  // ada skornya ikut diperbarui. Dulu tim yang salah tetap maju sampai juara.
  function syncBracketRounds(session) {
    const none = { changed: 0, stuck: 0 };
    if (session.bracket?.v !== 2) return none;
    const { b } = recomputeBracketV2(session);
    const slots = new Map(bracketV2Entries(b).map(e => [e.bm.id, e.bm]));
    const out = { ...none };
    for (const r of session.rounds) for (const m of r.matches || []) {
      const bm = slots.get(m.bracketMatchId);
      if (!bm?.a || !bm.b || (bm.a === m.team1Id && bm.b === m.team2Id)) continue;
      if (roundHasScores({ ...r, matches: [m] }, session)) { out.stuck++; continue; }
      m.team1Id = bm.a; m.team2Id = bm.b;
      out.changed++;
    }
    if (out.changed) recomputeBracketV2(session);
    return out;
  }
  // Double Elimination: Grand Final Reset hanya ada kalau juara lower menang di Grand Final.
  function dropUnneededReset(session) {
    const b = session.bracket?.v === 2 ? recomputeBracketV2(session).b : null;
    const gf = b?.grandFinal, reset = b?.grandFinalReset;
    if (!reset || !gf?.done || gf.winner === gf.b) return '';
    const idx = session.rounds.findIndex(r => (r.matches || []).some(m => m.bracketMatchId === reset.id));
    if (idx < 0) return '';
    if (roundHasScores(session.rounds[idx], session)) return 'played';
    session.rounds.splice(idx, 1);
    session.rounds.forEach((r, i) => { r.number = i + 1; });
    state.ui.viewingRound = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
    recomputeBracketV2(session);
    return 'removed';
  }
  // Skor fase grup dikoreksi setelah knockout dibuat: selama knockout belum ada skornya,
  // peserta dan bagannya disusun ulang dari klasemen pool yang baru.
  function syncKnockoutFromGroups(session) {
    const none = { changed: 0, stuck: 0 };
    if (session.format !== 'group-stage-ko' || session.stage !== 'knockout' || !(Number(session.groupRounds) > 0)) return none;
    const first = session.rounds.findIndex(r => r.stage && r.stage !== 'group');
    if (first < 0 || !Array.isArray(session.groups)) return none;
    const was = JSON.stringify(session.bracketTeams || []);
    const now = groupQualifiers(session, session.groups, activeTeams(session).map(tm => tm.id)).ranked;
    if (JSON.stringify(now) === was) return none;
    if (session.rounds.slice(first).some(r => roundHasScores(r, session))) return { changed: 0, stuck: 1 };
    const count = session.rounds.length;
    session.rounds.length = first;
    resetToGroupStage(session);
    generateNextRound(session, { silent: true, keepView: true });
    return { changed: 1 + Math.abs(count - session.rounds.length), stuck: 0 };
  }
  function resetToGroupStage(session) {
    session.stage = 'group';
    session.bracket = null;
    session.bracketTeams = [];
  }

  function advanceBracketV2(session) {
    const { b, created } = recomputeBracketV2(session);
    const courtLimit = Math.max(1, Number(session.courts) || 1);
    const pathRank = { third: -1, upper: 0, lower: 1, grand: 2 };
    // Prioritas: perebutan juara 3 dimainkan sebelum / bersamaan dengan final.
    const ready = bracketV2Entries(b)
      .filter(e => e.bm.aSet && e.bm.bSet && e.bm.a && e.bm.b && !e.bm.done && !created.has(e.bm.id))
      .sort((x, y) => (x.wave - y.wave) || (pathRank[x.path] - pathRank[y.path]) || (x.ri - y.ri) || (x.j - y.j))
      .slice(0, courtLimit) // sisa match muncul di wave berikutnya
      // Urutan court: final/upper di court awal, juara 3 sesudahnya.
      .sort((x, y) => ((x.path === 'third' ? 0.5 : pathRank[x.path]) - (y.path === 'third' ? 0.5 : pathRank[y.path])) || (x.ri - y.ri) || (x.j - y.j));
    if (!ready.length) return { matches: [], sitOutIds: [] };
    b.stage = ready[0].stageStr;
    const matches = ready.map((e, i) => ({
      id: uid(), court: i + 1, team1Id: e.bm.a, team2Id: e.bm.b, score1: '', score2: '',
      bracketMatchId: e.bm.id, bracket: e.stageStr, koLabel: e.label, koPath: e.path, stage: 'knockout'
    }));
    return { matches, sitOutIds: [] };
  }

  function generateKnockoutLegacy(session, teamIds) {
    if (!session.bracket) {
      const ordered = teamIds.slice();
      const size = nextPowerOfTwo(Math.max(2, ordered.length));
      while (ordered.length < size) ordered.push(null);
      const round1 = [];
      for (let i = 0; i < size / 2; i++) round1.push({ id: uid(), a: ordered[i], b: ordered[size - 1 - i], winner: null, loser: null, matchCreated: false });
      session.bracket = { type: session.bracketType || 'single', main: [round1], lower: [], grandFinal: null, grandFinalReset: null };
    }
    return advanceKnockout(session);
  }

  function bracketPodiumText(session) {
    const b = session.bracket;
    if (!b || b.v !== 2) return '';
    const pod = recomputeBracketV2(session).b.podium;
    if (!pod || !pod.first) return '';
    const nm = id => (session.teams || []).find(t => t.id === id)?.name || '';
    const parts = [`🥇 ${nm(pod.first)}`];
    if (pod.second) parts.push(`🥈 ${nm(pod.second)}`);
    if (pod.third) parts.push(`🥉 ${nm(pod.third)}`);
    return parts.join(' • ');
  }
  function bracketChampionName(session) {
    const b = session.bracket;
    if (b && b.v === 2) {
      const id = recomputeBracketV2(session).b.champion;
      return id ? ((session.teams || []).find(t => t.id === id)?.name || '') : '';
    }
    if (!b || !Array.isArray(b.main) || !b.main.length) return '';
    const totalMain = Math.max(1, Math.round(Math.log2((b.main[0]?.length || 1) * 2)));
    let id = null;
    if ((b.type || 'single') === 'single') id = b.main.length >= totalMain ? b.main[totalMain - 1]?.[0]?.winner : null;
    else id = b.grandFinalReset?.winner || (b.grandFinal?.winner && b.grandFinal.winner === b.main[totalMain - 1]?.[0]?.winner ? b.grandFinal.winner : null);
    return id ? ((session.teams || []).find(t => t.id === id)?.name || '') : '';
  }

  function advanceKnockout(session) {
    const b = session.bracket;
    if (!b) return { matches: [], sitOutIds: [] };
    // Firebase tidak menyimpan array kosong: pulihkan supaya bracket lama tidak error.
    b.main = asArr(b.main).map(asArr);
    b.lower = asArr(b.lower).map(asArr);
    const resolveByes = (rounds) => {
      for (const round of rounds || []) for (const m of round || []) {
        if (m.winner) continue;
        if (m.a && !m.b) { m.winner = m.a; m.loser = null; }
        else if (!m.a && m.b) { m.winner = m.b; m.loser = null; }
      }
    };
    resolveByes(b.main); resolveByes(b.lower);
    for (const r of session.rounds || []) for (const m of r.matches || []) {
      if (!m.bracketMatchId || !isMatchComplete(m, session, r)) continue;
      const { s1, s2 } = matchScores(m, session, r);
      if (s1 === s2) continue;
      const winner = s1 > s2 ? m.team1Id : m.team2Id;
      const loser = winner === m.team1Id ? m.team2Id : m.team1Id;
      const setW = (rounds) => { for (const round of rounds || []) for (const bm of round || []) if (bm.id === m.bracketMatchId) { bm.winner = winner; bm.loser = loser; } };
      setW(b.main); setW(b.lower);
      if (b.grandFinal && b.grandFinal.id === m.bracketMatchId) { b.grandFinal.winner = winner; b.grandFinal.loser = loser; }
      if (b.grandFinalReset && b.grandFinalReset.id === m.bracketMatchId) { b.grandFinalReset.winner = winner; b.grandFinalReset.loser = loser; }
    }
    resolveByes(b.main); resolveByes(b.lower);
    const courtLimit = Math.max(1, Number(session.courts) || 1);
    const buildPending = (round, label) => {
      const out = [];
      (round || []).forEach((bm) => {
        if (out.length >= courtLimit) return; // sisa match muncul di ronde berikutnya
        if (bm.matchCreated || bm.winner || !bm.a || !bm.b) return;
        out.push({ id: uid(), court: out.length + 1, team1Id: bm.a, team2Id: bm.b, score1: '', score2: '', bracketMatchId: bm.id, bracket: label, stage: 'knockout' });
        bm.matchCreated = true;
      });
      return out;
    };
    // Bracket baru berisi babak pertama; babak berikutnya dibuat bertahap. Jumlah total
    // babak dihitung dari ukuran bracket (dulu loop berhenti di babak terakhir yang sudah
    // ada, sehingga semifinal dan final tidak pernah terbentuk).
    const totalMain = Math.max(1, Math.round(Math.log2((b.main[0]?.length || 1) * 2)));
    for (let i = 0; i < b.main.length; i++) {
      const round = b.main[i];
      const pending = buildPending(round, `Main R${i+1}`);
      if (pending.length) { b.stage = `Main R${i+1}`; return { matches: pending, sitOutIds: [] }; }
      if (!round.every(m => m.winner)) return { matches: [], sitOutIds: [] };
      if (i >= totalMain - 1) break;
      if (!b.main[i+1]) {
        const next = [];
        for (let j = 0; j < round.length; j += 2) next.push({ id: uid(), a: round[j]?.winner || null, b: round[j+1]?.winner || null, winner: null, loser: null, matchCreated: false });
        b.main[i+1] = next;
      }
    }
    if ((b.type || 'single') === 'single') return { matches: [], sitOutIds: [] };
    // Double elimination: simple lower bracket
    if (!b.lower.length && b.main[0]) {
      const losers = b.main[0].map(m => m.loser).filter(Boolean);
      const lr = [];
      for (let i = 0; i + 1 < losers.length; i += 2) lr.push({ id: uid(), a: losers[i], b: losers[i+1], winner: null, loser: null, matchCreated: false });
      if (losers.length % 2 === 1) lr.push({ id: uid(), a: losers[losers.length-1], b: null, winner: losers[losers.length-1], loser: null, matchCreated: false });
      if (lr.length) b.lower.push(lr);
    }
    for (let i = 0; i < b.lower.length; i++) {
      const round = b.lower[i];
      const pending = buildPending(round, `Lower R${i+1}`);
      if (pending.length) { b.stage = `Lower R${i+1}`; return { matches: pending, sitOutIds: [] }; }
      if (!round.every(m => m.winner)) return { matches: [], sitOutIds: [] };
    }
    const mainChamp = b.main[b.main.length - 1]?.[0]?.winner;
    const lowerChamp = b.lower[b.lower.length - 1]?.[0]?.winner;
    if (mainChamp && lowerChamp) {
      if (!b.grandFinal) b.grandFinal = { id: uid(), a: mainChamp, b: lowerChamp, winner: null, loser: null, matchCreated: false };
      if (!b.grandFinal.winner && !b.grandFinal.matchCreated) {
        b.grandFinal.matchCreated = true; b.stage = "Grand Final";
        return { matches: [{ id: uid(), court: 1, team1Id: b.grandFinal.a, team2Id: b.grandFinal.b, score1:'', score2:'', bracketMatchId: b.grandFinal.id, bracket: 'Grand Final', stage:'knockout' }], sitOutIds: [] };
      }
      if (b.grandFinal.winner === lowerChamp && !b.grandFinalReset) {
        b.grandFinalReset = { id: uid(), a: mainChamp, b: lowerChamp, winner: null, loser: null, matchCreated: true }; b.stage = "Grand Final Reset";
        return { matches: [{ id: uid(), court: 1, team1Id: mainChamp, team2Id: lowerChamp, score1:'', score2:'', bracketMatchId: b.grandFinalReset.id, bracket: 'Grand Final Reset', stage:'knockout' }], sitOutIds: [] };
      }
    }
    return { matches: [], sitOutIds: [] };
  }

  function generateAmericano(session, shuffledIds) {
    const mixed = isMixedFormat(session.format);
    const gm = mixed ? genderMapFor(session) : null;
    const n = shuffledIds.length;
    let courtCount = Math.min(session.courts, Math.floor(n / 4));
    if (mixed) {
      const men = shuffledIds.filter(id => gm.get(id) === 'M').length;
      const women = shuffledIds.filter(id => gm.get(id) === 'F').length;
      courtCount = Math.min(courtCount, Math.floor(men / 2), Math.floor(women / 2));
    }
    if (courtCount < 1) return { matches: [], sitOutIds: shuffledIds.slice() };
    const usable = courtCount * 4;
    const counts = playCounts(session);
    const units = partnerUnitsForRound(session, session.rounds.length);
    const mode = formatMode(session, 'americano');
    const sitCounts = sitOutCounts(session);
    const blocked = expandBlockedForFixedPairs(session, lateCappedIds(session, counts, usable));
    const history = pairHistory(session);

    // Beberapa percobaan: pemain di batas kuota (playCount sama) dipilih acak tiap
    // percobaan, lalu pairing dioptimasi. Ambil susunan dengan penalti terendah.
    const ctx = buildPairingContext(session, shuffledIds, history, gm);
    let best = null, lastPicked = null;
    for (let attempt = 0; attempt < 14; attempt++) {
      // Enam percobaan biasa. Kalau masih ada partner berulang, coba lagi tanpa aturan
      // "yang main beruntun diberi jeda" (jumlah main tetap merata).
      if (attempt >= 6 && !best?.opt.cost.repeats) break;
      const ranked = shuffledIds.slice().sort(selectionPriority(session, counts, sitCounts, blocked, attempt >= 6));
      const picked = selectWithFixedPairs(ranked, usable, units, session, blocked);
      lastPicked = picked;
      const opt = optimizeRoundPairing(ctx, picked.playing, units, session, gm);
      if (opt && (!best || (attempt < 6 ? opt.cost.total < best.opt.cost.total : opt.cost.partner < best.opt.cost.partner - 5000))) best = { opt, picked };
      if (best && best.opt.cost.total === 0) break;
    }
    if (best) {
      return { matches: buildMatchesFromGroups(best.opt.groups, session), sitOutIds: best.picked.sitOutIds.slice() };
    }

    // Fallback (susunan tim tidak bisa dioptimasi): cara lama.
    const picked = lastPicked;
    const playing = picked.playing;
    const sitOutIds = picked.sitOutIds.slice();
    const groups = [];
    let pool = playing.slice();
    while (pool.length >= 4 && groups.length < courtCount) {
      const group = pickBestGroup(pool, history, units, session, gm);
      if (!group || group.length < 4) break;
      groups.push(group);
      pool = pool.filter(id => !group.includes(id));
    }
    while (pool.length >= 4 && groups.length < courtCount) {
      const group = pool.splice(0, 4);
      groups.push(splitFourForMatch(group, history, units, mode, gm));
    }
    reconcilePairsInGroups(groups, units, history, session, gm);

    return { matches: buildMatchesFromGroups(groups, session), sitOutIds: sitOutIds.concat(pool) };
  }

  // Biaya pairing disiapkan sekali per ronde (matriks id x id) supaya pencarian
  // ratusan kombinasi tetap instan.
  //  - partner yang sudah pernah dipasangkan: penalti sangat besar (kuadrat jumlah
  //    ulang) + tambahan besar kalau baru berpasangan di ronde tepat sebelumnya
  //  - lawan yang sama: penalti kecil (kuadrat) -> prioritas kedua
  //  - pernah satu match (partner maupun lawan): penalti kecil supaya teman main bervariasi
  function buildPairingContext(session, ids, history, gm) {
    const N = ids.length;
    const index = new Map(ids.map((id, i) => [id, i]));
    const pcost = new Float64Array(N * N);
    const ocost = new Float64Array(N * N);
    const MEET = 12;
    const prevKeys = new Set();
    const last = session.rounds[session.rounds.length - 1];
    if (last) for (const m of last.matches || []) {
      for (const t of [m.team1, m.team2]) if (t && t.length === 2) prevKeys.add([t[0], t[1]].sort().join('|'));
    }
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      if (i === j) continue;
      const a = ids[i], b = ids[j];
      const pn = history.partner(a, b);
      const on = history.opponent(a, b);
      pcost[i * N + j] = pn ? 10000 * pn * pn + (prevKeys.has([a, b].sort().join('|')) ? 20000 : 0) : MEET * on * on;
      ocost[i * N + j] = 12 * on * on + MEET * (pn + on) * (pn + on);
    }
    return { ids, index, N, pcost, ocost, gm };
  }

  // Susun tim + court untuk pemain yang main: simulated annealing dengan
  // beberapa restart. Pasangan terkunci (fixed / winner) tidak pernah dipecah.
  function optimizeRoundPairing(ctx, playing, units, session, gm) {
    const mixed = isMixedFormat(session.format);
    const { index, N, pcost, ocost } = ctx;
    const set = new Set(playing);
    if (playing.length < 4 || playing.length % 4 !== 0) return null;
    const locked = [];
    const lockedIds = new Set();
    for (const [a, b] of units || []) {
      if (!set.has(a) || !set.has(b) || lockedIds.has(a) || lockedIds.has(b)) continue;
      if (mixed && !teamIsMixed(gm, [a, b])) continue;
      locked.push([index.get(a), index.get(b)]);
      lockedIds.add(a); lockedIds.add(b);
    }
    const free = playing.filter(id => !lockedIds.has(id)).map(id => index.get(id));
    const isM = (i) => gm && gm.get(ctx.ids[i]) === 'M';
    const shuf = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };

    const initial = () => {
      const teams = locked.map(p => ({ p: p.slice(), locked: true }));
      if (mixed) {
        const men = shuf(free.filter(i => isM(i)));
        const women = shuf(free.filter(i => !isM(i)));
        if (men.length !== women.length) return null;
        for (let k = 0; k < men.length; k++) teams.push({ p: [men[k], women[k]], locked: false });
      } else {
        const f = shuf(free.slice());
        if (f.length % 2) return null;
        for (let k = 0; k < f.length; k += 2) teams.push({ p: [f[k], f[k + 1]], locked: false });
      }
      return teams.length % 2 === 0 ? shuf(teams) : null;
    };
    const costOf = (teams) => {
      let partner = 0, opp = 0, repeats = 0, invalid = 0;
      for (const t of teams) {
        if (!t.locked) { const c = pcost[t.p[0] * N + t.p[1]]; partner += c; if (c >= 10000) repeats++; }
        if (mixed && isM(t.p[0]) === isM(t.p[1])) invalid++;
      }
      for (let c = 0; c + 1 < teams.length; c += 2) {
        for (const a of teams[c].p) for (const b of teams[c + 1].p) opp += ocost[a * N + b];
      }
      return { total: partner + opp + invalid * 1e7, partner, opp, repeats };
    };
    const snapshot = (teams) => teams.map(t => ({ p: t.p.slice(), locked: t.locked }));

    let best = null;
    const RESTARTS = 4, ITERS = 500;
    for (let r = 0; r < RESTARTS; r++) {
      const teams = initial();
      if (!teams) return null;
      const unlockedCount = teams.filter(t => !t.locked).length;
      let cur = costOf(teams);
      if (!best || cur.total < best.cost.total) best = { teams: snapshot(teams), cost: cur };
      for (let it = 0; it < ITERS; it++) {
        const T = 6000 * Math.pow(0.002, it / ITERS);
        let undo;
        if (Math.random() < 0.3 || unlockedCount < 2) {
          const i = Math.floor(Math.random() * teams.length);
          let j = Math.floor(Math.random() * teams.length);
          if (i === j) continue;
          [teams[i], teams[j]] = [teams[j], teams[i]];
          undo = () => { [teams[i], teams[j]] = [teams[j], teams[i]]; };
        } else {
          // Posisi tim bisa tertukar, jadi cek flag locked langsung pada tim yang terpilih.
          const ti = Math.floor(Math.random() * teams.length);
          const tj = Math.floor(Math.random() * teams.length);
          if (ti === tj || teams[ti].locked || teams[tj].locked) continue;
          const pi = Math.floor(Math.random() * 2);
          let pj = Math.floor(Math.random() * 2);
          if (mixed) {
            pj = teams[tj].p.findIndex(x => isM(x) === isM(teams[ti].p[pi]));
            if (pj < 0) continue;
          }
          const tmp = teams[ti].p[pi]; teams[ti].p[pi] = teams[tj].p[pj]; teams[tj].p[pj] = tmp;
          undo = () => { const t2 = teams[ti].p[pi]; teams[ti].p[pi] = teams[tj].p[pj]; teams[tj].p[pj] = t2; };
        }
        const next = costOf(teams);
        const d = next.total - cur.total;
        if (d <= 0 || Math.random() < Math.exp(-d / T)) {
          cur = next;
          if (cur.total < best.cost.total) best = { teams: snapshot(teams), cost: cur };
        } else undo();
        if (best.cost.total === 0) break;
      }
      if (best.cost.total === 0) break;
    }
    const groups = [];
    for (let c = 0; c + 1 < best.teams.length; c += 2) {
      const t1 = best.teams[c].p.map(i => ctx.ids[i]);
      const t2 = best.teams[c + 1].p.map(i => ctx.ids[i]);
      groups.push([...t1, ...t2]);
    }
    return { groups, cost: best.cost };
  }

  function pairHistory(session) {
    const partners = new Map();
    const opponents = new Map();
    const key = (a,b) => [a,b].sort().join('|');
    const inc = (map,a,b) => { const k = key(a,b); map.set(k, (map.get(k)||0)+1); };
    for (const r of session.rounds) {
      for (const m of r.matches) {
        inc(partners, m.team1[0], m.team1[1]);
        inc(partners, m.team2[0], m.team2[1]);
        const idsM = matchTeamIds(m); for (const a of idsM.t1) for (const b of idsM.t2) inc(opponents, a, b);
      }
    }
    return {
      partner(a,b){ return partners.get(key(a,b))||0; },
      opponent(a,b){ return opponents.get(key(a,b))||0; },
      get(a,b){ return partners.get(key(a,b))||0; }
    };
  }

  // limit: hanya hitung ronde sebelum indeks ini (tanpa jatah titipan pemain terlambat).
  // Ronde tepat sebelum ronde berjalan bisa saja belum selesai: court yang cepat sudah
  // mulai ronde berikutnya sementara satu court masih main. Match itu bukan match batal.
  function overlapRoundIndex(session) {
    const last = lastScoredRoundIndex(session);
    if (last < 1 || roundComplete(session.rounds[last], session)) return -1;
    return roundHasScores(session.rounds[last - 1], session) && !roundComplete(session.rounds[last - 1], session) ? last - 1 : -1;
  }
  function playCounts(session, limit = null) {
    const counts = new Map();
    for (const p of session.players) counts.set(p.id, 0);
    // Match di ronde lama yang tidak pernah diisi skornya (batal/ditinggal) padahal ronde
    // sesudahnya sudah berjalan tidak dihitung sebagai jatah main, supaya pemainnya
    // didahulukan lagi. Match yang masih berjalan & ronde berikutnya tetap dihitung.
    const lastScored = lastScoredRoundIndex(session);
    const overlap = overlapRoundIndex(session);
    for (const [ri, r] of session.rounds.entries()) {
      if (limit !== null && ri >= limit) break;
      for (const m of r.matches) {
        if (ri < lastScored && ri !== overlap && !isMatchComplete(m, session, r)) continue;
        { const idsM=matchTeamIds(m); for (const id of [...idsM.t1, ...idsM.t2]) counts.set(id, (counts.get(id)||0)+1); }
      }
    }
    // Aturan "tidak dikejar": match yang terlewat sebelum datang dianggap sudah lewat,
    // jadi sejak datang pemain ini mendapat giliran yang sama dengan pemain lain.
    if (limit === null && lateRuleFor(session) === 'noCatchUp') {
      for (const p of session.players) if (p.lateArrived && p.lateCredit > 0) counts.set(p.id, (counts.get(p.id) || 0) + p.lateCredit);
    }
    return counts;
  }

  // Terlambat paling banyak 1 ronde setara dengan kebagian istirahat sekali, jadi pemainnya
  // dianggap tepat waktu. `firstRound` = indeks ronde pertama yang bisa ia mainkan.
  const LATE_GRACE_ROUNDS = 1;
  function clearLateIfShort(session, player, firstRound) {
    if (!player?.lateArrived || typeof player.lateFrom !== 'number') return false;
    if (firstRound - player.lateFrom > LATE_GRACE_ROUNDS) return false;
    // Ronde yang terlewat dicatat sebagai istirahat biasa, supaya undian ronde
    // berikutnya memperlakukannya sama dengan pemain lain yang istirahat.
    for (const r of session.rounds.slice(player.lateFrom, firstRound)) {
      const ids = r.matches.flatMap(m => { const x = matchTeamIds(m); return [...x.t1, ...x.t2]; });
      if (!ids.includes(player.id) && !(r.sitOutIds || []).includes(player.id)) r.sitOutIds = [...(r.sitOutIds || []), player.id];
    }
    clearLateFlag(player);
    return true;
  }
  function clearLateFlag(player) { player.lateArrived = false; delete player.lateFrom; delete player.lateCredit; }

  // Catat rata-rata match pemain tepat waktu saat pemain terlambat mulai ikut (sebelum
  // ronde ke-`limit`). Boleh pecahan supaya urutannya jatuh di tengah, bukan di ujung.
  function setLateCredit(session, player, limit) {
    if (lateRuleFor(session) !== 'noCatchUp' || !player?.lateArrived) return;
    const counts = playCounts(session, limit);
    const onTime = activePlayers(session).filter(p => p.id !== player.id && !p.lateArrived);
    if (!onTime.length) return;
    const avg = onTime.reduce((n, p) => n + (counts.get(p.id) || 0), 0) / onTime.length;
    const missed = Math.round((avg - (counts.get(player.id) || 0)) * 100) / 100;
    player.lateCredit = Math.max(Number(player.lateCredit) || 0, missed, 0);
  }

  function sitOutCounts(session) {
    const counts = new Map();
    for (const p of session.players) counts.set(p.id, 0);
    for (const r of session.rounds) {
      for (const id of (r.sitOutIds || [])) {
        if (!counts.has(id)) counts.set(id, 0);
        counts.set(id, (counts.get(id) || 0) + 1);
      }
    }
    return counts;
  }

  function completedPlayCounts(session) {
    const counts = new Map();
    for (const st of computeStandings(session)) counts.set(st.id, st.played);
    return counts;
  }

  // Pemain terlambat tetap boleh main, tetapi jumlah match-nya dijaga satu di
  // bawah pemain tepat waktu. Batas dihitung dari match yang sudah terjadwal
  // supaya saat beberapa ronde kosong disusun ulang, mereka tetap ikut terbagi
  // dan tidak berhenti main setelah satu ronde.
  function lateCappedIds(session, counts, usable) {
    const blocked = new Set();
    if (!lateRuleOn(session)) return blocked;
    const mixed = isMixedFormat(session.format);
    const gm = mixed ? genderMapFor(session) : null;
    const everyone = activePlayers(session);
    const slots = mixed ? usable / 2 : usable; // format mix: giliran dihitung per gender
    const playedOf = (p) => counts.get(p.id) || 0;
    for (const active of mixed ? ['M', 'F'].map(g => everyone.filter(p => gm.get(p.id) === g)) : [everyone]) {
      if (active.length <= slots) continue;
      const latePlayers = active.filter(p => isLateNoCompPlayer(session, p));
      const onTime = active.filter(p => !isLateNoCompPlayer(session, p));
      if (!latePlayers.length || !onTime.length) continue;
      // Patokannya pemain hadir penuh yang mainnya PALING SEDIKIT. Dulu yang paling banyak,
      // sehingga pemain tepat waktu bisa berakhir sama dengan yang terlambat.
      const full = onTime.filter(p => !roundsMissed(p));
      const min = Math.min(...(full.length ? full : onTime).map(playedOf));
      if (Math.max(...onTime.map(playedOf)) <= 0) continue;
      const waiting = onTime.filter(p => playedOf(p) <= min).length;
      const minRises = waiting + latePlayers.length <= slots; // semua yang paling sedikit pasti main di ronde ini
      for (const p of latePlayers) {
        // Bandingkan match yang benar-benar dimainkan, tanpa jatah titipan (lateCredit).
        const credit = lateRuleFor(session) === 'noCatchUp' ? (Number(p.lateCredit) || 0) : 0;
        const played = playedOf(p) - credit;
        // Minimal satu match tetap diberikan supaya pemain terlambat tidak terhenti
        // permanen ketika court penuh sejak ronde pertama.
        if (played < 1e-6) continue;
        if (played + 1 > (minRises ? min : min - 1) + 1e-6) blocked.add(p.id);
      }
    }
    return blocked;
  }

  // Pasangan tetap ikut istirahat bersama kalau salah satunya sedang dibatasi.
  function expandBlockedForFixedPairs(session, blocked) {
    if (!blocked.size) return blocked;
    const mateMap = fixedPartnerMap(session);
    for (const id of [...blocked]) {
      const mate = mateMap.get(id);
      if (mate) blocked.add(mate);
    }
    return blocked;
  }

  // Ronde yang dilewatkan saat tidak hadir (telat, keluar sebentar, baru ditambahkan).
  // Dicatat untuk pemain maupun tim. Istirahat biasa karena giliran tidak dihitung.
  function presenceRound(session) {
    const live = liveRoundIndex(session);
    return live >= 0 ? live : lastScoredRoundIndex(session) + 1;
  }
  function roundsMissed(entity) { return Math.max(0, Number(entity?.missed) || 0); }
  function markBack(entity, now) {
    if (typeof entity.awayFrom === 'number') entity.missed = roundsMissed(entity) + Math.max(0, now - entity.awayFrom);
    delete entity.awayFrom;
  }

  // Urutan prioritas pemain untuk ronde berikutnya (makin awal = makin wajib main):
  // 1) jumlah main (playCount) paling sedikit, lalu yang selalu hadir, 2) yang istirahat di ronde tepat
  // sebelumnya (hindari bye 2 ronde berturut-turut), 3) total bye paling banyak.
  // Lama main (positif) atau istirahat (negatif) beruntun tiap pemain sampai ronde terakhir.
  function currentStreaks(session) {
    const out = new Map(), done = new Set();
    for (let i = (session?.rounds || []).length - 1; i >= 0 && i >= session.rounds.length - 12; i--) {
      const r = session.rounds[i], seen = new Set();
      const mark = (id, d) => {
        if (seen.has(id)) return;
        seen.add(id);
        if (done.has(id)) return;
        const v = out.get(id) || 0;
        if (v && Math.sign(v) !== d) done.add(id); else out.set(id, v + d);
      };
      for (const m of r.matches || []) { const x = matchTeamIds(m); [...x.t1, ...x.t2].forEach(id => mark(id, 1)); }
      (r.sitOutIds || []).forEach(id => mark(id, -1));
      for (const id of out.keys()) if (!seen.has(id)) done.add(id);
    }
    return out;
  }

  function selectionPriority(session, counts, sitCounts, blocked, ignoreStreaks = false) {
    const streaks = ignoreStreaks ? new Map() : currentStreaks(session);
    const missed = new Map((session.players || []).map(p => [p.id, roundsMissed(p)]));
    const lastRound = session?.rounds?.length ? session.rounds[session.rounds.length - 1] : null;
    const satLast = new Set(lastRound ? (lastRound.sitOutIds || []) : []);
    return (a, b) => {
      const ba = blocked.has(a) ? 1 : 0;
      const bb = blocked.has(b) ? 1 : 0;
      if (ba !== bb) return ba - bb;
      const ca = counts.get(a) || 0;
      const cb = counts.get(b) || 0;
      if (ca !== cb) return ca - cb;
      const lateLast = lateRuleFor(session) === 'noCompFewer';
      const lateA = lateLast && isLateNoCompPlayer(session, playerById(session, a)) ? 1 : 0;
      const lateB = lateLast && isLateNoCompPlayer(session, playerById(session, b)) ? 1 : 0;
      // Pemain tepat waktu didahulukan saat jumlah match sama.
      if (lateA !== lateB) return lateA - lateB;
      // Yang selalu hadir didahulukan dari yang sempat melewatkan ronde, supaya yang
      // telat tidak pernah main lebih banyak dari pemain yang hadir penuh.
      const ma = missed.get(a) || 0;
      const mb = missed.get(b) || 0;
      if (ma !== mb) return ma - mb;
      const la = satLast.has(a) ? 1 : 0;
      const lb = satLast.has(b) ? 1 : 0;
      if (la !== lb) return lb - la;
      // Pemain dengan istirahat lebih banyak didahulukan supaya giliran merata.
      const sa = sitCounts.get(a) || 0;
      const sb = sitCounts.get(b) || 0;
      if (sa !== sb) return sb - sa;
      // Yang paling lama menunggu didahulukan; yang sudah main beruntun diberi jeda dulu.
      const ra = streaks.get(a) || 0;
      const rb = streaks.get(b) || 0;
      if (ra !== rb) return ra - rb;
      return Math.random() - 0.5;
    };
  }

  // Memilih pemain yang main di ronde ini.
  // - Pemain dengan playCount lebih rendah WAJIB masuk lebih dulu (ordered sudah
  //   diurutkan oleh selectionPriority). Pemain di batas kuota (playCount sama)
  //   dipilih menurut urutan tie-break.
  // - Pasangan (fixed / winner) hanya didahulukan kalau kedua anggotanya tidak
  //   melewati batas playCount, sehingga jeda partner winner tidak merusak
  //   pemerataan (maxPlay - minPlay <= 1).
  function selectWithFixedPairs(ordered, usable, units, session, blocked = null) {
    const mixed = isMixedFormat(session?.format);
    const gm = mixed ? genderMapFor(session) : null;
    const needPerGender = Math.floor(usable / 2);
    const available = new Set(ordered);
    const hasPlayers = !!(session && Array.isArray(session.players));
    const counts = hasPlayers ? playCounts(session) : new Map();
    const cnt = (id) => counts.get(id) || 0;
    const isBlocked = (id) => !!(blocked && blocked.has(id));
    const groupOf = (id) => mixed ? (gm.get(id) || '') : 'A';
    const capOf = () => mixed ? needPerGender : usable;

    const lists = new Map();
    for (const id of ordered) {
      if (isBlocked(id)) continue;
      const g = groupOf(id);
      if (!g) continue;
      if (!lists.has(g)) lists.set(g, []);
      lists.get(g).push(id);
    }
    const lastRoundSel = session?.rounds?.length ? session.rounds[session.rounds.length - 1] : null;
    const satLastSel = new Set(lastRoundSel ? (lastRoundSel.sitOutIds || []) : []);
    const cutoff = new Map(), quota = new Map(), usedBoundary = new Map(), protectedSlots = new Map(), usedFree = new Map();
    for (const [g, list] of lists) {
      const sorted = list.slice().sort((a, b) => cnt(a) - cnt(b));
      const cap = capOf();
      const c = cnt(sorted[Math.min(cap, sorted.length) - 1]);
      cutoff.set(g, c);
      quota.set(g, Math.max(0, cap - sorted.filter(id => cnt(id) < c).length));
      usedBoundary.set(g, 0);
      // Slot batas yang "dijatah" untuk pemain yang istirahat di ronde sebelumnya.
      protectedSlots.set(g, Math.min(quota.get(g), sorted.filter(id => cnt(id) === c && satLastSel.has(id)).length));
      usedFree.set(g, 0);
    }
    // Pasangan winner tidak boleh memberi giliran lebih dulu kepada pemain yang sempat
    // absen selagi pemain hadir penuh dengan jumlah main sama masih mengantre.
    const cutsQueue = (id) => {
      const g = groupOf(id), c = cutoff.get(g);
      if (!hasPlayers || cnt(id) !== c || !roundsMissed(playerById(session, id))) return false;
      return lists.get(g).filter(x => cnt(x) === c && !roundsMissed(playerById(session, x))).length > 0
        && lists.get(g).filter(x => cnt(x) === c).length > quota.get(g);
    };
    const unitOk = (a, b) => {
      if (hardMate.get(a) !== b && (cutsQueue(a) || cutsQueue(b))) return false;
      const need = new Map();
      for (const id of [a, b]) {
        const g = groupOf(id);
        if (!cutoff.has(g) || cnt(id) > cutoff.get(g)) return false;
        if (cnt(id) === cutoff.get(g)) need.set(g, (need.get(g) || 0) + 1);
      }
      for (const [g, n] of need) if (usedBoundary.get(g) + n > quota.get(g)) return false;
      // Pasangan (winner) tidak boleh merebut slot pemain yang baru istirahat,
      // supaya tidak ada yang istirahat dua ronde berturut-turut karena pasangan ini.
      const needFree = new Map();
      for (const id of [a, b]) {
        const g = groupOf(id);
        if (cnt(id) === cutoff.get(g) && !satLastSel.has(id)) needFree.set(g, (needFree.get(g) || 0) + 1);
      }
      for (const [g, n] of needFree) if (usedFree.get(g) + n > quota.get(g) - protectedSlots.get(g)) return false;
      return true;
    };

    const hardMate = new Map();
    if (hasPlayers) {
      for (const [a, b] of activeFixedPairs(session)) {
        if (mixed && !teamIsMixed(gm, [a, b])) continue;
        hardMate.set(a, b); hardMate.set(b, a);
      }
    }

    const selected = [];
    const selectedSet = new Set();
    let countM = 0, countF = 0;
    const canTake = (g) => !mixed || (!!g && (g === 'M' ? countM < needPerGender : countF < needPerGender));
    const take = (id) => {
      selected.push(id);
      selectedSet.add(id);
      const g = groupOf(id);
      if (cutoff.has(g) && cnt(id) === cutoff.get(g)) usedBoundary.set(g, (usedBoundary.get(g) || 0) + 1);
      if (mixed) { if (gm.get(id) === 'M') countM++; else countF++; }
    };
    for (const [a, b] of shuffle(units || [])) {
      if (isBlocked(a) || isBlocked(b)) continue;
      if (!available.has(a) || !available.has(b)) continue;
      if (selectedSet.has(a) || selectedSet.has(b)) continue;
      if (selected.length + 2 > usable) continue;
      if (mixed && (!teamIsMixed(gm, [a, b]) || countM >= needPerGender || countF >= needPerGender)) continue;
      if (!unitOk(a, b)) continue;
      for (const id of [a, b]) { const g = groupOf(id); if (cnt(id) === cutoff.get(g) && !satLastSel.has(id)) usedFree.set(g, usedFree.get(g) + 1); }
      take(a); take(b);
    }
    for (const id of ordered) {
      if (selected.length >= usable) break;
      if (selectedSet.has(id)) continue;
      if (!canTake(mixed ? gm.get(id) : '')) continue;
      const mate = hardMate.get(id);
      if (mate && available.has(mate) && !selectedSet.has(mate) && !isBlocked(mate)) {
        // Pasangan tetap selalu main / istirahat bersama.
        if (selected.length + 2 > usable) continue;
        take(id);
        if (!canTake(mixed ? gm.get(mate) : '')) { selected.pop(); selectedSet.delete(id); if (mixed) { if (gm.get(id) === 'M') countM--; else countF--; } continue; }
        take(mate);
        continue;
      }
      take(id);
    }
    return { playing: selected, sitOutIds: ordered.filter(id => !selectedSet.has(id)) };
  }

  function permutations4(arr) {
    const out = [];
    const used = new Array(arr.length).fill(false);
    const cur = [];
    const walk = () => {
      if (cur.length === 4) { out.push(cur.slice()); return; }
      for (let i = 0; i < arr.length; i++) {
        if (used[i]) continue;
        used[i] = true; cur.push(arr[i]); walk(); cur.pop(); used[i] = false;
      }
    };
    walk();
    return out;
  }

  function reconcilePairsInGroups(groups, units, history, session, gm) {
    const partner = new Map();
    for (const [a, b] of units || []) { partner.set(a, b); partner.set(b, a); }
    for (const [a, b] of units || []) {
      const gi = groups.findIndex(g => g.includes(a));
      const gj = groups.findIndex(g => g.includes(b));
      if (gi < 0 || gj < 0 || gi === gj) continue;
      const freeInA = groups[gi].filter(id => !partner.has(id));
      const freeInB = groups[gj].filter(id => !partner.has(id));
      if (freeInA.length) {
        const slot = freeInA[freeInA.length - 1];
        groups[gi][groups[gi].indexOf(slot)] = b;
        groups[gj][groups[gj].indexOf(b)] = slot;
      } else if (freeInB.length) {
        const slot = freeInB[freeInB.length - 1];
        groups[gj][groups[gj].indexOf(slot)] = a;
        groups[gi][groups[gi].indexOf(a)] = slot;
      }
    }
    // Pastikan pasangan tidak hanya satu match, tapi benar-benar satu tim.
    for (const [a, b] of units || []) {
      const gi = groups.findIndex(g => g.includes(a) && g.includes(b));
      if (gi < 0) continue;
      const g = groups[gi];
      const ia = g.indexOf(a), ib = g.indexOf(b);
      const sameSide = (ia < 2 && ib < 2) || (ia >= 2 && ib >= 2);
      if (sameSide) continue;
      const sideStart = ia < 2 ? 0 : 2;
      const candidates = [sideStart, sideStart + 1].filter(i => !partner.has(g[i]));
      if (!candidates.length) continue;
      let freeIdx = candidates[0];
      let bestScore = Infinity;
      for (const i of candidates) {
        const trial = g.slice();
        const other = trial[i];
        trial[i] = b;
        trial[ib] = other;
        const score = history
          ? history.partner(trial[0], trial[1]) + history.partner(trial[2], trial[3])
          : 0;
        if (score < bestScore) { bestScore = score; freeIdx = i; }
      }
      const other = g[freeIdx];
      g[freeIdx] = b;
      g[ib] = other;
    }
    // Format mix: setiap tim harus M+F. Cari permutasi terbaik yang tetap
    // menjaga unit (fixed/winner) dalam satu sisi.
    if (isMixedFormat(session?.format) && gm) {
      const respectsUnits = (p) => (units || []).every(([a, b]) => {
        if (!p.includes(a) || !p.includes(b)) return true;
        const ia = p.indexOf(a), ib = p.indexOf(b);
        return (ia < 2 && ib < 2) || (ia >= 2 && ib >= 2);
      });
      for (const g of groups) {
        if (g.length < 4) continue;
        if (teamIsMixed(gm, [g[0], g[1]]) && teamIsMixed(gm, [g[2], g[3]])) continue;
        let best = null, bestScore = Infinity;
        const seen = new Set();
        for (const p of permutations4(g)) {
          const key = p.join('|');
          if (seen.has(key)) continue;
          seen.add(key);
          if (!teamIsMixed(gm, [p[0], p[1]]) || !teamIsMixed(gm, [p[2], p[3]])) continue;
          if (!respectsUnits(p)) continue;
          const score = history ? history.partner(p[0], p[1]) + history.partner(p[2], p[3]) : 0;
          if (score < bestScore) { bestScore = score; best = p; }
        }
        if (best) for (let i = 0; i < 4; i++) g[i] = best[i];
      }
    }
    return groups;
  }

  function groupUnitsIntoCourts(ids, session) {
    const used = new Set();
    const units = [];
    for (const [a, b] of activeFixedPairs(session)) {
      if (!ids.includes(a) || !ids.includes(b) || used.has(a) || used.has(b)) continue;
      units.push({ ids: [a, b] });
      used.add(a); used.add(b);
    }
    for (const id of ids) if (!used.has(id)) units.push({ ids: [id] });
    const pairs = shuffle(units.filter(u => u.ids.length === 2).map(u => u.ids));
    const singles = shuffle(units.filter(u => u.ids.length === 1).map(u => u.ids[0]));
    const courts = [];
    const leftovers = [];
    let cur = [];
    for (const pair of pairs) {
      if (cur.length === 0) { cur = pair.slice(); continue; }
      if (cur.length === 2) { courts.push([...cur, ...pair]); cur = []; continue; }
      while (cur.length < 4 && singles.length) cur.push(singles.shift());
      if (cur.length === 4) courts.push(cur);
      else leftovers.push(...cur);
      cur = pair.slice();
    }
    while (singles.length) {
      cur.push(singles.shift());
      if (cur.length === 4) { courts.push(cur); cur = []; }
    }
    if (cur.length) leftovers.push(...cur);
    return { courts, sitOut: leftovers };
  }

  function rankPairingScore(t1, t2, history, mode, g, gm, pairing = 'smart') {
    const penalty = modeIsMixed(mode) && (!teamIsMixed(gm, t1) || !teamIsMixed(gm, t2)) ? 1000000 : 0;
    const partnerScore = history.partner(t1[0], t1[1]) + history.partner(t2[0], t2[1]);
    let oppScore = 0;
    for (const a of t1) for (const b of t2) oppScore += history.opponent(a, b);
    if (modeBase(mode) === 'mexicano') {
      const rank = new Map(g.map((id, i) => [id, i + 1]));
      const sum1 = rank.get(t1[0]) + rank.get(t1[1]);
      const sum2 = rank.get(t2[0]) + rank.get(t2[1]);
      const balance = Math.abs(sum1 - sum2);
      // 1&4 vs 2&3 punya selisih 0; 1&3 vs 2&4 punya selisih 2.
      const target = pairing === 'competitive' ? 2 : 0;
      // 1&2 vs 3&4 paling timpang: hanya dipakai kalau dua susunan lain sudah sering berulang.
      const pairingPenalty = Math.abs(balance - target) * 4 + (balance === 4 ? 4 : 0);
      return penalty + partnerScore * 12 + oppScore * 2 + pairingPenalty;
    }
    // Americano: hindari pengulangan pasangan seminimal mungkin. Bobot besar
    // membuat split dengan pasangan baru selalu menang atas split yang mengulang.
    return penalty + partnerScore * 1000 + oppScore;
  }

  function splitFourForMatch(g, history, units, mode, gm, pairing = 'smart') {
    const mixed = modeIsMixed(mode);
    const base = modeBase(mode);
    let pairs = (units || []).filter(([a, b]) => g.includes(a) && g.includes(b));
    if (mixed) pairs = pairs.filter(p => teamIsMixed(gm, p));
    if (pairs.length >= 2) {
      return [...shuffle(pairs[0].slice()), ...shuffle(pairs[1].slice())];
    }
    if (pairs.length === 1) {
      const others = g.filter(id => !pairs[0].includes(id));
      if (others.length === 2 && (!mixed || teamIsMixed(gm, others))) {
        return [...pairs[0], ...shuffle(others)];
      }
    }
    if (base === 'king' || !history) {
      if (mixed && gm) {
        const valid = permutations4(g).filter(p => teamIsMixed(gm, [p[0], p[1]]) && teamIsMixed(gm, [p[2], p[3]]));
        if (valid.length) return valid[0];
      }
      return shuffle(g);
    }
    let splits = [
      [[g[0], g[1]], [g[2], g[3]]],
      [[g[0], g[2]], [g[1], g[3]]],
      [[g[0], g[3]], [g[1], g[2]]]
    ];
    if (mixed) {
      const valid = splits.filter(([t1, t2]) => teamIsMixed(gm, t1) && teamIsMixed(gm, t2));
      if (valid.length) splits = valid;
    }
    let best = splits[0];
    if (base === 'mexicano') {
      const idx = pairing === 'competitive' ? 1 : 2; // 1&3vs2&4 or 1&4vs2&3
      best = splits[idx] || splits[0];
    }
    let bestScore = Infinity;
    for (const [t1, t2] of splits) {
      const score = rankPairingScore(t1, t2, history, mode, g, gm, pairing);
      if (score < bestScore) { bestScore = score; best = [t1, t2]; }
    }
    return [...best[0], ...best[1]];
  }

  function fourCombinations(arr) {
    const out = [];
    for (let i = 0; i < arr.length - 3; i++)
      for (let j = i + 1; j < arr.length - 2; j++)
        for (let k = j + 1; k < arr.length - 1; k++)
          for (let l = k + 1; l < arr.length; l++)
            out.push([arr[i], arr[j], arr[k], arr[l]]);
    return out;
  }

  function pickBestGroup(pool, history, units, session, gm) {
    const mode = formatMode(session, 'americano');
    const pairing = isMexicanoFamily(session.format) ? mexicanoPairingFor(session) : 'smart';
    const unitMate = new Map((units || []).flatMap(([a,b]) => [[a,b],[b,a]]));
    const mixed = modeIsMixed(mode);
    const validGroup = (g) => {
      if (g.length !== 4) return false;
      for (const id of g) {
        const mate = unitMate.get(id);
        if (mate && pool.includes(mate) && !g.includes(mate)) return false;
      }
      if (mixed && gm) {
        const men = g.filter(id => gm.get(id) === 'M').length;
        const women = g.filter(id => gm.get(id) === 'F').length;
        if (men !== 2 || women !== 2) return false;
      }
      return true;
    };

    if (pool.length <= 4) return splitFourForMatch(pool, history, units, mode, gm, pairing);

    const arr = shuffle(pool.slice());
    let combos = [];
    if (mixed) {
      const men = arr.filter(id => gm.get(id) === 'M');
      const women = arr.filter(id => gm.get(id) === 'F');
      for (let i = 0; i < men.length - 1; i++)
        for (let j = i + 1; j < men.length; j++)
          for (let k = 0; k < women.length - 1; k++)
            for (let l = k + 1; l < women.length; l++) {
              const g = [men[i], men[j], women[k], women[l]];
              if (validGroup(g)) combos.push(g);
            }
    } else {
      combos = fourCombinations(arr).filter(validGroup);
    }
    if (!combos.length) {
      const g = [];
      for (const id of arr) {
        if (g.length >= 4) break;
        if (g.includes(id)) continue;
        g.push(id);
        const mate = unitMate.get(id);
        if (mate && !g.includes(mate) && g.length < 4 && pool.includes(mate)) g.push(mate);
      }
      while (g.length < 4) { const next = arr.find(id => !g.includes(id)); if (!next) break; g.push(next); }
      return splitFourForMatch(g.slice(0,4), history, units, mode, gm, pairing);
    }
    if (combos.length > 1200) combos = shuffle(combos).slice(0, 1200);
    let best = null, bestScore = Infinity;
    for (const combo of combos) {
      const arranged = splitFourForMatch(combo, history, units, mode, gm, pairing);
      const score = rankPairingScore([arranged[0],arranged[1]],[arranged[2],arranged[3]], history, mode, combo, gm, pairing) + Math.random() * 0.001;
      if (score < bestScore) { bestScore = score; best = arranged; }
    }
    return best || splitFourForMatch(arr.slice(0,4), history, units, mode, gm, pairing);
  }

  function bestPairingForFour(g, history, units, session, gm) { return splitFourForMatch(g, history, units, formatMode(session, 'americano'), gm); }
  function bestMexicanoPairing(g, history, units, session, gm) { return splitFourForMatch(g, history, units, formatMode(session, 'mexicano'), gm); }

  function generateMexicano(session, shuffledIds) {
    const mixed = isMixedFormat(session.format);
    const gm = mixed ? genderMapFor(session) : null;
    const n = shuffledIds.length;
    let courtCount = Math.min(session.courts, Math.floor(n / 4));
    if (mixed) {
      const men = shuffledIds.filter(id => gm.get(id) === 'M').length;
      const women = shuffledIds.filter(id => gm.get(id) === 'F').length;
      courtCount = Math.min(courtCount, Math.floor(men / 2), Math.floor(women / 2));
    }
    if (courtCount < 1) return { matches: [], sitOutIds: shuffledIds.slice() };
    const usable = courtCount * 4;
    const counts = playCounts(session);
    const completedCounts = completedPlayCounts(session);
    const sitCounts = sitOutCounts(session);
    const history = pairHistory(session);
    const pairing = mexicanoPairingFor(session);
    const active = activePlayers(session);
    const maxPlayedActive = active.reduce((m, p) => Math.max(m, completedCounts.get(p.id) || 0), 0);
    const everyoneHasPlayed = active.length > 0 && active.every(p => (completedCounts.get(p.id) || 0) > 0
      || (lateRuleFor(session) === 'noCatchUp' && p.lateArrived)); // yang telat belum tentu langsung main
    // Ranking baru dipakai kalau semua pemain sudah menyelesaikan minimal satu
    // match. Sebelum itu susunan ronde tetap acak/merata, bukan mengikuti
    // match yang baru dijadwalkan tetapi belum ada skornya.
    const useRanking = session.rounds.length > 0 && everyoneHasPlayed && maxPlayedActive > 0;
    const blocked = expandBlockedForFixedPairs(session, lateCappedIds(session, counts, usable));
    const selectionOrder = shuffledIds.slice().sort(selectionPriority(session, counts, sitCounts, blocked));
    let rankMap = null;
    if (useRanking) {
      const standings = computeStandings(session).filter(s => s.active);
      rankMap = new Map(standings.map((s, i) => [s.id, i]));
      for (const id of shuffledIds) if (!rankMap.has(id)) rankMap.set(id, standings.length + 1);
    }
    const units = mixed
      ? activeFixedPairs(session).filter(p => teamIsMixed(gm, p))
      : activeFixedPairs(session);
    const picked = selectWithFixedPairs(selectionOrder, usable, units, session, blocked);
    const playingSet = new Set(picked.playing);
    // Setelah ada ranking, kelompok 4 pemain diurutkan menurut klasemen. Kalau
    // ada pasangan tetap, urutan pilihan dipertahankan supaya pasangan tidak
    // terpisah ke court berbeda.
    let playing = (useRanking && rankMap && !units.length)
      ? shuffledIds
          .filter(id => playingSet.has(id))
          .sort((a, b) => (rankMap.get(a) ?? 999) - (rankMap.get(b) ?? 999))
      : picked.playing;
    // Dengan pasangan tetap: pasangan diperlakukan sebagai satu blok (ranking rata-rata
    // kedua anggota), lalu blok diurutkan menurut klasemen dan diisi ke court 4 orang
    // tanpa memisahkan pasangan. Dulu adanya satu pasangan tetap membuat seluruh
    // pembagian court Mexicano mengabaikan ranking.
    if (useRanking && rankMap && units.length && !mixed) {
      const mate = new Map(units.flatMap(([a, b]) => [[a, b], [b, a]]));
      const seen = new Set();
      const blocks = [];
      for (const id of picked.playing) {
        if (seen.has(id)) continue;
        const m = mate.get(id);
        if (m && playingSet.has(m)) {
          seen.add(id); seen.add(m);
          blocks.push({ ids: [id, m], r: ((rankMap.get(id) ?? 999) + (rankMap.get(m) ?? 999)) / 2 });
        } else { seen.add(id); blocks.push({ ids: [id], r: rankMap.get(id) ?? 999 }); }
      }
      blocks.sort((a, b) => a.r - b.r);
      const ordered = [];
      while (blocks.length) {
        let room = 4;
        for (let i = 0; i < blocks.length && room > 0;) {
          if (blocks[i].ids.length <= room) { room -= blocks[i].ids.length; ordered.push(...blocks[i].ids); blocks.splice(i, 1); }
          else i++;
        }
        if (room === 4) break;
      }
      // Urutan di dalam grup tetap menurut ranking supaya pola 1&4 vs 2&3 berlaku.
      for (let i = 0; i < ordered.length; i += 4) {
        const g = ordered.slice(i, i + 4).sort((a, b) => (rankMap.get(a) ?? 999) - (rankMap.get(b) ?? 999));
        ordered.splice(i, g.length, ...g);
      }
      if (ordered.length === picked.playing.length) playing = ordered;
    }
    const sitOutIds = picked.sitOutIds.slice();
    const rankGroups = [];
    if (mixed) {
      const men = playing.filter(id => gm.get(id) === 'M');
      const women = playing.filter(id => gm.get(id) === 'F');
      for (let i = 0; i < courtCount; i++) {
        const g = [...men.slice(i * 2, i * 2 + 2), ...women.slice(i * 2, i * 2 + 2)];
        if (g.length < 4 || !quadIsPairable(gm, g)) { sitOutIds.push(...g); continue; }
        rankGroups.push(g);
      }
    } else {
      for (let i = 0; i < playing.length; i += 4) {
        const g = playing.slice(i, i + 4);
        if (g.length < 4) { sitOutIds.push(...g); continue; }
        rankGroups.push(g);
      }
    }
    // Peringkat menentukan grup 4 pemain, tapi penempatan grup ke lapangan diacak.
    const courtGroups = shuffle(rankGroups);
    const groups = courtGroups.map(g => splitFourForMatch(g, history, units, formatMode(session, 'mexicano'), gm, pairing));
    reconcilePairsInGroups(groups, units, history, session, gm);
    return { matches: buildMatchesFromGroups(groups, session), sitOutIds };
  }

  function generateKing(session, shuffledIds) {
    const n = shuffledIds.length;
    const courtCount = Math.min(session.courts, Math.floor(n / 4));
    const usable = courtCount * 4;
    let courtsPlayers = []; // array of 4-player arrays per court

    if (session.rounds.length === 0) {
      const picked = selectWithFixedPairs(shuffledIds, usable, activeFixedPairs(session), session);
      courtsPlayers = groupUnitsIntoCourts(picked.playing, session).courts;
    } else {
      const prev = session.rounds[session.rounds.length - 1];
      // Determine movement based on previous results
      const courtResult = new Map(); // playerId -> targetCourtIndex
      // initialize with previous court positions
      prev.matches.forEach((m, ci) => {
        const idsM = matchTeamIds(m); const all = [...idsM.t1, ...idsM.t2];
        all.forEach(pid => { if (!courtResult.has(pid)) courtResult.set(pid, ci); });
      });

      let kothTotals = null;
      for (let ci = 0; ci < prev.matches.length; ci++) {
        const m = prev.matches[ci];
        const idsM = matchTeamIds(m);
        if (!isMatchComplete(m, session, prev)) {
          [...idsM.t1, ...idsM.t2].forEach(pid => courtResult.set(pid, ci));
          continue;
        }
        const { s1, s2 } = matchScores(m, session, prev);
        let winners, losers;
        let t1Up = s1 > s2;
        if (s1 === s2) {
          // Seri: tetap harus ada satu tim naik & satu turun supaya tiap court tetap
          // berisi 4 pemain. Tim dengan total poin sesi lebih tinggi yang naik
          // (dulu selalu tim 1). Kalau masih sama, tim 1.
          if (!kothTotals) kothTotals = new Map(computeStandings(session).map(st => [st.id, st.pointsFor]));
          const sum = ids => ids.reduce((acc, id) => acc + (kothTotals.get(id) || 0), 0);
          t1Up = sum(idsM.t1) >= sum(idsM.t2);
        }
        if (t1Up) { winners = idsM.t1; losers = idsM.t2; }
        else { winners = idsM.t2; losers = idsM.t1; }
        const up = Math.max(0, ci - 1);
        const down = Math.min(courtCount - 1, ci + 1);
        winners.forEach(pid => courtResult.set(pid, ci === 0 ? 0 : up));
        losers.forEach(pid => courtResult.set(pid, ci >= courtCount - 1 ? courtCount - 1 : down));
      }

      // Pasangan tetap naik/turun bersama
      for (const [a, b] of activeFixedPairs(session)) {
        const target = courtResult.has(a) ? courtResult.get(a) : courtResult.get(b);
        if (target !== undefined) { courtResult.set(a, target); courtResult.set(b, target); }
      }

      // Kalau pemain lebih banyak dari slot, pemain dengan jumlah main paling sedikit
      // (dan yang baru istirahat) wajib masuk lebih dulu. Tanpa ini pemain yang
      // istirahat tidak pernah kembali karena semua court terisi hasil naik/turun.
      let kothPlaying = shuffledIds;
      if (shuffledIds.length > courtCount * 4) {
        const kCounts = playCounts(session);
        const kBlocked = expandBlockedForFixedPairs(session, lateCappedIds(session, kCounts, courtCount * 4));
        const kRanked = shuffledIds.slice().sort(selectionPriority(session, kCounts, sitOutCounts(session), kBlocked));
        kothPlaying = selectWithFixedPairs(kRanked, courtCount * 4, activeFixedPairs(session), session, kBlocked).playing;
      }
      // Build court buckets for active players
      const buckets = Array.from({ length: courtCount }, () => []);
      const unplaced = [];
      for (const pid of kothPlaying) {
        const target = courtResult.has(pid) ? courtResult.get(pid) : -1;
        if (target >= 0 && target < courtCount) buckets[target].push(pid);
        else unplaced.push(pid);
      }
      // Fill missing spots from unplaced or overflow
      for (const pid of unplaced) {
        let placed = false;
        for (const c of shuffle(Array.from({ length: courtCount }, (_, k) => k))) { if (buckets[c].length < 4) { buckets[c].push(pid); placed = true; break; } }
        if (!placed) { /* extra sitout */ }
      }
      // Rebalance overflows/deficits
      const overflow = [];
      for (let c = 0; c < courtCount; c++) {
        while (buckets[c].length > 4) overflow.push(buckets[c].pop());
      }
      for (const pid of overflow) {
        for (let c = 0; c < courtCount; c++) { if (buckets[c].length < 4) { buckets[c].push(pid); break; } }
      }
      // If any court underfilled, pull from bottom courts
      for (let c = 0; c < courtCount; c++) {
        while (buckets[c].length < 4) {
          let stolen = null;
          for (let d = courtCount - 1; d > c; d--) { if (buckets[d].length > 4) { stolen = buckets[d].pop(); break; } }
          if (!stolen) {
            for (let d = courtCount - 1; d >= 0; d--) { if (d !== c && buckets[d].length > 0 && buckets.every((b,i)=>i===d?b.length-1>=4||d===c:true)) { /* no */ } }
          }
          if (!stolen) break;
          buckets[c].push(stolen);
        }
      }

      reconcilePairsInGroups(buckets, activeFixedPairs(session), pairHistory(session));
      // Flatten: only keep courts with exactly 4; leftovers sit out
      courtsPlayers = [];
      const sit = [];
      for (let c = 0; c < courtCount; c++) {
        const grouped = groupUnitsIntoCourts(shuffle(buckets[c]), session);
        courtsPlayers.push(...grouped.courts);
        sit.push(...grouped.sitOut);
      }
      // if we got more courts than allowed, trim
      const extraSit = [];
      while (courtsPlayers.length > courtCount) extraSit.push(...courtsPlayers.pop());
      const finalPlaying = courtsPlayers.flat();
      // Bagi 4 pemain tiap court jadi 2 tim dengan partner/lawan paling jarang berulang.
      const kHist = pairHistory(session);
      courtsPlayers = courtsPlayers.map(g => splitFourForMatch(g, kHist, activeFixedPairs(session), 'americano', null));
      const sitOutIds = shuffledIds.filter(id => !finalPlaying.includes(id)).concat(extraSit, sit);
      const matches = courtsPlayers.map((g, i) => ({
        id: uid(),
        court: i + 1,
        team1: [g[0], g[1]],
        team2: [g[2], g[3]],
        score1: '',
        score2: ''
      }));
      return { matches, sitOutIds: [...new Set(sitOutIds)] };
    }

    const playingIds = courtsPlayers.flat();
    const sitOutIds = shuffledIds.filter(id => !playingIds.includes(id));
    const matches = courtsPlayers.map((g, i) => ({
      id: uid(),
      court: i + 1,
      team1: [g[0], g[1]],
      team2: [g[2], g[3]],
      score1: '',
      score2: ''
    }));
    return { matches, sitOutIds };
  }

  // ---------- Spin Wheel ----------
  function getSpinNames() { return Array.isArray(state.spin?.names) ? state.spin.names : []; }

  function addSpinName() {
    if (spinning) { toast('Tunggu roda berhenti dulu.'); return; }
    const input = $('spin-name-input');
    const name = (input.value || '').trim().slice(0, 32);
    if (!name) { toast('Isi nama dulu.'); return; }
    if (getSpinNames().length >= SPIN_MAX) { toast(`Maksimal ${SPIN_MAX} nama.`); return; }
    state.spin.names.push(name);
    input.value = '';
    saveSpin(); renderSpin();
    input.focus();
  }

  function removeSpinName(idx) {
    if (spinning) { toast('Tunggu roda berhenti dulu.'); return; }
    if (!Number.isInteger(idx) || idx < 0 || idx >= getSpinNames().length) return;
    state.spin.names.splice(idx, 1);
    saveSpin(); renderSpin();
  }

  function clearSpinNames() {
    if (spinning) { toast('Tunggu roda berhenti dulu.'); return; }
    if (!getSpinNames().length) return;
    if (!confirm('Kosongkan semua nama di roda?')) return;
    state.spin.names = [];
    saveSpin(); renderSpin();
    toast('Daftar nama dikosongkan.');
  }

  function drawWheel(rotation) {
    const canvas = $('spin-canvas');
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const c = size / 2;
    const r = size / 2 - 8;
    const names = getSpinNames();
    ctx.clearRect(0, 0, size, size);
    if (!names.length) {
      ctx.beginPath(); ctx.arc(c, c, r, 0, Math.PI * 2);
      ctx.fillStyle = '#1b2e28'; ctx.fill();
      ctx.strokeStyle = 'rgba(215,255,63,0.25)'; ctx.lineWidth = 6; ctx.stroke();
      ctx.fillStyle = '#a8b8b0'; ctx.font = '600 26px "Space Grotesk", sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('Isi nama dulu', c, c);
      return;
    }
    const arc = Math.PI * 2 / names.length;
    names.forEach((name, i) => {
      const start = -Math.PI / 2 + i * arc + rotation;
      const end = start + arc;
      ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, r, start, end); ctx.closePath();
      ctx.fillStyle = WHEEL_COLORS[i % WHEEL_COLORS.length]; ctx.fill();
      ctx.strokeStyle = 'rgba(8,20,16,0.35)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#18240a';
      const maxChars = names.length > 18 ? 9 : names.length > 10 ? 13 : 18;
      const label = name.length > maxChars ? name.slice(0, maxChars - 1) + '…' : name;
      ctx.font = `700 ${names.length > 18 ? 16 : 21}px "Space Grotesk", sans-serif`;
      ctx.fillText(label, r - 26, 0);
      ctx.restore();
    });
    ctx.beginPath(); ctx.arc(c, c, 44, 0, Math.PI * 2);
    ctx.fillStyle = '#12211d'; ctx.fill();
    ctx.strokeStyle = '#d7ff3f'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#d7ff3f'; ctx.font = '700 20px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SPIN', c, c);
  }

  function renderSpin() {
    const names = getSpinNames();
    $('spin-count').textContent = `${names.length} / ${SPIN_MAX} nama`;
    $('spin-name-list').innerHTML = names.length
      ? names.map((n, i) => `<div class="spin-name-item"><span class="spin-index">${i + 1}</span><span class="spin-name">${escapeHtml(n)}</span><button class="chip-remove" data-spin-remove="${i}" aria-label="Hapus ${escapeHtml(n)}">×</button></div>`).join('')
      : '<div class="spin-empty">Belum ada nama. Tambahkan lewat kolom di atas.</div>';
    drawWheel(wheelRotation);
    const last = state.spin?.history?.[0];
    if (last?.name) $('spin-result').innerHTML = `Terakhir keluar: <strong>${escapeHtml(last.name)}</strong>`;
    else $('spin-result').textContent = 'Tambahkan nama lalu putar roda.';
    const hist = $('spin-history');
    if (state.spin?.history?.length) {
      hist.classList.remove('hidden');
      hist.innerHTML = '<div class="spin-history-head"><span>Riwayat</span><button class="btn btn-ghost btn-sm" data-action="clear-history">Hapus riwayat</button></div>'
        + state.spin.history.map(h => `<div class="spin-history-item"><b>${escapeHtml(h.name)}</b><time>${escapeHtml(new Date(h.at).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }))}</time></div>`).join('');
    } else {
      hist.classList.add('hidden');
      hist.innerHTML = '';
    }
    $('btn-spin').disabled = spinning || !names.length;
  }

  function spinWheel() {
    const names = getSpinNames().slice();
    if (spinning) return;
    if (!names.length) { toast('Tambahkan minimal satu nama.'); return; }
    spinning = true;
    $('btn-spin').disabled = true;
    $('spin-result').textContent = 'Memutar...';
    const winner = Math.floor(Math.random() * names.length);
    const arc = Math.PI * 2 / names.length;
    const current = ((wheelRotation % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const target = ((-(winner + 0.5) * arc + (Math.random() - 0.5) * arc * 0.5) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const delta = (target - current + Math.PI * 2) % (Math.PI * 2);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const turns = reduceMotion ? 1 : 5 + Math.floor(Math.random() * 3);
    const from = wheelRotation;
    const to = from + Math.PI * 2 * turns + delta;
    const duration = reduceMotion ? 400 : 3600;
    const startAt = performance.now();
    if (spinAnim) cancelAnimationFrame(spinAnim);
    const frame = (now) => {
      const p = Math.min(1, (now - startAt) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      wheelRotation = from + (to - from) * eased;
      drawWheel(wheelRotation);
      if (p < 1) {
        spinAnim = requestAnimationFrame(frame);
        return;
      }
      wheelRotation = to % (Math.PI * 2);
      spinAnim = null;
      spinning = false;
      const picked = names[winner];
      state.spin.history.unshift({ name: picked, at: Date.now() });
      state.spin.history = state.spin.history.slice(0, 8);
      saveSpin(); renderSpin();
      $('spin-result').innerHTML = `Hasil undian: <strong>${escapeHtml(picked)}</strong>`;
      toast(`Terpilih: ${picked}`);
    };
    spinAnim = requestAnimationFrame(frame);
  }

  // ---------- Rendering ----------
  // ---------- Layar Tetap Nyala (Screen Wake Lock) ----------
  // Aktif otomatis selama sesi pertandingan dibuka (default ON, bisa dimatikan lewat tombol
  // "Layar Nyala"). Semua pemanggilan API dibungkus try/catch: browser lama, Low Power
  // Mode, atau izin ditolak tidak boleh menimbulkan error maupun mengganggu input skor.
  const wakeLockManager = (() => {
    const KEY = 'bergedel-keep-awake';
    let sentinel = null;      // objek WakeLockSentinel aktif
    let wanted = false;       // sedang berada di dalam sesi?
    let requesting = false;
    let gestureArmed = false;
    const supported = () => {
      try { return typeof navigator !== 'undefined' && 'wakeLock' in navigator && typeof navigator.wakeLock?.request === 'function'; }
      catch { return false; }
    };
    const loadPref = () => { try { const v = localStorage.getItem(KEY); return v === null ? true : v === '1'; } catch { return true; } };
    let pref = loadPref();

    function updateUI() {
      const btn = document.getElementById('btn-keep-awake');
      if (!btn) return;
      if (!supported()) {
        btn.textContent = 'Layar Nyala: -';
        btn.disabled = true;
        btn.title = 'Browser ini tidak mendukung fitur layar tetap nyala';
        btn.classList.remove('is-on');
        btn.setAttribute('aria-pressed', 'false');
        return;
      }
      btn.disabled = false;
      btn.textContent = `Layar Nyala: ${pref ? 'ON' : 'OFF'}`;
      btn.classList.toggle('is-on', pref);
      btn.setAttribute('aria-pressed', pref ? 'true' : 'false');
      btn.title = pref
        ? (sentinel ? 'Layar tidak akan mati selama sesi dibuka' : 'Aktif, menunggu izin browser (mode hemat baterai bisa menahannya)')
        : 'Layar mengikuti pengaturan perangkat';
    }

    // Beberapa browser (mis. Safari) hanya mengizinkan wake lock setelah ada sentuhan pengguna.
    function armGestureRetry() {
      if (gestureArmed) return;
      gestureArmed = true;
      const retry = () => {
        gestureArmed = false;
        ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.removeEventListener(ev, retry, true));
        acquire();
      };
      ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, retry, true));
    }

    async function acquire() {
      if (!supported() || !wanted || !pref || sentinel || requesting) return;
      if (document.visibilityState !== 'visible') return;
      requesting = true;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (!(wanted && pref)) { try { await lock.release(); } catch {} return; }
        sentinel = lock;
        lock.addEventListener('release', () => { if (sentinel === lock) sentinel = null; updateUI(); });
      } catch (e) {
        armGestureRetry();
      } finally {
        requesting = false;
        updateUI();
      }
    }

    async function release() {
      const lock = sentinel;
      sentinel = null;
      if (lock) { try { await lock.release(); } catch {} }
      updateUI();
    }

    return {
      // Dipanggil dari render(): inSession = true kalau tampilan sesi sedang terbuka.
      sync(inSession) {
        wanted = !!inSession;
        if (wanted && pref) acquire(); else release();
        updateUI();
      },
      toggle() {
        pref = !pref;
        try { localStorage.setItem(KEY, pref ? '1' : '0'); } catch {}
        if (wanted && pref) acquire(); else release();
        updateUI();
      },
      reacquire() { acquire(); },
      isActive: () => !!sentinel,
      isSupported: supported
    };
  })();
  // Wake lock otomatis dilepas browser saat tab disembunyikan; minta ulang saat kembali.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') wakeLockManager.reacquire();
  });
  window.addEventListener('pageshow', () => wakeLockManager.reacquire());

  function render() {
    const session = getSession();
    const spinOpen = !!state.ui?.spinOpen;
    wakeLockManager.sync(!!session && !spinOpen);
    renderMobileChrome(session, spinOpen);
    $('view-spin').classList.toggle('hidden', !spinOpen);
    if (spinOpen) {
      $('view-setup').classList.add('hidden');
      $('view-session').classList.add('hidden');
      $('btn-reset-session').classList.add('hidden');
      $('btn-share-link').classList.add('hidden');
      $('btn-share-edit').classList.add('hidden');
      $('btn-exit-shared').classList.add('hidden');
      const shareMatchSpin = $('btn-share-match');
      if (shareMatchSpin) shareMatchSpin.classList.add('hidden');
      const shareEditCohostSpin = $('btn-share-edit-cohost');
      if (shareEditCohostSpin) shareEditCohostSpin.classList.add('hidden');
      const leaveSpin = $('btn-leave-session');
      if (leaveSpin) leaveSpin.classList.add('hidden');
      renderSpin();
      return;
    }
    const isOwner = !!session && isSessionOwner(session);
    const canLeaveShared = !!session && !isOwner;
    $('btn-reset-session').classList.toggle('hidden', !isOwner);
    $('btn-share-edit').classList.toggle('hidden', !isOwner);
    const shareEditCohost = $('btn-share-edit-cohost');
    if (shareEditCohost) shareEditCohost.classList.toggle('hidden', !isOwner);
    $('btn-exit-shared').classList.toggle('hidden', !canLeaveShared);
    const leaveSession = $('btn-leave-session');
    if (leaveSession) leaveSession.classList.toggle('hidden', !canLeaveShared);
    const canShare = !!session;
    $('btn-share-link').classList.toggle('hidden', !canShare);
    const shareMatch = $('btn-share-match');
    if (shareMatch) shareMatch.classList.toggle('hidden', !canShare);
    if (!session) {
      $('view-setup').classList.remove('hidden');
      $('view-session').classList.add('hidden');
      renderSetupPlayers();
  syncFormatFamilyFromFormat($('session-format')?.value || 'americano');
  syncFormatOptions($('session-format')?.value || 'americano');
      renderFormatNote();
      syncScoreModeUI();
      syncRankingModeUI();
      syncFormatUI();
      renderSetupCourtNames();
      renderReclubStatus();
      renderHomeDashboard();
      return;
    }
    $('view-setup').classList.add('hidden');
    $('view-session').classList.remove('hidden');
    renderSession(session);
  }

  // ---------- v46: navigasi bawah (HP) ----------
  // Tampil hanya di layar <= 640px (diatur styles.css). Menu memicu tombol asli yang
  // disembunyikan di HP, jadi hak akses dan aturan tampilnya tetap satu sumber.
  const NAV_ICONS = {
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    create: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
    history: '<path d="M4 12a8 8 0 1 0 2.6-5.9L4 8.5"/><path d="M4 4v4.5h4.5M12 8v4.5l3 1.8"/>',
    matches: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M12 5v14M3.5 12h17"/>',
    leaderboard: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5.5H4.5V7A3.5 3.5 0 0 0 8 10.5M16 5.5h3.5V7a3.5 3.5 0 0 1-3.5 3.5M12 13v4M8.5 20h7M9.5 20c0-2 1-3 2.5-3s2.5 1 2.5 3"/>',
    players: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.8 19.5c.4-3.6 2.8-5.5 6.2-5.5s5.8 1.9 6.2 5.5M15.5 5.3a3.5 3.5 0 0 1 0 6.4M17.5 14.5c2.2.6 3.4 2.3 3.7 5"/>',
    profile: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20c.6-4 3.4-6 7.5-6s6.9 2 7.5 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  const MENU_GROUPS = [
    ['menu.share', [['btn-share-link', 'menu.shareLive'], ['btn-share-edit', 'menu.shareEdit']]],
    ['menu.session', [['btn-edit-court-names'], ['btn-stage-scoring'], ['btn-keep-awake', 'menu.keepAwake'], ['btn-archive-session'], ['btn-finish-session'], ['btn-reset-session'], ['btn-exit-shared', 'session.leave']]],
    ['menu.other', [['btn-history', 'account.manage'], ['btn-lang-toggle', 'menu.lang'], ['btn-install']]]
  ];
  const openPlayerRows = new Set();

  // Daftar pemain hanya untuk host, co-host, dan pemegang Link Edit. Pilihan tab yang
  // tersimpan tidak diubah, karena status login co-host baru diketahui beberapa saat setelah dibuka.
  function visibleTab(session) {
    return state.ui.tab === 'players' && !canEditSession(session) ? 'matches' : state.ui.tab;
  }

  function renderMobileChrome(session, spinOpen) {
    const body = document.body;
    const homeTab = state.ui.homeTab === 'create' ? 'create' : 'home';
    body.dataset.view = spinOpen ? 'spin' : (session ? 'session' : 'home');
    body.dataset.home = homeTab;
    body.dataset.step = state.ui.setupStep === 'players' ? 'players' : 'settings';
    document.querySelectorAll('[data-setup-step]').forEach(b => {
      const on = b.dataset.setupStep === body.dataset.step;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (session) {
      $('topbar-session-name').textContent = session.name;
      $('topbar-session-meta').textContent = `${FORMATS[session.format].label} \u2022 ${session.courts} ${t('session.stat.courts').toLowerCase()} \u2022 ${t('mobile.activePlayers', { n: activePlayers(session).length })}`;
    }
    const items = session
      ? [['matches', t('session.tab.matches')], ['leaderboard', 'Leaderboard'], ...(canEditSession(session) ? [['players', t('session.tab.players')]] : []), ['profile', t('nav.profile')], ['menu', t('nav.menu')]]
      : [['home', t('nav.home')], ['create', t('nav.create')], ['history', t('nav.history')], ['profile', t('nav.profile')]];
    const current = spinOpen ? 'profile' : (session ? visibleTab(session) : homeTab);
    const nav = $('bottom-nav');
    nav.setAttribute('aria-label', t('nav.aria'));
    nav.innerHTML = items.map(([key, label]) => `<button type="button" class="nav-item${key === current ? ' active' : ''}" data-nav="${key}"${key === current ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICONS[key]}</svg><span>${escapeHtml(label)}</span></button>`).join('');
  }

  function onNavClick(key) {
    if (key === 'menu') { openMenuSheet(); return; }
    if (key === 'profile') { $('btn-account').click(); return; }
    if (key === 'history') { openHomeHistory(); return; }
    state.ui.spinOpen = false;
    if (key === 'home' || key === 'create') state.ui.homeTab = key;
    else state.ui.tab = key;
    saveLocal(); render();
    window.scrollTo(0, 0);
  }

  function setSetupStep(step) {
    state.ui.setupStep = step;
    saveLocal(); render();
    window.scrollTo(0, 0);
  }

  function renderMenuSheet() {
    const session = getSession();
    $('menu-title').textContent = session?.name || t('nav.menu');
    $('menu-desc').textContent = session ? `${FORMATS[session.format].label} \u2022 ${$('session-submeta').textContent}` : '';
    $('menu-version').textContent = `Bergedel Score ${APP_VERSION}`;
    $('menu-items').innerHTML = MENU_GROUPS.map(([title, items]) => {
      const rows = items.filter(([id]) => $(id) && !$(id).classList.contains('hidden')).map(([id, key]) => {
        const btn = $(id);
        const toggle = id === 'btn-keep-awake'
          ? `<span class="menu-state${btn.classList.contains('is-on') ? ' on' : ''}">${escapeHtml(btn.textContent.split(':').pop().trim())}</span>` : '';
        const tone = id === 'btn-finish-session' ? ' primary' : (id === 'btn-reset-session' || id === 'btn-exit-shared' ? ' danger' : '');
        return `<button type="button" class="menu-item${tone}" data-menu-for="${id}"${btn.disabled ? ' disabled' : ''}><span>${escapeHtml(key ? t(key) : btn.textContent.trim())}</span>${toggle}</button>`;
      }).join('');
      return rows ? `<p class="menu-group">${escapeHtml(t(title))}</p><div class="menu-list">${rows}</div>` : '';
    }).join('');
  }
  function openMenuSheet() { renderMenuSheet(); $('menu-modal').classList.remove('hidden'); $('btn-menu-close').focus({ preventScroll: true }); }
  function closeMenuSheet() { $('menu-modal').classList.add('hidden'); }

  function bindMobileChrome() {
    $('bottom-nav').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-nav]');
      if (btn) onNavClick(btn.dataset.nav);
    });
    $('btn-menu-close').addEventListener('click', closeMenuSheet);
    $('menu-modal').addEventListener('click', (e) => {
      if (e.target.id === 'menu-modal') { closeMenuSheet(); return; }
      const item = e.target.closest('[data-menu-for]');
      if (!item) return;
      const target = $(item.dataset.menuFor);
      if (item.dataset.menuFor === 'btn-keep-awake') { target.click(); renderMenuSheet(); return; }
      closeMenuSheet();
      target.click();
    });
    document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; closeEditQr(); if (playerMatchesOpen?.pairs) { setPairDetail(null); return; } closeMenuSheet(); closePlayerMatches(); });
    document.querySelectorAll('[data-setup-step]').forEach(b => b.addEventListener('click', () => setSetupStep(b.dataset.setupStep)));
    $('btn-setup-next').addEventListener('click', () => setSetupStep('players'));
    $('btn-home-create').addEventListener('click', () => onNavClick('create'));
    $('btn-setup-more').addEventListener('click', () => {
      const open = $('view-setup').classList.toggle('show-more');
      $('btn-setup-more').setAttribute('aria-expanded', open ? 'true' : 'false');
      $('btn-setup-more').textContent = t(open ? 'mobile.less' : 'mobile.more');
    });
    $('btn-score-info').addEventListener('click', () => {
      const open = $('tab-leaderboard').classList.toggle('show-info');
      $('btn-score-info').setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.fold').forEach(box => box.querySelector('.panel-head').addEventListener('click', () => {
      const open = box.classList.toggle('open');
      box.querySelector('.fold-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
    }));
    // Di HP tombol kelola pemain baru muncul setelah nama pemain ditekan.
    $('session-player-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-player-open]');
      if (!btn) return;
      const id = btn.dataset.playerOpen;
      const open = !openPlayerRows.has(id);
      if (open) openPlayerRows.add(id); else openPlayerRows.delete(id);
      btn.closest('.player-row').classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Sembunyikan menu bawah saat keyboard HP memperkecil layar, supaya tidak menutupi isian.
    let fullHeight = window.innerHeight, lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
      if (window.innerWidth !== lastWidth) { lastWidth = window.innerWidth; fullHeight = window.innerHeight; }
      fullHeight = Math.max(fullHeight, window.innerHeight);
      const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');
      document.body.classList.toggle('keyboard-open', typing && window.innerHeight < fullHeight - 150);
    });
  }

  function renderSession(session) {
    $('session-title').textContent = session.name;
    const modeLabel = (session.scoringMode || 'points') === 'tennis'
      ? t('session.mode.tennis', { label: tennisFormatLabel(session) })
      : t('session.mode.points', { n: session.pointsPerMatch });
    const rankLabel = rankingModeFor(session) === 'wins' ? t('setup.ranking.wins') : t('setup.ranking.points');
    $('session-meta').textContent = FORMATS[session.format].label;
    const pairInfo = getFixedPairs(session).length ? ` • ${t('session.submeta.pairs', { n: getFixedPairs(session).length })}` : '';
    const winnerInfo = isAmericanoFamily(session.format) ? ` • ${t('session.submeta.winnerGap', { n: winnerGapFor(session) })}` : '';
    const isOwner = isSessionOwner(session);
    const role = isOwner
      ? t('session.submeta.host')
      : (isLinkEditor(session) ? t('session.submeta.editor') : (isCoHost(session) ? t('session.submeta.cohost') : t('session.submeta.view')));
    const compInfo = compensationEnabledFor(session) ? '' : ` • ${t('setup.compensation.off')}`;
    const lateInfo = lateRuleOn(session) ? ` • ${t('setup.lateRule')}: ${t(lateRuleFor(session) === 'noCatchUp' ? 'setup.lateRule.share' : 'setup.lateRule.on')}` : '';
    $('session-submeta').textContent = `${modeLabel} • ${rankLabel} • ${session.courts} ${t('session.stat.courts').toLowerCase()} • ${t('session.submeta.players', { n: session.players.length })}${pairInfo}${winnerInfo}${compInfo}${lateInfo}${role ? ` • ${role}` : ''}`;
    ['btn-archive-session', 'btn-finish-session', 'btn-edit-court-names'].forEach(id => $(id).classList.toggle('hidden', !isOwner));
    $('stat-round').textContent = String(session.rounds.length);
    $('stat-courts').textContent = String(session.courts);
    $('stat-active').textContent = String(activePlayers(session).length);

    // Tabs
    const tab = visibleTab(session);
    document.querySelectorAll('.tab').forEach(el => {
      el.classList.toggle('active', el.dataset.tab === tab);
      if (el.dataset.tab === 'players') el.classList.toggle('hidden', !canEditSession(session));
    });
    $('tab-matches').classList.toggle('hidden', tab !== 'matches');
    $('tab-leaderboard').classList.toggle('hidden', tab !== 'leaderboard');
    $('tab-players').classList.toggle('hidden', tab !== 'players');

    renderMatches(session);
    renderLeaderboard(session);
    renderPlayers(session);
  }

  function getViewingRound(session) {
    if (!session.rounds.length) return null;
    const idx = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
    state.ui.viewingRound = idx;
    return session.rounds[idx];
  }

  function playerOptionsHtml(session, selectedId) {
    const placeholder = selectedId === '' ? `<option value="" selected disabled>${t('players.selectPlaceholder')}</option>` : '';
    return placeholder + session.players.map(p => {
      const g = normalizeGender(p.gender);
      const rest = !p.active ? ` (${t('players.resting')})` : '';
      return `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)}${g ? ` (${g})` : ''}${rest}</option>`;
    }).join('');
  }

  function renderMatchCard(session, round, roundIdx, m) {
    const ids = matchTeamIds(m);
    const t1Ids = ids.t1.slice();
    const t2Ids = ids.t2.slice();
    const teamMode = usesTeams(session);
    const seedLabels = (m.stage === 'knockout' && session.bracket?.seedLabels) || null;
    const nameHtml = (id) => {
      if (teamMode) {
        const seed = seedLabels && seedLabels[id];
        return `${escapeHtml(entityName(session, id))}${seed ? ` <span class="seed-tag">${escapeHtml(seed)}</span>` : ''}`;
      }
      const p = playerById(session, id);
      const g = normalizeGender(p?.gender);
      return `${escapeHtml(playerName(session, id))}${g ? ` <span class="gender-badge">${g}</span>` : ''}`;
    };
    const sc = roundScoring(session, round);
    const scoringMode = sc.scoringMode || 'points';
    const complete = isMatchComplete(m, session, round);
    const canEdit = canEditSession(session);
    const canSwap = isSessionOwner(session) && !teamMode;
    let t1win = false, t2win = false;
    let input1Html = '', input2Html = '';
    let hintHtml = '';

    if (scoringMode === 'tennis') {
      const ten = ensureTennisMatch(m);
      const fakeSession = { ...session, ...sc };
      const winner = tennisMatchWinner(m, fakeSession);
      if (winner) { t1win = winner === 1; t2win = winner === 2; }
      else if ((ten.games1 + ten.games2) > 0) { t1win = ten.games1 > ten.games2; t2win = ten.games2 > ten.games1; }
      const totalGames = tennisTotalGames(fakeSession);
      if (canEdit) {
        input1Html = `<input class="score-input tennis-game-input" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Skor game team 1" data-round="${roundIdx}" data-match="${m.id}" data-team="1" data-scoretype="tennis" value="${ten.games1}" placeholder="0">`;
        input2Html = `<input class="score-input tennis-game-input" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Skor game team 2" data-round="${roundIdx}" data-match="${m.id}" data-team="2" data-scoretype="tennis" value="${ten.games2}" placeholder="0">`;
        const hintKey = (fakeSession.tennisFormat?.type === 'bestof') ? 'score.hint.tennis.bestof' : 'score.hint.tennis.race';
        hintHtml = `<div class="score-hint">${escapeHtml(tennisFormatLabel(fakeSession))} • ${escapeHtml(t(hintKey, { n: totalGames }))}</div>`;
      } else {
        input1Html = `<span class="readonly-score">${ten.games1}</span>`;
        input2Html = `<span class="readonly-score">${ten.games2}</span>`;
      }
    } else {
      const s1 = m.score1 === '' ? '' : Number(m.score1);
      const s2 = m.score2 === '' ? '' : Number(m.score2);
      t1win = complete && Number(s1) > Number(s2);
      t2win = complete && Number(s2) > Number(s1);
      const pointTarget = Number(sc.pointsPerMatch) || 21;
      if (canEdit) {
        input1Html = `<input class="score-input" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Skor team 1" data-round="${roundIdx}" data-match="${m.id}" data-team="1" value="${m.score1 === '' ? '' : escapeHtml(m.score1)}" placeholder="0">`;
        input2Html = `<input class="score-input" type="text" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Skor team 2" data-round="${roundIdx}" data-match="${m.id}" data-team="2" value="${m.score2 === '' ? '' : escapeHtml(m.score2)}" placeholder="0">`;
        hintHtml = `<div class="score-hint">Target ${pointTarget} poin total. Isi satu sisi, sisi lawan otomatis jadi sisa target.</div>`;
      } else {
        input1Html = `<span class="readonly-score">${m.score1 === '' ? '-' : escapeHtml(m.score1)}</span>`;
        input2Html = `<span class="readonly-score">${m.score2 === '' ? '-' : escapeHtml(m.score2)}</span>`;
      }
    }

    const swapKey = `${roundIdx}:${m.id}`;
    const swapOpen = state.ui.swapOpen === swapKey;
    const matchPlayerIds = [...t1Ids, ...t2Ids];
    const matchOptions = matchPlayerIds.map(id => {
      const p = playerById(session, id);
      return `<option value="${id}" ${id === state.ui.swapPlayer ? 'selected' : ''}>${escapeHtml(playerName(session, id))}</option>`;
    }).join('');
    const swapHtml = canSwap && swapOpen ? `
      <div class="swap-wrap"><div class="swap-panel"><div class="swap-grid">
        <label class="field"><span>Pemain yang diganti</span><select data-swap-a="${swapKey}">${matchOptions}</select></label>
        <label class="field"><span>Ganti dengan</span><select data-swap-b="${swapKey}">${playerOptionsHtml(session, '')}</select></label>
      </div><div class="swap-actions"><button class="btn btn-primary btn-sm" data-swap-apply="${swapKey}">Terapkan Ganti</button><button class="btn btn-ghost btn-sm" data-swap-cancel="${swapKey}">Batal</button></div></div></div>` : '';
    const playerNameSpan = (id) => canSwap
      ? `<span class="player-name-swap" data-swap-toggle="${swapKey}" data-swap-player="${id}" title="Klik untuk ganti pemain">${nameHtml(id)}</span>`
      : `<span>${nameHtml(id)}</span>`;
    const teamNames = (arr) => arr.map(id => playerNameSpan(id)).join('');

    const card = document.createElement('div');
    card.className = `match-card${canEdit ? '' : ' readonly'}${m.koPath ? ` ko-${m.koPath}` : ''}`;
    const headLabel = m.koLabel
      ? `${m.koLabel} \u2022 ${courtName(session, m.court)}`
      : (m.bracket ? `${koStageDisplay(session, m.bracket)} \u2022 ${courtName(session, m.court)}` : courtName(session, m.court));
    const groupLabel = m.groupName ? ` • ${escapeHtml(m.groupName)}${m.poolMatchNo ? ` • Match ${m.poolMatchNo}` : ''}` : '';
    card.innerHTML = `
      <div class="match-head">
        <div class="court-name">${escapeHtml(headLabel)}${groupLabel}</div>
        <div class="match-status ${complete ? 'done' : 'pending'}">${complete ? 'Selesai' : 'Belum skor'}</div>
      </div>
      <div class="match-body">
        <div class="team ${t1win ? 'winner' : ''}"><div class="team-score">${input1Html}</div><div class="team-names">${teamNames(t1Ids)}</div></div>
        <div class="vs">VS</div>
        <div class="team ${t2win ? 'winner' : ''}"><div class="team-names">${teamNames(t2Ids)}</div><div class="team-score">${input2Html}</div></div>
      </div>
      ${hintHtml}
      ${m.bracketMatchId ? `<div class="ko-tie-note${isKnockoutTie(m, session, round) ? '' : ' hidden'}">${escapeHtml(t('score.koTie'))}</div>` : ''}
      ${swapHtml}
    `;
    return card;
  }
  // v39: ringkasan bagan knockout (Upper, Lower, Grand Final) lengkap dengan court & wave.
  function renderBracketOverview(session) {
    const box = $('bracket-overview');
    if (!box) return;
    const b = session.bracket;
    if (!b || b.v !== 2 || !usesTeams(session)) { box.classList.add('hidden'); box.innerHTML = ''; return; }
    recomputeBracketV2(session);
    const where = new Map();
    (session.rounds || []).forEach(r => (r.matches || []).forEach(m => {
      if (m.bracketMatchId) where.set(m.bracketMatchId, { round: r, match: m });
    }));
    const nameOf = (id) => {
      if (!id) return '';
      const seed = b.seedLabels?.[id];
      return `${escapeHtml(entityName(session, id))}${seed ? ` <span class="seed-tag">${escapeHtml(seed)}</span>` : ''}`;
    };
    const slot = (bm, side) => {
      if (!bm[side + 'Set']) return '<span class="muted">menunggu</span>';
      return bm[side] ? nameOf(bm[side]) : '<span class="muted">bye</span>';
    };
    const entries = bracketV2Entries(b);
    const sections = [
      ['upper', b.type === 'double' ? 'Upper Bracket' : 'Bracket'],
      ['lower', 'Lower Bracket'],
      ['third', 'Perebutan Juara 3'],
      ['grand', 'Grand Final']
    ];
    let html = `<div class="bracket-overview-head"><p class="eyebrow">Bagan Knockout</p><h4>${b.type === 'double' ? 'Double Elimination' : 'Single Elimination'} • ${b.teamCount || b.seeds?.length || ''} tim</h4></div>`;
    for (const [path, title] of sections) {
      // Match kosong (dua slot bye) tidak ditampilkan.
      const list = entries.filter(e => e.path === path && !(e.bm.done && e.bm.bye && !e.bm.a && !e.bm.b));
      if (!list.length) continue;
      html += `<div class="bracket-col ko-${path}"><div class="ko-section-head ko-${path}"><span>${escapeHtml(title)}</span></div>`;
      for (const e of list) {
        const bm = e.bm;
        const w = where.get(bm.id);
        let status = '';
        let score = '';
        if (w) {
          const { s1, s2 } = matchScores(w.match, session, w.round);
          const complete = isMatchComplete(w.match, session, w.round);
          score = complete ? `${s1}-${s2}` : '';
          status = `Ronde ${w.round.number} • ${escapeHtml(courtName(session, w.match.court))}`;
        } else if (bm.done && bm.bye) {
          status = 'bye';
        } else {
          status = 'belum dijadwalkan';
        }
        const winA = bm.done && bm.winner && bm.winner === bm.a;
        const winB = bm.done && bm.winner && bm.winner === bm.b;
        html += `<div class="bracket-match${bm.done ? ' done' : ''}">
          <div class="bracket-match-head"><strong>${escapeHtml(e.label)}</strong><span class="muted small">${status}${score ? ` • ${escapeHtml(score)}` : ''}</span></div>
          <div class="bracket-team${winA ? ' win' : ''}">${slot(bm, 'a')}</div>
          <div class="bracket-team${winB ? ' win' : ''}">${slot(bm, 'b')}</div>
        </div>`;
      }
      html += '</div>';
    }
    const pod = b.podium;
    if (pod && pod.first) {
      const row = (medal, label, id) => `<div class="podium-row"><span>${medal} ${label}</span><strong>${escapeHtml(entityName(session, id))}</strong></div>`;
      html += `<div class="bracket-champion"><div class="podium-title">🏆 Podium</div>${row('🥇', 'Juara 1', pod.first)}${pod.second ? row('🥈', 'Juara 2', pod.second) : ''}${pod.third ? row('🥉', 'Juara 3', pod.third) : (pod.third === undefined ? '<div class="podium-row muted small">🥉 Juara 3: menunggu Perebutan Juara 3</div>' : '')}</div>`;
    }
    box.innerHTML = html;
    box.classList.remove('hidden');
  }

  function renderRoundBlock(session, round, roundIdx) {
    const block = document.createElement('div');
    block.className = 'round-block';
    const head = document.createElement('div');
    head.className = 'round-block-head';
    head.innerHTML = `<div><p class="eyebrow">Ronde ${round.number}</p><h4>${roundComplete(round, session) ? 'Selesai' : 'Berjalan'}</h4></div>${isSessionOwner(session) ? `<button class="btn btn-danger btn-sm" data-delete-round="${roundIdx}">Hapus Ronde</button>` : ''}`;
    block.appendChild(head);
    const grid = document.createElement('div');
    grid.className = 'matches-grid';
    round.matches.forEach(m => grid.appendChild(renderMatchCard(session, round, roundIdx, m)));
    block.appendChild(grid);
    if (round.sitOutIds && round.sitOutIds.length) {
      const names = round.sitOutIds.map(id => usesTeams(session) ? entityName(session,id) : (playerById(session,id)?.name)).filter(Boolean);
      const sit = document.createElement('div');
      sit.className = 'sitout-box';
      sit.innerHTML = `<strong>Istirahat ronde ini:</strong> ${names.map(escapeHtml).join(', ')}`;
      block.appendChild(sit);
    }
    return block;
  }

  // Tombol lompat ke ronde mana pun, dipakai semua format.
  function renderRoundTabs(session) {
    const tabs = $('round-tabs');
    const idx = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
    state.ui.viewingRound = idx;
    tabs.classList.remove('hidden');
    tabs.innerHTML = session.rounds.map((r, i) => {
      const done = roundComplete(r, session);
      return `<button class="round-tab ${i === idx ? 'active' : ''} ${done ? 'done' : ''}" data-round-idx="${i}">Ronde ${r.number}${done ? ' ✓' : ''}</button>`;
    }).join('');
    // Geser deretan tombol (bukan halaman) supaya ronde yang dibuka selalu terlihat.
    const active = tabs.children[idx];
    if (active && tabs.clientWidth) {
      const a = active.getBoundingClientRect(), box = tabs.getBoundingClientRect();
      if (a.left < box.left || a.right > box.right) tabs.scrollLeft += a.left - box.left - (box.width - a.width) / 2;
    }
  }

  // Ronde yang sedang dimainkan. Di Mexicano/King ronde dibuat satu per satu, jadi host
  // bisa saja sedang membuka ronde lama saat mengubah pemain; ronde terakhir yang
  // berjalan tetap harus jadi acuan, bukan ronde yang sedang dilihat.


  function renderMatches(session) {
    const container = $('matches-container');
    const allContainer = $('all-rounds-container');
    const sitout = $('sitout-container');
    const isAmericanoAll = isAmericanoFamily(session.format);
    renderBracketOverview(session);

    $('btn-prev-round').classList.toggle('hidden', isAmericanoAll);
    $('btn-next-round').classList.toggle('hidden', isAmericanoAll);
    $('btn-last-round').classList.add('hidden');
    $('btn-stage-scoring').classList.toggle('hidden', !(usesTeams(session) && isBracketFamily(session.format) && isSessionOwner(session)));
    $('btn-add-round').classList.toggle('hidden', !isAmericanoAll || !canEditSession(session));
    $('btn-add-round').textContent = 'Tambah Ronde';
    $('round-eyebrow').textContent = isAmericanoAll
      ? t('session.round.total', { n: session.rounds.length })
      : `${t('session.round')} ${getViewingRound(session)?.number || '-'}`;
    $('tab-matches').classList.toggle('has-stage', isBracketFamily(session.format));
    $('matches-title').textContent = isAmericanoAll ? 'Semua Ronde' : 'Input Skor';

    if (!session.rounds.length) {
      container.innerHTML = '<div class="muted">Belum ada ronde.</div>';
      container.classList.remove('hidden');
      allContainer.classList.add('hidden');
      allContainer.innerHTML = '';
      sitout.classList.add('hidden');
      $('round-tabs').classList.add('hidden');
      $('round-tabs').innerHTML = '';
      return;
    }

    if (isAmericanoAll) {
      container.classList.add('hidden');
      container.innerHTML = '';
      sitout.classList.add('hidden');
      sitout.innerHTML = '';
      renderRoundTabs(session);
      const idx = state.ui.viewingRound;
      allContainer.classList.remove('hidden');
      allContainer.innerHTML = '';
      allContainer.appendChild(renderRoundBlock(session, session.rounds[idx], idx));
      return;
    }

    renderRoundTabs(session);
    allContainer.classList.add('hidden');
    allContainer.innerHTML = '';
    container.classList.remove('hidden');
    const round = getViewingRound(session);
    if (!round) return;
    const roundStageName = isBracketFamily(session.format) && round.stage ? koStageKey(session, round.stage) : null;
    $('round-eyebrow').textContent = `${t('session.round')} ${round.number}${roundStageName ? ' \u2022 ' + koStageName(roundStageName) : ''}${roundScoringLabel(session, round)}`;
    $('btn-prev-round').disabled = state.ui.viewingRound <= 0;
    const isLast = state.ui.viewingRound === session.rounds.length - 1;
    const groupRoundsDone = session.rounds.filter(r => !r.stage || r.stage === 'group').length;
    const groupFinished = session.format === 'group-stage-ko' && session.stage !== 'knockout' && Number(session.groupRounds) > 0 && groupRoundsDone >= Number(session.groupRounds);
    $('btn-next-round').textContent = (isLast && groupFinished) ? 'Mulai Knockout' : 'Ronde Berikutnya';
    $('btn-last-round').classList.toggle('hidden', isLast);
    container.innerHTML = '';
    const koPaths = round.matches.some(m => m.koPath);
    if (koPaths) {
      // v39: kartu knockout dipisah per jalur supaya jadwal tiap wave mudah dibaca.
      const sections = [
        ['upper', session.bracket?.type === 'double' ? 'Upper Bracket' : 'Bracket'],
        ['lower', 'Lower Bracket'],
        ['third', 'Perebutan Juara 3'],
        ['grand', 'Grand Final']
      ];
      for (const [path, title] of sections) {
        const list = round.matches.filter(m => m.koPath === path);
        if (!list.length) continue;
        const head = document.createElement('div');
        head.className = `ko-section-head ko-${path}`;
        head.innerHTML = `<span>${escapeHtml(title)}</span><span class="muted small">${list.length} match</span>`;
        container.appendChild(head);
        list.forEach(m => container.appendChild(renderMatchCard(session, round, state.ui.viewingRound, m)));
      }
      round.matches.filter(m => !m.koPath).forEach(m => container.appendChild(renderMatchCard(session, round, state.ui.viewingRound, m)));
    } else {
      round.matches.forEach(m => container.appendChild(renderMatchCard(session, round, state.ui.viewingRound, m)));
    }
    if (round.sitOutIds && round.sitOutIds.length) {
      const names = round.sitOutIds.map(id => usesTeams(session) ? entityName(session,id) : (playerById(session,id)?.name)).filter(Boolean);
      sitout.innerHTML = `<strong>Istirahat ronde ini:</strong> ${names.map(escapeHtml).join(', ')}`;
      sitout.classList.remove('hidden');
    } else {
      sitout.classList.add('hidden');
      sitout.innerHTML = '';
    }
  }

  // ---------- v47: semua match milik satu pemain/tim, dibuka dari leaderboard ----------
  let playerMatchesOpen = null; // { source: 'live' | 'history', id }

  function playerLinkHtml(id, name) {
    if (!id) return escapeHtml(name);
    return `<button type="button" class="player-link" data-player-matches="${escapeHtml(id)}" aria-label="${escapeHtml(t('pm.open', { name }))}">${escapeHtml(name)}</button>`;
  }

  function playerMatchRows(session, id) {
    const teams = usesTeams(session);
    const rows = [];
    (session.rounds || []).forEach((round) => {
      const matches = (round.matches || []).filter(m => { const x = matchTeamIds(m); return x.t1.includes(id) || x.t2.includes(id); });
      matches.forEach((m) => {
        const x = matchTeamIds(m);
        const first = x.t1.includes(id);
        const { s1, s2 } = matchScores(m, session, round);
        const mine = first ? s1 : s2, theirs = first ? s2 : s1;
        const done = isMatchComplete(m, session, round);
        rows.push({
          round: round.number, court: courtName(session, m.court), label: m.koLabel || '',
          mates: first ? x.t1 : x.t2, rivals: first ? x.t2 : x.t1, mine, theirs, done,
          result: !done ? 'pending' : (mine > theirs ? 'win' : (mine < theirs ? 'lose' : 'draw'))
        });
      });
      // Tim yang sudah gugur di bracket tidak dicatat sebagai istirahat.
      if (!matches.length && (!teams || (round.sitOutIds || []).includes(id))) rows.push({ round: round.number, result: 'rest' });
    });
    return rows;
  }

  // Rekap per partner / per lawan dari match yang sudah selesai.
  function pairingStats(rows, id, side) {
    const map = new Map();
    rows.filter(r => r.done).forEach(r => r[side].forEach(pid => {
      if (pid === id) return;
      const x = map.get(pid) || { id: pid, g: 0, w: 0, l: 0, d: 0, diff: 0 };
      x.g++; x.diff += r.mine - r.theirs;
      if (r.result === 'win') x.w++; else if (r.result === 'lose') x.l++; else x.d++;
      map.set(pid, x);
    }));
    return [...map.values()].map(x => ({ ...x, wr: x.w / x.g }));
  }
  function byMostPlayed(session) {
    return (a, b) => b.g - a.g || b.wr - a.wr || entityName(session, a.id).localeCompare(entityName(session, b.id));
  }
  // Lawan terberat: ketemu lebih dari 1x dan pernah kalah darinya. Win rate terendah
  // dulu, lalu yang paling sering mengalahkan, lalu selisih poin terburuk.
  function toughestOpponent(opponents) {
    return opponents.filter(x => x.g > 1 && x.l > 0).sort((a, b) => a.wr - b.wr || b.l - a.l || a.diff - b.diff)[0] || null;
  }
  const pct = (x) => `${Math.round(x * 100)}%`;

  function playerStatsSource() {
    if (!playerMatchesOpen) return null;
    const { source, id } = playerMatchesOpen;
    const record = source === 'history' ? myHistory.find(h => h.id === currentHistoryId) : null;
    const session = source === 'history' ? record?.session : getSession();
    const entity = session && (usesTeams(session) ? teamById(session, id) : playerById(session, id));
    return entity ? { source, id, record, session } : null;
  }

  function renderPlayerMatches() {
    if (!playerMatchesOpen) return;
    const data = playerStatsSource();
    if (!data) { closePlayerMatches(); return; }
    const { source, id, record, session } = data;
    const standings = Array.isArray(record?.standings) ? record.standings : computeStandings(session);
    const at = standings.findIndex(x => x.id === id);
    const st = standings[at] || {};
    const rows = playerMatchRows(session, id);
    const done = rows.filter(r => r.done);
    const n = { win: 0, lose: 0, draw: 0 };
    let scored = 0, conceded = 0;
    done.forEach(r => { n[r.result]++; scored += r.mine; conceded += r.theirs; });
    const e = (x) => escapeHtml(String(x));
    const signed = (x) => (x > 0 ? `+${x}` : String(x));
    const avg = (x) => (done.length ? x / done.length : 0).toLocaleString(currentLang === 'en' ? 'en-US' : 'id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

    let rank = at < 0 ? '' : (st.rank ?? at + 1), rankLabel = t('pm.rank');
    if (source === 'live' && isPoolSession(session)) {
      const pool = poolStandings(session).find(p => p.rows.some(x => x.id === id));
      if (pool) { rank = pool.rows.find(x => x.id === id).poolRank; rankLabel = t('pm.rankPool', { pool: pool.letter }); }
    }
    $('pm-title').textContent = entityName(session, id);
    $('pm-meta').textContent = session.name || '';
    $('pm-hero').innerHTML = `<div><span>${e(t('pm.winRate'))}</span><strong>${done.length ? pct(n.win / done.length) : '-'}</strong></div>
      <div><span>${e(rankLabel)}</span><strong>${done.length && rank ? `#${e(rank)}` : '-'}</strong></div>`;
    $('pm-summary').innerHTML = [[done.length, 'played', ''], [n.win, 'win', 'win'], [n.lose, 'lose', 'lose'], [n.draw, 'draw', 'draw']]
      .map(([v, key, cls]) => `<div class="${cls}"><strong>${v}</strong><span>${e(t(`pm.${key}`))}</span></div>`).join('')
      + (done.length ? `<p class="pm-form" role="img" aria-label="${e(t('pm.form', { list: done.map(r => t(`pm.${r.result}`)).join(', ') }))}">${done.map(r => `<i class="${r.result}"></i>`).join('')}</p>` : '');
    const comp = Number(st.comp) || 0;
    $('pm-points').innerHTML = [[t('pm.totalPoints'), st.points ?? 0, ''], [t('pm.diff'), signed(Number(st.diff) || 0), ''], [t('pm.comp'), signed(comp), comp ? 'comp' : '']]
      .map(([label, v, cls]) => `<div><dt>${e(label)}</dt><dd class="${cls}">${e(v)}</dd></div>`).join('');
    $('pm-score').innerHTML = [[t('pm.scored'), scored, 'win'], [t('pm.conceded'), conceded, 'lose']]
      .map(([label, v, cls]) => `<div class="${cls}"><span>${e(label)}</span><strong>${v}</strong> <em>(${avg(v)})</em></div>`).join('');

    const partners = pairingStats(rows, id, 'mates').sort(byMostPlayed(session));
    const rivals = pairingStats(rows, id, 'rivals').sort(byMostPlayed(session));
    const tough = toughestOpponent(rivals);
    $('pm-toughest').classList.toggle('hidden', !tough);
    $('pm-toughest').innerHTML = tough ? `<div class="pm-tough"><div><span>${e(t('pm.toughest'))}</span><strong>${e(entityName(session, tough.id))}</strong><small>${e(t('pm.faced', { n: tough.g, w: tough.w, l: tough.l }) + (tough.d ? t('pm.facedDraw', { d: tough.d }) : ''))}</small></div>
      <div><strong>${pct(tough.wr)}</strong><small>${e(t('pm.wrVs'))}</small></div></div><p class="muted small">${e(t('pm.toughestNote'))}</p>` : '';
    // Format tim: partner selalu tetap, jadi cukup daftar lawan.
    const cards = [...(usesTeams(session) ? [] : [['paired', partners]]), ['opposed', rivals]];
    $('pm-pairs').className = `pm-pairs${cards.length === 1 ? ' single' : ''}`;
    $('pm-pairs').innerHTML = cards.map(([kind, list]) => {
      const top = list[0], ties = top ? list.filter(x => x.g === top.g).length : 0;
      const body = !top ? `<p class="muted">${e(t('pm.none'))}</p>`
        : (top.g === 1 && ties > 1 ? `<p>${e(t('pm.allOnce', { n: ties }))}</p>`
          : `<p><b>${e(entityName(session, top.id))}</b>${ties > 1 ? ` <span class="muted">${e(t('pm.more', { n: ties - 1 }))}</span>` : ''}</p><p class="muted small">${e(t('pm.times', { n: top.g }))}${ties > 1 ? '' : ` \u2022 ${e(t('pm.winRate'))} ${pct(top.wr)}`}</p>`);
      return `<div><h4>${e(t(`pm.${kind}`))}</h4>${body}${top ? `<button type="button" class="btn btn-ghost btn-sm" data-pm-pairs="${kind}">${e(t('pm.details'))} (${list.length})</button>` : ''}</div>`;
    }).join('');
    renderPairDetail(session, id, { paired: partners, opposed: rivals });

    const names = (ids) => ids.map(pid => pid === id && !usesTeams(session) ? `<b>${escapeHtml(entityName(session, pid))}</b>` : escapeHtml(entityName(session, pid))).join('<br>');
    $('pm-list-title').textContent = t('pm.historyTitle', { n: rows.filter(r => r.result !== 'rest').length });
    $('pm-list').innerHTML = rows.length ? rows.map(r => r.result === 'rest'
      ? `<div class="pm-row rest"><span>${escapeHtml(t('session.round'))} ${r.round}</span><span>${escapeHtml(t('pm.rest'))}</span></div>`
      : `<div class="pm-row ${r.result}">
          <div class="pm-head"><span>${escapeHtml(t('session.round'))} ${r.round} \u2022 ${r.label ? `${escapeHtml(r.label)} \u2022 ` : ''}${escapeHtml(r.court)}</span><span class="pm-result">${escapeHtml(t(`pm.${r.result}`))}</span></div>
          <div class="pm-body"><span>${names(r.mates)}</span><strong>${r.done ? `${r.mine} - ${r.theirs}` : 'vs'}</strong><span>${names(r.rivals)}</span></div>
        </div>`).join('') : `<p class="muted">${escapeHtml(t('pm.empty'))}</p>`;
  }

  function renderPairDetail(session, id, lists) {
    const kind = playerMatchesOpen?.pairs;
    $('pm-pairs-modal').classList.toggle('hidden', !kind);
    if (!kind) return;
    $('pm-pairs-title').textContent = t(`pm.${kind}`);
    $('pm-pairs-desc').textContent = t(`pm.${kind}Desc`, { name: entityName(session, id) });
    $('pm-pairs-body').innerHTML = lists[kind].map((x, i) => `<tr><td>${i + 1}. ${escapeHtml(entityName(session, x.id))}</td><td>${x.g}</td><td><span class="win">${x.w}</span>/<span class="lose">${x.l}</span>/${x.d}</td><td><strong>${pct(x.wr)}</strong></td></tr>`).join('');
  }
  function setPairDetail(kind) {
    if (!playerMatchesOpen) return;
    playerMatchesOpen.pairs = kind;
    renderPlayerMatches();
    if (kind) $('btn-close-pm-pairs').focus({ preventScroll: true });
  }
  function openPlayerMatches(source, id) {
    playerMatchesOpen = { source, id };
    renderPlayerMatches();
    if (!playerMatchesOpen) return;
    $('player-matches-modal').classList.remove('hidden');
    $('pm-scroll').scrollTop = 0;
  }
  function closePlayerMatches() { playerMatchesOpen = null; $('player-matches-modal').classList.add('hidden'); $('pm-pairs-modal').classList.add('hidden'); }

  // Match di ronde yang sudah lewat tetapi skornya belum pernah diisi.
  function missingScoreMatches(session) {
    const last = lastScoredRoundIndex(session);
    return (session.rounds || []).slice(0, Math.max(0, last)).flatMap(round => round.matches
      .filter(m => !isMatchComplete(m, session, round)).map(m => ({ round, m })));
  }

  function renderLeaderboard(session) {
    if (playerMatchesOpen?.source === 'live') renderPlayerMatches();
    const tbody = $('leaderboard-body');
    const standings = computeStandings(session);
    const rankMode = rankingModeFor(session);
    const tieNote = $('leaderboard-tie-note');
    if (tieNote) {
      const playoff = standings.find(s => s.tieStatus === 'playoff');
      const tied = standings.find(s => s.tieStatus === 'tied');
      const base = rankMode === 'wins' ? t('leaderboard.tie.wins') : t('leaderboard.tie.points');
      const extra = playoff ? ` ${t('leaderboard.tie.playoffHint')}` : (tied ? ` ${t('leaderboard.tie.sharedHint')}` : '');
      tieNote.textContent = base + extra;
    }
    const missing = missingScoreMatches(session);
    const missNote = $('leaderboard-missing');
    missNote.classList.toggle('hidden', !missing.length);
    missNote.textContent = missing.length ? t('leaderboard.missing', {
      n: missing.length,
      list: missing.slice(0, 6).map(x => t('leaderboard.missingItem', { round: x.round.number, court: courtName(session, x.m.court) })).join(', ') + (missing.length > 6 ? ', \u2026' : '')
    }) : '';
    tbody.innerHTML = '';
    const table = tbody.closest('table');
    if (table) table.classList.toggle('pool-table', isPoolSession(session));
    if (isPoolSession(session)) { renderPoolLeaderboard(session, tbody, tieNote); return; }
    if (!standings.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="6">Belum ada pemain.</td></tr>';
      return;
    }
    standings.forEach((s, i) => {
      const tr = document.createElement('tr');
      const diffClass = s.diff > 0 ? 'pos' : s.diff < 0 ? 'neg' : '';
      const diffText = s.diff > 0 ? `+${s.diff}` : String(s.diff);
      const rank = s.rank ?? (i + 1);
      const tieBadge = s.tieStatus === 'playoff'
        ? ` <span class="pill playoff">${escapeHtml(t('leaderboard.tie.playoffBadge'))}</span>`
        : (s.tieStatus === 'tied' ? ` <span class="pill tie">${escapeHtml(t('leaderboard.tie.sharedBadge'))}</span>` : '');
      tr.innerHTML = `
        <td class="rank ${rank <= 3 ? 'top' : ''}">${rank}</td>
        <td class="player-cell">${playerLinkHtml(s.id, s.name)}${tieBadge}${!s.active ? ' <span class="muted small">(istirahat)</span>' : ''}</td>
        <td>${s.played}</td>
        <td>${s.wins}/${s.losses}/${s.draws}</td>
        <td><strong>${s.points}</strong>${s.comp ? ` <span class="leaderboard-comp muted small">(+${s.comp})</span>` : ''}</td>
        <td class="${diffClass}">${diffText}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  // v39: satu tabel utuh, dikelompokkan per pool (header kecil + garis pemisah tebal).
  // Peringkat diulang 1..n per pool; hanya match fase grup yang dihitung.
  function renderPoolLeaderboard(session, tbody, tieNote) {
    const pools = poolStandings(session);
    const adv = Math.max(0, Number(session.groupAdvance) || 0);
    if (tieNote) tieNote.textContent = 'Klasemen pool (fase grup): Menang → Selisih (+/-) → Total poin/game menang (+) → Head-to-head. Kolom Poin = total poin/game menang.';
    if (!pools.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="6">Belum ada tim.</td></tr>';
      return;
    }
    let html = '';
    pools.forEach((p, pi) => {
      html += `<tr class="pool-head-row${pi === 0 ? ' first' : ''}"><td colspan="6">${escapeHtml(p.group.name || poolName(pi))}</td></tr>`;
      if (!p.rows.length) html += '<tr class="empty-row"><td colspan="6">Belum ada tim.</td></tr>';
      p.rows.forEach((s) => {
        const diffClass = s.diff > 0 ? 'pos' : s.diff < 0 ? 'neg' : '';
        const diffText = s.diff > 0 ? `+${s.diff}` : String(s.diff);
        const tieBadge = s.tieStatus ? ` <span class="pill tie">${escapeHtml(t('leaderboard.tie.sharedBadge'))}</span>` : '';
        const qualify = adv && s.poolRank <= adv;
        html += `<tr class="pool-row${qualify ? ' qualify' : ''}">
          <td class="rank ${s.poolRank <= 1 ? 'top' : ''}">${s.poolRank}</td>
          <td class="player-cell"><span class="seed-tag">${escapeHtml(s.seed)}</span> ${playerLinkHtml(s.id, s.name)}${tieBadge}${!s.active ? ' <span class="muted small">(istirahat)</span>' : ''}</td>
          <td>${s.played}</td>
          <td>${s.wins}/${s.losses}/${s.draws}</td>
          <td><strong>${s.pointsFor}</strong></td>
          <td class="${diffClass}">${diffText}</td>
        </tr>`;
      });
    });
    tbody.innerHTML = html;
  }

  function renderFixedPairs(session) {
    const pairs = getFixedPairs(session).filter(p => Array.isArray(p?.playerIds) && p.playerIds.every(id => playerById(session, id)));
    const canEdit = isSessionOwner(session);
    $('fixed-pair-count').textContent = String(pairs.length);
    $('btn-add-pair').disabled = !canEdit;
    const aSel = $('pair-player-a'), bSel = $('pair-player-b');
    aSel.disabled = !canEdit;
    bSel.disabled = !canEdit;
    const oldA = aSel.value, oldB = bSel.value;
    const options = session.players.map(p => {
      const g = normalizeGender(p.gender);
      return `<option value="${p.id}">${escapeHtml(p.name)}${g ? ` (${g})` : ''}${p.active ? '' : ' (istirahat)'}</option>`;
    }).join('');
    aSel.innerHTML = `<option value="">${t('players.choosePlayerA')}</option>` + options;
    bSel.innerHTML = `<option value="">${t('players.choosePlayerB')}</option>` + options;
    if (session.players.some(p => p.id === oldA)) aSel.value = oldA;
    if (session.players.some(p => p.id === oldB)) bSel.value = oldB;
    const list = $('fixed-pair-list');
    list.innerHTML = '';
    pairs.forEach(pair => {
      const [a, b] = pair.playerIds;
      const chip = document.createElement('div');
      chip.className = 'pair-chip';
      const label = `${playerById(session, a).name} + ${playerById(session, b).name}`;
      chip.innerHTML = `<span>${escapeHtml(label)}</span>${canEdit ? `<button class="chip-remove" data-action="remove-pair" data-id="${escapeHtml(pair.id || '')}" title="${t('players.releasePair')}">&times;</button>` : ''}`;
      list.appendChild(chip);
    });
  }

  function renderCoHosts(session) {
    const list = $('co-host-list');
    const input = $('co-host-email');
    const btn = $('btn-add-co-host');
    if (!list || !input || !btn) return;
    const canManage = canManageCoHosts(session);
    input.disabled = !canManage;
    btn.disabled = !canManage;
    const hosts = getCoHosts(session);
    if (!hosts.length) {
      list.innerHTML = `<div class="muted small">${canManage ? t('players.noCohost') : t('players.cohostManaged')}</div>`;
      return;
    }
    list.innerHTML = hosts.map((h, i) => `<div class="session-player-item">
      <div class="session-player-info">
        <div class="avatar">${escapeHtml((String(h.email || 'H').trim()[0] || 'H').toUpperCase())}</div>
        <div style="min-width:0">
          <div class="session-player-name">${escapeHtml(h.email || h.uid || t('players.hostFallback'))}</div>
          <div class="session-player-meta">${h.uid ? t('players.hostLinked') : t('players.hostWaiting')}</div>
        </div>
        <span class="pill active">Host</span>
      </div>
      ${canManage ? `<div class="session-player-actions"><button class="btn btn-danger btn-sm" data-co-remove="${i}">${t('players.remove')}</button></div>` : ''}
    </div>`).join('');
  }

  function addCoHost() {
    const session = getSession();
    if (!session) return;
    if (!canManageCoHosts(session)) { toast('Hanya host utama yang bisa menambah host tambahan. Masuk dengan akun host utama.'); return; }
    const input = $('co-host-email');
    const email = (input.value || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { toast('Masukkan email akun yang valid.'); return; }
    if (currentUser && email === (currentUser.email || '').trim().toLowerCase()) { toast('Itu akun host utama sendiri.'); return; }
    if (getCoHosts(session).some(h => String(h.email || '').trim().toLowerCase() === email)) { toast('Email itu sudah menjadi host tambahan.'); return; }
    session.coHosts = getCoHosts(session).concat([{ email, uid: null }]);
    input.value = '';
    saveState(); render();
    toast(`${email} ditambahkan sebagai host tambahan. Minta akun itu membuka link sesi.`);
  }

  function removeCoHost(index) {
    const session = getSession();
    if (!session || !canManageCoHosts(session)) { toast('Hanya host utama yang bisa mengubah host tambahan.'); return; }
    const list = getCoHosts(session);
    if (!list[index]) return;
    const removed = list[index];
    session.coHosts = list.filter((_, i) => i !== index);
    saveState(); render();
    toast(`${removed.email || removed.uid || 'Host tambahan'} dihapus.`);
  }

  function renderPlayers(session) {
    renderFixedPairs(session);
    renderCoHosts(session);
    renderPlayerStats(session);
    const canManage = isSessionOwner(session);
    $('btn-add-session-player').closest('.add-player-row').classList.toggle('hidden', !canManage);
    $('btn-add-pair').closest('.add-player-row').classList.toggle('hidden', !canManage);
    $('btn-add-co-host').closest('.add-player-row').classList.toggle('hidden', !canManage);
    const shareEditCohost = $('btn-share-edit-cohost');
    if (shareEditCohost) shareEditCohost.classList.toggle('hidden', !canManage);
  }

  // ---------- Events / actions ----------
  function scoreInputSelector(roundIdx, matchId, team, isTennis) {
    return `.score-input[data-round="${roundIdx}"][data-match="${matchId}"][data-team="${team}"]${isTennis ? '[data-scoretype="tennis"]' : ':not([data-scoretype="tennis"])'}`;
  }

  function updateScoreUI(session, roundIdx, matchId, isTennis) {
    const selector = (team) => scoreInputSelector(roundIdx, matchId, team, isTennis);
    const inputs = Array.from(document.querySelectorAll(selector('1'))).concat(Array.from(document.querySelectorAll(selector('2'))));
    const round = session.rounds[roundIdx];
    const match = round?.matches.find(m => m.id === matchId);
    if (!match) return;
    const sc = roundScoring(session, round);
    const fakeSession = { ...session, ...sc };
    const { s1, s2 } = matchScores(match, session, round);
    const values = { '1': s1, '2': s2 };
    inputs.forEach(input => {
      const val = values[input.dataset.team];
      input.value = (val === '' || val === undefined || val === null) ? '' : String(val);
    });
    const complete = isMatchComplete(match, fakeSession, round);
    let winner = complete && s1 > s2 ? 1 : complete && s2 > s1 ? 2 : 0;
    if (isTennis) {
      winner = tennisMatchWinner(match, fakeSession);
      if (!winner && (s1 > 0 || s2 > 0)) winner = s1 > s2 ? 1 : (s2 > s1 ? 2 : 0);
    }
    const cards = new Set(inputs.map(i => i.closest('.match-card')).filter(Boolean));
    cards.forEach(card => {
      const status = card.querySelector('.match-status');
      if (status) {
        status.textContent = complete ? 'Selesai' : 'Belum skor';
        status.className = `match-status ${complete ? 'done' : 'pending'}`;
      }
      card.querySelector('.ko-tie-note')?.classList.toggle('hidden', !isKnockoutTie(match, session, round));
      const teams = card.querySelectorAll('.team');
      if (teams[0]) teams[0].classList.toggle('winner', winner === 1);
      if (teams[1]) teams[1].classList.toggle('winner', winner === 2);
    });
  }

  function onScoreInput(e) {
    const t = e.target;
    if (!t.classList.contains('score-input')) return;
    const session = getSession();
    if (!session || !requireEditor()) return;
    const roundIdx = Number(t.dataset.round);
    const matchId = t.dataset.match;
    const team = t.dataset.team;
    const round = session.rounds[roundIdx];
    if (!round) return;
    const match = round.matches.find(m => m.id === matchId);
    if (!match) return;
    const isTennis = t.dataset.scoretype === 'tennis';
    const sc = roundScoring(session, round);
    const tennisSession = { ...session, ...sc };
    const tennisBestOf = isTennis && sc.tennisFormat?.type === 'bestof';
    const target = isTennis
      ? (tennisBestOf ? tennisTotalGames(tennisSession) : tennisTargetWins(tennisSession))
      : (Number(sc.pointsPerMatch) || 21);
    const digits = String(t.value || '').replace(/\D/g, '').slice(0, String(target).length);
    if (digits !== t.value) t.value = digits;
    const val = digits === '' ? '' : Math.max(0, Math.min(target, parseInt(digits, 10) || 0));
    if (isTennis) {
      const ten = ensureTennisMatch(match);
      ten.p1 = 0; ten.p2 = 0; // direct game score entry resets point-by-point state
      if (val === '') {
        ten.games1 = 0; ten.games2 = 0;
      } else if (team === '1') {
        ten.games1 = val;
        if (tennisBestOf) ten.games2 = target - val;
      } else {
        ten.games2 = val;
        if (tennisBestOf) ten.games1 = target - val;
      }
    } else if (val === '') {
      match.score1 = ''; match.score2 = '';
    } else if (team === '1') {
      match.score1 = val; match.score2 = target - val;
    } else {
      match.score2 = val; match.score1 = target - val;
    }
    // Jadwal ronde TIDAK disentuh saat skor berubah. Hanya skor match ini yang disimpan
    // (lokal + Firebase), lalu skor dan leaderboard diperbarui.
    const followed = match.bracketMatchId ? syncBracketRounds(session) : syncKnockoutFromGroups(session);
    // Match lain ikut berubah: kirim semua perubahan, bukan hanya skor match ini.
    saveState(followed.changed ? undefined : { scorePatch: { roundIdx, matchId } });
    updateScoreUI(session, roundIdx, matchId, isTennis);
    renderLeaderboard(session);
    if (session.bracket?.v === 2) renderBracketOverview(session);
  }

  // Selesai mengisi: beri tahu kalau pemenang berubah padahal babak berikutnya sudah dimainkan.
  function onScoreDone(e) {
    const session = getSession();
    if (!session || !isBracketFamily(session.format) || !e.target.closest('.score-input') || !canEditSession(session)) return;
    const reset = dropUnneededReset(session);
    if (reset === 'removed') {
      saveState(); render();
      toast('Skor Grand Final berubah, jadi Grand Final Reset tidak diperlukan dan dihapus.');
      return;
    }
    if (reset === 'played' || syncBracketRounds(session).stuck || syncKnockoutFromGroups(session).stuck) {
      toast('Babak berikutnya sudah ada skornya, jadi timnya tidak diubah. Hapus ronde itu dulu kalau hasilnya memang berubah.');
    }
  }

  function findPlayerInRound(round, playerId) {
    for (const m of round.matches) {
      const i1 = m.team1.indexOf(playerId);
      if (i1 !== -1) return { match: m, team: 'team1', idx: i1 };
      const i2 = m.team2.indexOf(playerId);
      if (i2 !== -1) return { match: m, team: 'team2', idx: i2 };
    }
    const si = (round.sitOutIds || []).indexOf(playerId);
    if (si !== -1) return { match: null, team: 'sitout', idx: si };
    return null;
  }

  function applySwap(roundIdx, matchId) {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const round = session.rounds[roundIdx];
    if (!round) return;
    const key = `${roundIdx}:${matchId}`;
    const selA = document.querySelector(`[data-swap-a="${key}"]`);
    const selB = document.querySelector(`[data-swap-b="${key}"]`);
    if (!selA || !selB) return;
    const aId = selA.value; // player in this round to replace
    const bId = selB.value; // replacement player from list
    if (!aId || !bId || aId === bId) { toast('Pilih dua pemain berbeda.'); return; }
    const partnerMap = fixedPartnerMap(session);
    if (partnerMap.get(aId) || partnerMap.get(bId)) {
      toast('Pemain punya pasangan tetap. Kelola pasangan di tab Pemain dulu.');
      return;
    }
    const locA = findPlayerInRound(round, aId);
    if (!locA) { toast('Pemain yang diganti tidak ditemukan di ronde ini.'); return; }
    const locB = findPlayerInRound(round, bId);
    if (isMixedFormat(session.format)) {
      const gm = genderMapFor(session);
      const sameTeam = locB && locB.match === locA.match && locB.team === locA.team;
      if (gm.get(aId) !== gm.get(bId) && !sameTeam) { toast('Format mix: tukar pria dengan pria atau wanita dengan wanita.'); return; }
    }
    // Pemain yang main bertukar dengan yang tidak main: jatahnya berubah.
    const countsChange = (locA.team === 'sitout') !== (!locB || locB.team === 'sitout');
    if (locB) {
      // Both in round (including same match / lawan): swap positions
      if (locA.team === 'sitout') round.sitOutIds[locA.idx] = bId;
      else locA.match[locA.team][locA.idx] = bId;
      if (locB.team === 'sitout') round.sitOutIds[locB.idx] = aId;
      else locB.match[locB.team][locB.idx] = aId;
      toast('Pemain berhasil ditukar posisinya.');
    } else {
      // Replacement not in round: substitute in, move old player to sitout
      if (locA.team === 'sitout') {
        round.sitOutIds[locA.idx] = bId;
      } else {
        locA.match[locA.team][locA.idx] = bId;
        round.sitOutIds = round.sitOutIds || [];
        round.sitOutIds.push(aId);
      }
      toast('Pemain berhasil diganti.');
    }
    const rebuilt = countsChange ? rebuildUpcomingRounds(session, roundIdx + 1) : 0;
    if (rebuilt) toast(`Pemain berhasil diganti. ${rebuilt} ronde berikutnya disusun ulang supaya jatah main tetap rata.`);
    state.ui.swapOpen = null;
    state.ui.swapPlayer = null;
    saveState();
    render();
  }

  function onMatchesClick(e) {
    // Penonton yang hanya menyentuh kartu match tidak perlu diberi peringatan.
    if (!e.target.closest('[data-swap-toggle],[data-swap-cancel],[data-swap-apply],[data-tennis]') || !requireEditor()) return;
    const swapToggle = e.target.closest('[data-swap-toggle]');
    if (swapToggle) {
      if (!requireOwner()) return;
      const key = swapToggle.dataset.swapToggle;
      const playerId = swapToggle.dataset.swapPlayer || null;
      if (state.ui.swapOpen === key && state.ui.swapPlayer === playerId) {
        state.ui.swapOpen = null; state.ui.swapPlayer = null;
      } else {
        state.ui.swapOpen = key; state.ui.swapPlayer = playerId;
      }
      saveLocal(); render(); return;
    }
    const swapCancel = e.target.closest('[data-swap-cancel]');
    if (swapCancel) { state.ui.swapOpen = null; state.ui.swapPlayer = null; saveLocal(); renderMatches(getSession()); return; }
    const swapApply = e.target.closest('[data-swap-apply]');
    if (swapApply) {
      if (!requireOwner()) return;
      const [r, m] = swapApply.dataset.swapApply.split(':');
      // matchId may contain colons? no, our uid has no colons; but roundIdx:matchId - matchId is the rest
      const key = swapApply.dataset.swapApply;
      const idx = key.indexOf(':');
      const roundIdx = Number(key.slice(0, idx));
      const matchId = key.slice(idx + 1);
      applySwap(roundIdx, matchId);
      return;
    }
    const btn = e.target.closest('[data-tennis]');
    if (!btn) return;
    const session = getSession();
    if (!session) return;
    const roundIdx = Number(btn.dataset.round);
    const matchId = btn.dataset.match;
    const round = session.rounds[roundIdx];
    if (!round) return;
    const match = round.matches.find(m => m.id === matchId);
    if (!match) return;
    const action = btn.dataset.tennis;
    if (action === 'point') {
      addTennisPoint(match, session, Number(btn.dataset.team));
    } else if (action === 'reset-game') {
      undoTennisPoint(match, session);
    } else if (action === 'reset-match') {
      match.tennis = { games1: 0, games2: 0, p1: 0, p2: 0 };
    }
    saveState({ scorePatch: { roundIdx, matchId } });
    renderMatches(session);
    renderLeaderboard(session);
  }

  // ---------- Skor per babak knockout ----------
  function koExpectedTeamCount(session) {
    if (session.bracket?.main?.[0]) return session.bracket.main[0].length * 2;
    const teams = activeTeams(session).length;
    if (session.format === 'group-stage-ko') {
      const gCount = Math.max(1, Math.min(Number(session.groupCount) || 2, teams));
      const adv = Math.max(1, Number(session.groupAdvance) || 1);
      let n = 0;
      for (let i = 0; i < gCount; i++) n += Math.min(adv, Math.floor(teams / gCount) + (i < teams % gCount ? 1 : 0));
      return n;
    }
    return teams;
  }
  function koTotalRounds(session) {
    const size = nextPowerOfTwo(Math.max(2, koExpectedTeamCount(session)));
    return Math.max(1, Math.round(Math.log2(size)));
  }
  const koKeyFromDistance = (k) => (k === 1 ? 'final' : k === 2 ? 'semi' : k === 3 ? 'quarter' : 'r' + Math.pow(2, k));
  // 'Main R2' -> 'semi' (dua babak sebelum juara), dst. Mengembalikan null untuk fase grup.
  function koStageKey(session, label) {
    const str = String(label || '');
    const m = /^Main R(\d+)$/.exec(str);
    if (m) { const k = koTotalRounds(session) - Number(m[1]) + 1; return k >= 1 ? koKeyFromDistance(k) : null; }
    if (/^Lower R\d+$/.test(str)) return 'lower';
    if (/^Grand Final/.test(str)) return 'grandfinal';
    if (str === 'Third Place') return 'third';
    return null;
  }
  function koStageName(key) {
    const names = { final: 'Final', semi: 'Semifinal', quarter: 'Perempat Final', lower: 'Lower Bracket', grandfinal: 'Grand Final', third: 'Perebutan Juara 3' };
    if (names[key]) return names[key];
    const m = /^r(\d+)$/.exec(key || '');
    return m ? `Babak ${m[1]} Besar` : String(key || '');
  }
  function koStageDisplay(session, label) {
    const key = koStageKey(session, label);
    return key ? koStageName(key) : String(label || '');
  }
  function koStageKeys(session) {
    const keys = [];
    for (let k = koTotalRounds(session); k >= 1; k--) keys.push(koKeyFromDistance(k));
    if (session.bracketType === 'double') keys.push('lower', 'grandfinal');
    else if (session.thirdPlace && koTotalRounds(session) >= 2) keys.push('third');
    return keys;
  }
  // Mengembalikan true kalau ronde berubah. Tanpa pengaturan babak, ronde mengikuti sesi.
  function applyStageScoring(session, round) {
    const key = koStageKey(session, round?.stage);
    if (!key) return false;
    const before = JSON.stringify([round.scoringMode, round.pointsPerMatch, round.tennisFormat]);
    const cfg = session.stageScoring?.[key];
    if (cfg && cfg.scoringMode) {
      round.scoringMode = cfg.scoringMode === 'tennis' ? 'tennis' : 'points';
      round.pointsPerMatch = Number(cfg.pointsPerMatch) || Number(session.pointsPerMatch) || 21;
      round.tennisFormat = { type: cfg.tennisFormat?.type === 'bestof' ? 'bestof' : 'race', target: clampInt(cfg.tennisFormat?.target, TENNIS_MIN, TENNIS_MAX, 5) };
    } else {
      delete round.scoringMode; delete round.pointsPerMatch; delete round.tennisFormat;
    }
    return before !== JSON.stringify([round.scoringMode, round.pointsPerMatch, round.tennisFormat]);
  }
  // Isian "Skor per ronde" di setup (mis. 21,21,15) = target poin tiap babak knockout
  // berurutan dari babak pertama sampai final.
  function applyInitialStageScoring(session, list) {
    if (!Array.isArray(list) || !list.length) return;
    const keys = koStageKeys(session);
    session.stageScoring = session.stageScoring || {};
    list.forEach((pts, i) => {
      const key = keys[i];
      if (!key) return;
      session.stageScoring[key] = { scoringMode: 'points', pointsPerMatch: pts, tennisFormat: session.tennisFormat || { type: 'race', target: 5 } };
    });
  }

  function openStageScoring() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    if (!(usesTeams(session) && isBracketFamily(session.format))) return;
    const list = $('stage-scoring-list');
    list.innerHTML = '';
    const sessionLabel = (session.scoringMode === 'tennis') ? tennisFormatLabel(session) : `${session.pointsPerMatch || 21} poin`;
    for (const key of koStageKeys(session)) {
      const cfg = session.stageScoring?.[key] || {};
      const rounds = session.rounds.filter(r => koStageKey(session, r.stage) === key);
      const scored = rounds.some(r => roundHasScores(r, session));
      const status = !rounds.length ? 'belum dimulai' : (scored ? 'sudah ada skor, ronde ini tidak diubah' : 'belum ada skor');
      const row = document.createElement('div');
      row.className = 'stage-row';
      row.dataset.stage = key;
      row.innerHTML = `
        <div class="stage-row-title"><strong>${escapeHtml(koStageName(key))}</strong><span class="muted small">${escapeHtml(status)}</span></div>
        <div class="stage-row-controls">
          <select class="ss-mode" aria-label="Mode skor ${escapeHtml(koStageName(key))}">
            <option value="">Ikuti sesi (${escapeHtml(sessionLabel)})</option>
            <option value="points">Poin</option>
            <option value="tennis">Tenis</option>
          </select>
          <label class="ss-points-wrap">Target poin <input class="ss-points" type="number" min="1" max="200" inputmode="numeric"></label>
          <span class="ss-tennis-wrap">
            <select class="ss-ttype" aria-label="Format tenis"><option value="race">Race to</option><option value="bestof">Best of</option></select>
            <input class="ss-ttarget" type="number" min="${TENNIS_MIN}" max="${TENNIS_MAX}" inputmode="numeric" aria-label="Jumlah game">
          </span>
        </div>`;
      row.querySelector('.ss-mode').value = cfg.scoringMode || '';
      row.querySelector('.ss-points').value = String(cfg.pointsPerMatch || session.pointsPerMatch || 21);
      row.querySelector('.ss-ttype').value = cfg.tennisFormat?.type || session.tennisFormat?.type || 'race';
      row.querySelector('.ss-ttarget').value = String(cfg.tennisFormat?.target || session.tennisFormat?.target || 5);
      list.appendChild(row);
      syncStageRow(row);
    }
    $('stage-scoring-modal').classList.remove('hidden');
  }
  function syncStageRow(row) {
    const mode = row.querySelector('.ss-mode').value;
    row.querySelector('.ss-points-wrap').classList.toggle('hidden', mode !== 'points');
    row.querySelector('.ss-tennis-wrap').classList.toggle('hidden', mode !== 'tennis');
  }
  function saveStageScoring() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const next = {};
    $('stage-scoring-list').querySelectorAll('.stage-row').forEach(row => {
      const mode = row.querySelector('.ss-mode').value;
      if (!mode) return;
      next[row.dataset.stage] = {
        scoringMode: mode,
        pointsPerMatch: clampInt(row.querySelector('.ss-points').value, 1, 200, Number(session.pointsPerMatch) || 21),
        tennisFormat: { type: row.querySelector('.ss-ttype').value === 'bestof' ? 'bestof' : 'race', target: clampInt(row.querySelector('.ss-ttarget').value, TENNIS_MIN, TENNIS_MAX, 5) }
      };
    });
    session.stageScoring = next;
    // Ronde yang sudah ada skornya tidak diubah supaya data skor tidak rusak.
    let updated = 0, skipped = 0;
    for (const r of session.rounds) {
      if (!koStageKey(session, r.stage)) continue;
      if (roundHasScores(r, session)) {
        const probe = { ...r }; applyStageScoring(session, probe);
        if (JSON.stringify(roundScoring(session, probe)) !== JSON.stringify(roundScoring(session, r))) skipped++;
        continue;
      }
      if (applyStageScoring(session, r)) updated++;
    }
    $('stage-scoring-modal').classList.add('hidden');
    saveState(); render();
    toast(`Skor babak disimpan.${updated ? ` ${updated} ronde diperbarui.` : ''}${skipped ? ` ${skipped} ronde sudah berskor, tidak diubah.` : ''}`);
  }

  function nextRound() {
    const session = getSession();
    if (!session || !requireEditor()) return;
    const isLast = state.ui.viewingRound === session.rounds.length - 1;
    // King of the Hill: ronde berikutnya disusun dari hasil ronde ini. Sesi lama
    // (sebelum v40) sudah punya ronde-ronde berikutnya yang dibuat tanpa hasil;
    // ronde yang belum ada skornya disusun ulang supaya pemenang naik / yang kalah turun.
    if (!isLast && isKothFamily(session.format) && !usesTeams(session)) {
      const cur = session.rounds[state.ui.viewingRound];
      const later = session.rounds.slice(state.ui.viewingRound + 1);
      if (cur && roundComplete(cur, session) && later.every(r => !roundHasScores(r, session))) {
        const viewing = state.ui.viewingRound;
        session.rounds.length = viewing + 1;
        state.ui.viewingRound = viewing;
        if (generateNextRound(session)) { saveState(); render(); toast(`Ronde ${session.rounds.length} disusun dari hasil ronde ${viewing + 1}.`); }
        else { saveState(); render(); }
        return;
      }
    }
    if (!isLast) {
      // Maju satu ronde (dulu langsung loncat ke ronde terakhir).
      state.ui.viewingRound = Math.min(state.ui.viewingRound + 1, session.rounds.length - 1);
      saveLocal(); render(); return;
    }
    const current = session.rounds[state.ui.viewingRound];
    if (current && !roundComplete(current, session)) {
      const ok = confirm('Masih ada match yang belum diisi skornya. Tetap buat ronde berikutnya?');
      if (!ok) return;
    }
    if (activePlayers(session).length < 4) { toast('Butuh minimal 4 pemain aktif.'); return; }
    const created = generateNextRound(session);
    if (created) { saveState(); render(); toast(`Ronde ${session.rounds.length} dibuat.`); }
    else if (session.bracket?.v === 2) render(); // tampilkan juara di bagan knockout
  }

  function addRound() {
    const session = getSession();
    if (!session || !requireEditor()) return;
    if (activePlayers(session).length < 4) { toast('Butuh minimal 4 pemain aktif.'); return; }
    const created = generateNextRound(session);
    if (created) { saveState(); render(); toast(`Ronde ${session.rounds.length} ditambahkan.`); }
  }

  function lastRound() {
    const session = getSession();
    if (!session) return;
    state.ui.viewingRound = Math.max(0, session.rounds.length - 1);
    saveLocal(); render();
  }

  function prevRound() {
    const session = getSession();
    if (!session) return;
    state.ui.viewingRound = Math.max(0, state.ui.viewingRound - 1);
    saveLocal(); render();
  }

  function addSessionPair() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const a = $('pair-player-a').value;
    const b = $('pair-player-b').value;
    if (!a || !b || a === b) { toast('Pilih dua pemain berbeda.'); return; }
    if (!playerById(session, a) || !playerById(session, b)) { toast('Pemain tidak ditemukan.'); return; }
    if (isMixedFormat(session.format) && !teamIsMixed(genderMapFor(session), [a, b])) {
      toast('Format mix butuh pasangan M + F. Isi gender pemain di tab Pemain.');
      return;
    }
    if (getFixedPairs(session).some(p => (p.playerIds || []).includes(a) || (p.playerIds || []).includes(b))) {
      toast('Pemain sudah masuk pasangan lain.');
      return;
    }
    if (usesTeams(session)) {
      toast('Format tim: pasangan ditentukan saat setup dan tim sudah terbentuk. Buat sesi baru untuk mengubah pasangan.');
      return;
    }
    session.fixedPairs = getFixedPairs(session);
    session.fixedPairs.push({ id: uid(), playerIds: [a, b] });
    const rebuilt = rebuildUpcomingRounds(session);
    saveState(); render();
    toast(`${playerById(session, a).name} + ${playerById(session, b).name} dikunci sebagai pasangan.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
  }

  function removeSessionPair(id) {
    const session = getSession();
    if (!session || !requireOwner()) return;
    if (usesTeams(session)) {
      toast('Format tim: tim sudah terbentuk saat sesi dimulai dan tidak bisa diubah di tengah sesi.');
      return;
    }
    session.fixedPairs = getFixedPairs(session).filter(p => p.id !== id);
    const rebuilt = rebuildUpcomingRounds(session);
    saveState(); render();
    toast(`Pasangan dilepas.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
  }

  function addSessionPlayer() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const input = $('session-player-input');
    const name = input.value.trim();
    if (!name) return;
    if (session.players.some(p => p.name.toLowerCase() === name.toLowerCase())) { toast('Nama pemain sudah ada.'); return; }
    const gender = normalizeGender($('session-player-gender-input')?.value);
    if (isMixedFormat(session.format) && !gender) {
      toast('Format mix butuh gender M atau F untuk pemain baru. Isi gender dulu.');
      return;
    }
    if (usesTeams(session)) {
      if (isBracketFamily(session.format) && session.rounds.length) {
        toast('Pool dan bagan sudah dibuat, jadi pemain baru tidak bisa masuk. Untuk mengganti orang, pakai Ganti Nama.');
        return;
      }
      session.players.push({ id: uid(), name, gender, active: true, lateArrived: false });
      input.value = '';
      const single = activePlayers(session).filter(x => !teamOfPlayer(session, x.id));
      let note = 'Tambahkan satu pemain lagi supaya jadi tim.';
      if (single.length >= 2) {
        const pair = [single[0], single[single.length - 1]];
        session.teams.push({ id: uid(), name: pair.map(x => x.name).join(' / '), playerIds: pair.map(x => x.id), club: '', active: true, missed: presenceRound(session) });
        const made = rebuildUpcomingRounds(session);
        note = `Tim baru: ${pair.map(x => x.name).join(' / ')}, main mulai ronde berikutnya.${made ? ` ${made} ronde berikutnya disusun ulang.` : ''}`;
      }
      saveState(); render();
      toast(`${name} ditambahkan. ${note}`);
      return;
    }
    // Pemain yang baru ditambahkan di tengah sesi dianggap terlambat: tanpa
    // kompensasi dan jumlah match-nya dijaga satu di bawah pemain tepat waktu.
    const lateArrived = lateRuleOn(session) && session.rounds.length > 0;
    const added = { id: uid(), name, gender, active: true, lateArrived };
    if (session.rounds.length) added.missed = presenceRound(session);
    session.players.push(added);
    if (lateArrived) {
      added.lateFrom = 0;
      const firstRound = firstOpenRound(session);
      if (!clearLateIfShort(session, added, firstRound)) setLateCredit(session, added, firstRound);
    }
    input.value = '';
    const rebuilt = rebuildUpcomingRounds(session);
    saveState(); render();
    toast(`${name} ditambahkan.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ' Akan masuk di ronde berikutnya.'}`);
  }

  // Mengeluarkan pemain dari ronde yang SEDANG BERJALAN (bukan ronde yang kebetulan
  // sedang dilihat). Slotnya diisi pemain istirahat yang paling butuh main; kalau tidak
  // ada penggantinya hanya match itu yang dibatalkan. Court lain tidak diubah.
  function releasePlayersFromCurrentRound(session, ids) {
    const none = { changed: 0, cancelled: 0 };
    if (usesTeams(session)) return none;
    const idx = liveRoundIndex(session);
    const round = session.rounds[idx];
    if (!round) return none;
    const leaving = new Set(ids);
    const partner = fixedPartnerMap(session);
    const mixed = isMixedFormat(session.format);
    const gm = genderMapFor(session);
    const before = { ...session, rounds: session.rounds.slice(0, idx) };
    const counts = playCounts(before);
    const capped = lateCappedIds(before, counts, round.matches.length * 4);
    const order = selectionPriority(before, counts, sitOutCounts(before), capped);
    const history = pairHistory(before);
    const fits = (id, slotId) => !mixed || gm.get(id) === gm.get(slotId);
    let changed = 0;
    const cancelled = [];
    for (const m of round.matches) {
      if (isMatchComplete(m, session, round)) continue;
      const slots = [];
      for (const team of [m.team1 || [], m.team2 || []]) {
        team.forEach((id, i) => { if (leaving.has(id)) slots.push({ team, i, pid: id }); });
      }
      if (!slots.length) continue;
      // Yang tercatat istirahat didahulukan, lalu pemain aktif yang baru datang dan belum
      // masuk ronde ini. Lebih baik mereka main daripada satu court kosong.
      const busy = new Set(round.matches.filter(x => !cancelled.includes(x)).flatMap(x => [...x.team1, ...x.team2]));
      const ready = activePlayers(session).map(p => p.id).filter(id => !busy.has(id) && !leaving.has(id)).sort(order);
      const resting = new Set(round.sitOutIds || []);
      const pool = [...ready.filter(id => resting.has(id)), ...ready.filter(id => !resting.has(id))];
      const picked = new Map();
      const free = (id) => ![...picked.values()].includes(id);
      // Dari pemain dengan hak giliran yang sama, pilih yang belum pernah berpartner dengan
      // sisa timnya (lalu yang paling jarang jadi lawan).
      const turn = (id) => [resting.has(id), capped.has(id), counts.get(id) || 0, roundsMissed(playerById(session, id)), !!playerById(session, id)?.lateArrived].join('|');
      const repeat = (id, slot) => {
        const mates = slot.team.filter((x, i) => i !== slot.i && !leaving.has(x));
        const foes = (slot.team === m.team1 ? m.team2 : m.team1).filter(x => !leaving.has(x));
        return mates.reduce((n, x) => n + 100 * history.partner(id, x), 0) + foes.reduce((n, x) => n + history.opponent(id, x), 0);
      };
      const single = (slot) => {
        const ok = pool.filter(id => free(id) && !partner.get(id) && fits(id, slot.pid));
        return ok.filter(id => turn(id) === turn(ok[0])).sort((a, b) => repeat(a, slot) - repeat(b, slot))[0];
      };
      for (const slot of slots) {
        if (picked.has(slot)) continue;
        const mateId = partner.get(slot.pid);
        const mateSlot = mateId ? slots.find(x => x.pid === mateId) : null;
        const first = single(slot);
        if (first) picked.set(slot, first);
        if (!mateSlot) continue;
        const second = first ? single(mateSlot) : null;
        if (second) { picked.set(mateSlot, second); continue; }
        // Dua pemain lepas tidak cukup: pakai pasangan tetap yang sedang istirahat.
        picked.delete(slot);
        const lead = pool.find(id => free(id) && partner.get(id) && pool.includes(partner.get(id)) && fits(id, slot.pid));
        if (lead) { picked.set(slot, lead); picked.set(mateSlot, partner.get(lead)); }
      }
      const sit = new Set(round.sitOutIds || []);
      if (picked.size === slots.length) {
        picked.forEach((id, slot) => { slot.team[slot.i] = id; sit.delete(id); sit.add(slot.pid); });
        changed += picked.size;
      } else if (!roundHasScores({ ...round, matches: [m] }, session)) {
        [...m.team1, ...m.team2].forEach(id => sit.add(id));
        cancelled.push(m);
      }
      round.sitOutIds = [...sit];
    }
    round.matches = round.matches.filter(m => !cancelled.includes(m));
    if (!round.matches.length) {
      // Satu-satunya match batal: susun ulang ronde ini dari pemain yang tersisa.
      const nextRounds = session.rounds.splice(idx + 1);
      const viewing = state.ui.viewingRound;
      session.rounds.length = idx;
      if (!generateNextRound(session, { silent: true, keepView: true })) session.rounds.push(round);
      else session.rounds[idx].number = round.number;
      session.rounds.push(...nextRounds);
      state.ui.viewingRound = viewing;
    }
    return { changed, cancelled: cancelled.length };
  }

  function releaseText(r) {
    return `${r.changed ? ` ${r.changed} slot ronde ini diganti dari pemain istirahat.` : ''}${r.cancelled ? ` ${r.cancelled} match ronde ini dibatalkan karena tidak ada pemain pengganti.` : ''}`;
  }

  function roundHasScores(round, session) {
    if (!Array.isArray(round?.matches)) return false;
    return round.matches.some(m => {
      if (roundScoring(session, round).scoringMode === 'tennis') {
        const t = m.tennis;
        return !!(t && ((t.games1 || 0) > 0 || (t.games2 || 0) > 0 || (t.p1 || 0) > 0 || (t.p2 || 0) > 0));
      }
      return String(m.score1 ?? '') !== '' || String(m.score2 ?? '') !== '';
    });
  }

  // CATATAN: jadwal Americano dibuat penuh saat sesi dimulai dan TETAP (locked).
  // Input/edit/hapus skor tidak boleh menyusun ulang ronde mana pun. Ronde kosong
  // hanya disusun ulang lewat aksi eksplisit host: tambah pemain, istirahatkan /
  // aktifkan pemain, ubah court, ubah Fixed Partner, Tambah Ronde, atau tombol
  // "Susun Ulang Ronde Kosong". Pasangan winner (jeda partner) ikut dipakai pada
  // penyusunan eksplisit tersebut bila ronde sumbernya sudah selesai.

  // Susun ulang ronde mulai startIdx. Dipakai untuk pemain istirahat, perubahan
  // pasangan/court, dan saat pemain ditambah/dihapus: ronde berskor tidak
  // pernah disentuh.
  // ---------- Statistik & pemerataan jadwal ----------
  // Dibaca dari SEMUA ronde yang sudah disusun (sudah/belum ada skor).
  function computeScheduleStats(session) {
    const rows = new Map();
    const fixedMate = fixedPartnerMap(session);
    for (const p of session.players || []) {
      rows.set(p.id, {
        id: p.id, name: p.name, gender: normalizeGender(p.gender), active: !!p.active,
        late: isLateNoCompPlayer(session, p), fixedMate: fixedMate.get(p.id) || null, play: 0, bye: 0, partners: new Map()
      });
    }
    for (const r of session.rounds || []) {
      for (const m of r.matches || []) {
        const ids = matchTeamIds(m);
        for (const id of [...ids.t1, ...ids.t2]) { const row = rows.get(id); if (row) row.play++; }
        for (const team of [ids.t1, ids.t2]) {
          if (team.length !== 2) continue;
          const [a, b] = team;
          const ra = rows.get(a), rb = rows.get(b);
          if (ra) ra.partners.set(b, (ra.partners.get(b) || 0) + 1);
          if (rb) rb.partners.set(a, (rb.partners.get(a) || 0) + 1);
        }
      }
      for (const id of r.sitOutIds || []) { const row = rows.get(id); if (row) row.bye++; }
    }
    const list = [...rows.values()];
    // Pemain istirahat/pulang dan pemain terlambat (aturan "lebih sedikit") tidak
    // dihitung dalam selisih karena jumlah mainnya memang sengaja berbeda.
    const counted = list.filter(r => r.active && !r.late);
    const plays = counted.map(r => r.play);
    const minPlay = plays.length ? Math.min(...plays) : 0;
    const maxPlay = plays.length ? Math.max(...plays) : 0;
    let repeatPairs = 0;
    const seenPair = new Set();
    for (const r of list) for (const [pid, n] of r.partners) {
      const key = [r.id, pid].sort().join('|');
      if (n > 1 && pid !== r.fixedMate && !seenPair.has(key)) { seenPair.add(key); repeatPairs++; }
    }
    const unscored = Math.max(0, (session.rounds || []).length - 1 - lastScoredRoundIndex(session));
    return { rows: list, minPlay, maxPlay, balanced: maxPlay - minPlay <= 1, repeatPairs, unscored, roundCount: (session.rounds || []).length };
  }

  // Satu daftar untuk statistik pemerataan + tombol kelola pemain.
  function renderPlayerStats(session) {
    const canManage = isSessionOwner(session);
    const teams = usesTeams(session);
    const showStats = !teams && (session.rounds || []).length > 0;
    const st = computeScheduleStats(session);
    $('schedule-stats-head').classList.toggle('hidden', !showStats);
    if (showStats) {
      const badge = $('schedule-balance-badge');
      badge.className = 'balance-badge ' + (st.balanced ? 'ok' : (st.maxPlay - st.minPlay === 2 ? 'warn' : 'bad'));
      badge.textContent = st.balanced
        ? 'Merata (Selisih main \u2264 1)'
        : `Belum Merata (Min ${st.minPlay} \u2013 Max ${st.maxPlay} main)`;
      const parts = [`${st.roundCount} ronde terjadwal`, `${st.unscored} ronde belum skor`];
      parts.push(st.repeatPairs ? `${st.repeatPairs} pasangan partner berulang` : 'tidak ada partner berulang');
      $('schedule-stats-note').textContent = parts.join(' \u2022 ');
      $('btn-rebuild-empty').classList.toggle('hidden', !(canManage && st.unscored > 0));
    }
    const nameOf = (id) => playerName(session, id);
    $('session-player-list').innerHTML = st.rows.map((r) => {
      const p = playerById(session, r.id);
      const lowHigh = showStats && !st.balanced && r.active && !r.late
        ? (r.play === st.minPlay ? ' num-low' : (r.play === st.maxPlay ? ' num-high' : '')) : '';
      const chips = [...r.partners.entries()]
        .sort((a, b) => b[1] - a[1] || nameOf(a[0]).localeCompare(nameOf(b[0]), undefined, { numeric: true }))
        .map(([pid, n]) => {
          const isRepeat = n > 1 && pid !== r.fixedMate;
          return `<span class="partner-chip${isRepeat ? ' repeat' : ''}" title="${isRepeat ? 'Partner berulang' : (pid === r.fixedMate ? 'Pasangan tetap' : '')}">${escapeHtml(nameOf(pid))}${n > 1 ? ' \u00d7' + n : ''}</span>`;
        }).join('');
      const rowOpen = openPlayerRows.has(p.id);
      return `<div class="player-row${r.active ? '' : ' is-resting'}${rowOpen ? ' open' : ''}">
        <div class="player-row-top">
          <strong class="player-row-name">${escapeHtml(r.name)}</strong>
          ${!canManage && r.gender ? `<span class="pill">${escapeHtml(r.gender)}</span>` : ''}
          ${p.lateArrived ? `<span class="pill sitout">${escapeHtml(t('players.lateBadge'))}</span>` : ''}
          ${r.active ? '' : `<span class="pill sitout">${escapeHtml(t('players.resting'))}</span>`}
          ${showStats ? `<span class="player-row-nums">${escapeHtml(t('players.statPlay'))} <b class="${lowHigh.trim()}">${r.play}</b> \u2022 ${escapeHtml(t('players.statBye'))} <b>${r.bye}</b></span>` : ''}
          ${canManage || (showStats && chips) ? `<button type="button" class="row-toggle" data-player-open="${p.id}" aria-expanded="${rowOpen}" aria-label="${escapeHtml(r.name)}: ${escapeHtml(t('mobile.toggle'))}"></button>` : ''}
        </div>
        ${showStats && chips ? `<div class="partner-chips">${chips}</div>` : ''}
        ${canManage ? `<div class="player-row-actions">
          <select class="gender-select" data-session-gender="${p.id}" title="${escapeHtml(t('players.gender'))}">${genderOptionsHtml(p.gender)}</select>
          <button class="btn btn-ghost btn-sm" data-action="toggle-player" data-id="${p.id}">${escapeHtml(p.active ? t('players.rest') : t('players.activate'))}</button>
          <button class="btn btn-ghost btn-sm" data-action="rename-player" data-id="${p.id}">${escapeHtml(t('players.rename'))}</button>
          <button class="btn btn-danger btn-sm" data-action="remove-player" data-id="${p.id}">${escapeHtml(t('players.remove'))}</button>
          ${isLateNoCompPlayer(session, p) ? `<button class="btn btn-ghost btn-sm" data-action="clear-late" data-id="${p.id}">${escapeHtml(t('players.clearLate'))}</button>` : ''}
        </div>` : ''}
      </div>`;
    }).join('');
  }

  function rebuildEmptyRoundsAction() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const rebuilt = rebuildUnscoredRounds(session);
    if (!rebuilt) { toast('Tidak ada ronde kosong (belum skor) yang bisa disusun ulang.'); return; }
    saveState(); render();
    toast(`${rebuilt} ronde kosong disusun ulang dengan algoritma pemerataan.`);
  }

  // Simulasi internal tanpa UI. Contoh di console:
  //   __bs.simulateSchedule({ players: 22, courts: 4, rounds: 10 })
  function simulateSchedule(opts = {}) {
    const n = opts.players || 22, courts = opts.courts || 4, rounds = opts.rounds || 10;
    const format = opts.format || 'americano';
    const mixed = isMixedFormat(format);
    const players = Array.from({ length: n }, (_, i) => ({ id: 'p' + (i + 1), name: 'P' + (i + 1), gender: mixed ? (i % 2 ? 'F' : 'M') : '', active: true }));
    const session = {
      id: 'sim', format, courts, players, teams: [], rounds: [], groupRounds: format === 'group-stage-ko' ? rounds : null, stageScoring: {}, groupCount: opts.groupCount || 2, groupAdvance: 2, bracketType: 'single', scoringMode: 'points', pointsPerMatch: 21,
      lateRule: opts.lateRule || 'normal', winnerGap: opts.winnerGap || 0, mexicanoPairing: 'smart',
      fixedPairs: (opts.fixedPairs || []).map((p, i) => ({ id: 'fx' + i, playerIds: p.map(k => players[k].id) }))
    };
    (opts.late || []).forEach(k => { if (players[k]) players[k].lateArrived = true; });
    for (let i = 0; i < rounds; i++) {
      if (!generateNextRound(session, { silent: true, keepView: true })) break;
      if (opts.scored) {
        // Isi skor acak ronde ini lalu susun ulang ronde berikutnya (memakai pasangan winner).
        const rd = session.rounds[session.rounds.length - 1];
        rd.matches.forEach(m => { const a = Math.floor(Math.random() * 22); m.score1 = String(a); m.score2 = String(21 - a); });
      }
    }
    const stats = computeScheduleStats(session);
    let consecutiveBye = 0;
    session.rounds.forEach((r, i) => { if (i > 0) for (const id of r.sitOutIds || []) if ((session.rounds[i - 1].sitOutIds || []).includes(id)) consecutiveBye++; });
    return {
      rounds: session.rounds.length, minPlay: stats.minPlay, maxPlay: stats.maxPlay, balanced: stats.balanced,
      repeatPairs: stats.repeatPairs, consecutiveBye,
      plays: stats.rows.map(r => r.play), byes: stats.rows.map(r => r.bye), session
    };
  }

  function rebuildRoundsFrom(session, startIdx) {
    if (!session) return 0;
    if (startIdx < 0 || startIdx >= session.rounds.length) return 0;
    const tail = session.rounds.slice(startIdx);
    if (usesTeams(session)) {
      // Bracket knockout tidak pernah disusun ulang; ronde grup dan format club boleh
      // selama belum ada skornya.
      const groupOnly = session.format === 'group-stage-ko' && session.stage !== 'knockout'
        && tail.every(r => !r.stage || r.stage === 'group');
      if (isBracketFamily(session.format) && !groupOnly) return 0;
    }
    if (tail.some(r => roundHasScores(r, session))) return 0;
    const count = tail.length;
    const viewing = state.ui.viewingRound;
    session.rounds.length = startIdx;
    let made = 0;
    for (let i = 0; i < count; i++) {
      if (generateNextRound(session, { silent: true, keepView: true })) made++;
    }
    state.ui.viewingRound = Math.min(viewing, session.rounds.length - 1);
    return made;
  }

  function lastScoredRoundIndex(session) {
    let last = -1;
    (session?.rounds || []).forEach((r, i) => { if (roundHasScores(r, session)) last = i; });
    return last;
  }

  function rebuildUnscoredRounds(session) {
    return rebuildRoundsFrom(session, lastScoredRoundIndex(session) + 1);
  }

  // Ronde pertama yang boleh disusun ulang: sesudah ronde yang sedang dimainkan.
  // Tidak bergantung pada ronde yang sedang dilihat di layar.
  function firstOpenRound(session) {
    const live = liveRoundIndex(session);
    return live >= 0 ? live + 1 : lastScoredRoundIndex(session) + 1;
  }
  function rebuildUpcomingRounds(session, fromIdx = 0) {
    return rebuildRoundsFrom(session, Math.max(firstOpenRound(session), fromIdx));
  }

  function rebuildFutureRounds(session, fromIdx) {
    return rebuildRoundsFrom(session, fromIdx + 1);
  }

  function clearLatePlayer(id) {
    const session = getSession();
    if (!requireOwner()) return;
    const p = playerById(session, id);
    if (!p || !p.lateArrived) return;
    if (!confirm(`Hapus tanda terlambat ${p.name}? Jatah main dan kompensasinya kembali seperti pemain lain.`)) return;
    clearLateFlag(p);
    p.missed = 0;
    const rebuilt = rebuildUpcomingRounds(session);
    saveState(); render();
    toast(`${p.name} tidak lagi ditandai terlambat.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
  }

  // Ganti nama tanpa mengubah id: slot jadwal, skor, dan pasangan tetap milik orang ini.
  // Untuk peserta yang batal datang dan digantikan temannya.
  function renamePlayer(id) {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const p = playerById(session, id);
    if (!p) return;
    const old = p.name;
    const hasScore = session.rounds.some(r => r.matches.some(m => {
      const ids = matchTeamIds(m);
      const inMatch = [...ids.t1, ...ids.t2].some(x => x === id || (teamById(session, x)?.playerIds || []).includes(id));
      return inMatch && isMatchComplete(m, session, r);
    }));
    const input = prompt(t('players.renamePrompt', { name: old }) + (hasScore ? '\n' + t('players.renameScored') : ''), old);
    if (input === null) return;
    const name = input.trim().replace(/\s+/g, ' ').slice(0, 32);
    if (!name || name === old) return;
    if (session.players.some(x => x.id !== id && x.name.toLowerCase() === name.toLowerCase())) { toast('Nama pemain sudah ada.'); return; }
    // Nama tim otomatis ("A / B") ikut diperbarui; nama tim buatan sendiri dibiarkan.
    const autoName = (tm) => (tm.playerIds || []).map(pid => playerName(session, pid)).join(' / ');
    const autoTeams = (session.teams || []).filter(tm => (tm.playerIds || []).includes(id) && tm.name === autoName(tm));
    p.name = name;
    autoTeams.forEach(tm => { tm.name = autoName(tm); });
    saveState(); render();
    toast(t('players.renamed', { old, name }));
  }

  // ---------- Pemain masuk di tengah sesi: ronde ini atau berikutnya ----------
  // Ronde yang sedang dimainkan, atau -1 kalau semua match-nya sudah selesai.
  function liveRoundIndex(session) {
    const last = session.rounds.length - 1;
    if (last < 0) return -1;
    let idx = last;
    if (isAmericanoFamily(session.format) || session.format === 'group-stage-ko') { // semua ronde dibuat di awal
      const scored = lastScoredRoundIndex(session);
      idx = scored < 0 ? 0 : (roundComplete(session.rounds[scored], session) ? scored + 1 : scored);
    }
    return idx <= last && !roundComplete(session.rounds[idx], session) ? idx : -1;
  }

  // Pilihan tempat untuk masuk di ronde berjalan: court kosong, atau menggantikan
  // pemain di match yang belum ada skornya. null = tidak bisa / tidak perlu ditanya.
  function joinPlan(session, ids) {
    if (usesTeams(session)) return null;
    const idx = liveRoundIndex(session);
    if (idx < 0) return null;
    const round = session.rounds[idx];
    if (round.matches.some(m => [...m.team1, ...m.team2].some(x => ids.includes(x)))) return null;
    const mixed = isMixedFormat(session.format);
    const gm = genderMapFor(session);
    if (mixed && ids.some(x => !gm.get(x))) return null;
    const partner = fixedPartnerMap(session);
    const counts = playCounts(session, idx + 1);
    const satBefore = new Set(idx > 0 ? (session.rounds[idx - 1].sitOutIds || []) : []);
    const nameOf = (x) => playerName(session, x);
    const options = [];
    // Court kosong: buat match baru bersama pemain yang sedang istirahat.
    if (round.matches.length < session.courts) {
      const pool = (round.sitOutIds || []).filter(x => !ids.includes(x) && playerById(session, x)?.active && !partner.get(x))
        .sort((a, b) => (counts.get(a) || 0) - (counts.get(b) || 0));
      const group = ids.slice();
      for (const x of pool) {
        if (group.length === 4) break;
        if (mixed && group.filter(y => gm.get(y) === gm.get(x)).length >= 2) continue;
        group.push(x);
      }
      if (group.length === 4 && (!mixed || quadIsPairable(gm, group))) {
        options.push({ key: 'new', kind: 'new', group, out: [], label: t('join.newMatch', { names: group.filter(x => !ids.includes(x)).map(nameOf).join(', ') }) });
      }
    }
    const swaps = [];
    for (const m of round.matches) {
      if (roundHasScores({ ...round, matches: [m] }, session)) continue;
      for (const side of ['team1', 'team2']) {
        const team = m[side] || [];
        if (ids.length === 2) {
          if (team.length !== 2 || team.some(x => partner.get(x) && !team.includes(partner.get(x)))) continue;
          if (mixed && !teamIsMixed(gm, ids)) continue;
          swaps.push({ m, side, out: team.slice() });
        } else {
          team.forEach(x => {
            if (partner.get(x) || (mixed && gm.get(x) !== gm.get(ids[0]))) return;
            swaps.push({ m, side, out: [x] });
          });
        }
      }
    }
    // Yang paling banyak main disarankan lebih dulu; yang baru istirahat paling akhir.
    const load = (o) => o.out.reduce((n, x) => n + (counts.get(x) || 0) - (satBefore.has(x) ? 0.5 : 0), 0);
    swaps.sort((a, b) => load(b) - load(a)).forEach(o => options.push({
      key: o.m.id + ':' + o.out.join(','), kind: 'swap', matchId: o.m.id, side: o.side, out: o.out,
      // Jumlah match sebelum ronde ini, supaya sama dengan yang sudah benar-benar dimainkan.
      label: t('join.option', { names: o.out.map(nameOf).join(' & '), n: o.out.map(x => Math.max(0, (counts.get(x) || 0) - 1)).join(' & ') })
    }));
    return options.length ? { idx, options } : null;
  }

  let joinPending = null;
  function openJoinModal(session, ids, plan) {
    joinPending = { sessionId: session.id, ids };
    const n = session.rounds[plan.idx].number;
    $('join-title').textContent = t('join.title', { name: ids.map(x => playerById(session, x).name).join(' & ') });
    $('join-desc').textContent = t('join.desc', { n });
    $('join-replace-label').textContent = t('join.replace');
    $('join-replace').innerHTML = plan.options.map(o => `<option value="${escapeHtml(o.key)}">${escapeHtml(o.label)}</option>`).join('');
    $('btn-join-this').textContent = t('join.this', { n });
    $('btn-join-next').textContent = t('join.next');
    $('btn-join-cancel').textContent = t('join.cancel');
    $('join-modal').classList.remove('hidden');
  }
  function closeJoinModal() { joinPending = null; $('join-modal').classList.add('hidden'); }

  function confirmJoin(mode) {
    const session = getSession();
    const pending = joinPending;
    if (!session || !pending || session.id !== pending.sessionId) { closeJoinModal(); return; }
    if (!requireOwner()) return;
    const ids = pending.ids.filter(x => playerById(session, x) && !playerById(session, x).active);
    if (!ids.length) { closeJoinModal(); return; }
    let option = null, plan = null;
    if (mode === 'this') {
      // Hitung ulang: skor bisa masuk dari HP lain selagi pertanyaan terbuka.
      const key = $('join-replace').value;
      plan = joinPlan(session, ids);
      option = plan?.options.find(o => o.key === key);
      if (!option) {
        toast(t('join.changed'));
        if (plan) openJoinModal(session, ids, plan); else closeJoinModal();
        return;
      }
    }
    closeJoinModal();
    activatePlayers(session, ids, option ? { idx: plan.idx, option } : null);
  }

  function activatePlayers(session, ids, join) {
    const live = usesTeams(session) ? -1 : liveRoundIndex(session);
    const players = ids.map(x => playerById(session, x));
    const names = players.map(p => p.name).join(' & ');
    const now = presenceRound(session);
    for (const p of players) {
      p.active = true;
      markBack(p, now);
    }
    const firstRound = join ? join.idx : (live >= 0 ? live + 1 : lastScoredRoundIndex(session) + 1);
    // Salah tekan, keluar sebentar, atau telat 1 ronde saja: tanda terlambat dicabut.
    players.forEach(p => clearLateIfShort(session, p, firstRound));
    players.forEach(p => setLateCredit(session, p, firstRound));
    let msg = t('join.doneNext', { name: names });
    if (join) {
      const round = session.rounds[join.idx], o = join.option;
      const sit = new Set(round.sitOutIds || []);
      if (o.kind === 'new') {
        const mixed = isMixedFormat(session.format);
        // Mexicano memasangkan menurut peringkat, jadi urutkan dulu menurut klasemen.
        const rank = isMexicanoFamily(session.format) ? new Map(computeStandings(session).map((x, i) => [x.id, i])) : null;
        const four = rank ? o.group.slice().sort((a, b) => (rank.get(a) ?? 999) - (rank.get(b) ?? 999)) : o.group;
        const g = splitFourForMatch(four, pairHistory(session), activeFixedPairs(session), session.format, mixed ? genderMapFor(session) : null, mexicanoPairingFor(session));
        const used = new Set(round.matches.map(m => m.court));
        let court = 1; while (used.has(court)) court++;
        round.matches.push({ id: uid(), court, team1: [g[0], g[1]], team2: [g[2], g[3]], score1: '', score2: '' });
        round.matches.sort((a, b) => a.court - b.court);
        o.group.forEach(x => sit.delete(x));
      } else {
        const m = round.matches.find(x => x.id === o.matchId);
        o.out.forEach((x, i) => { m[o.side][m[o.side].indexOf(x)] = ids[i]; sit.add(x); });
        ids.forEach(x => sit.delete(x));
      }
      round.sitOutIds = [...sit];
      const outNames = o.out.map(x => playerName(session, x)).join(' & ');
      msg = t('join.doneThis', { name: names, n: round.number, out: outNames ? t('join.doneOut', { names: outNames }) : '' });
    }
    // Ronde yang sedang dimainkan tidak diacak; hanya ronde kosong sesudahnya.
    const rebuilt = rebuildUpcomingRounds(session);
    saveState(); render();
    toast(msg + (rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''));
  }

  // Format tim: yang dijadwalkan adalah tim, jadi istirahat/aktif berlaku untuk kedua
  // pemainnya. Dulu hanya pemainnya yang ditandai dan timnya tetap terus dijadwalkan.
  function teamOfPlayer(session, id) {
    return usesTeams(session) ? (session.teams || []).find(tm => (tm.playerIds || []).includes(id)) || null : null;
  }
  function setTeamActive(session, team, active) {
    const now = presenceRound(session);
    if (active) markBack(team, now); else team.awayFrom = now;
    team.active = active;
    team.playerIds.forEach(pid => { const pp = playerById(session, pid); if (pp) pp.active = active; });
  }
  function teamRestProblem(session, team) {
    if (session.format === 'knockout' || session.stage === 'knockout') {
      return 'Bagan knockout sudah berjalan. Kalau tim ini mundur, isi skor supaya lawannya menang (WO). Kalau orangnya diganti, pakai Ganti Nama.';
    }
    const left = activeTeams(session).filter(tm => tm.id !== team.id);
    if (left.length < 2) return 'Minimal 2 tim aktif harus tetap ada.';
    const group = (session.groups || []).find(g => (g.teamIds || []).includes(team.id));
    if (group && left.filter(tm => group.teamIds.includes(tm.id)).length < 2) return `${group.name} harus tetap punya minimal 2 tim aktif.`;
    return '';
  }
  // Match ronde ini yang belum ada skornya: diisi tim yang sedang istirahat (satu pool
  // untuk fase grup), kalau tidak ada match-nya dibatalkan.
  function releaseTeamFromCurrentRound(session, team) {
    const none = { changed: 0, cancelled: 0 };
    const idx = liveRoundIndex(session);
    const round = session.rounds[idx];
    const m = round?.matches.find(x => x.team1Id === team.id || x.team2Id === team.id);
    if (!m || roundHasScores({ ...round, matches: [m] }, session)) return none;
    const busy = new Set(round.matches.flatMap(x => [x.team1Id, x.team2Id]));
    const group = (session.groups || []).find(g => g.id === m.groupId);
    const played = (tid) => session.rounds.slice(0, idx).reduce((n, r) => n + r.matches.filter(x => x.team1Id === tid || x.team2Id === tid).length, 0);
    const sub = activeTeams(session).map(tm => tm.id)
      .filter(tid => !busy.has(tid) && (!m.groupId || (group?.teamIds || []).includes(tid)))
      .sort((a, b) => played(a) - played(b))[0];
    const sit = new Set(round.sitOutIds || []);
    sit.delete(team.id);
    if (sub) {
      if (m.team1Id === team.id) m.team1Id = sub; else m.team2Id = sub;
      sit.delete(sub);
      round.sitOutIds = [...sit];
      return { changed: 1, cancelled: 0 };
    }
    sit.add(m.team1Id === team.id ? m.team2Id : m.team1Id);
    round.sitOutIds = [...sit];
    round.matches = round.matches.filter(x => x !== m);
    if (!round.matches.length) {
      const nextRounds = session.rounds.splice(idx + 1);
      session.rounds.length = idx;
      if (generateNextRound(session, { silent: true, keepView: true })) session.rounds[idx].number = round.number;
      session.rounds.push(...nextRounds);
    }
    return { changed: 0, cancelled: 1 };
  }
  function restTeam(session, team) {
    const problem = teamRestProblem(session, team);
    if (problem) { toast(problem); return; }
    const openFrom = firstOpenRound(session);
    setTeamActive(session, team, false);
    const released = releaseTeamFromCurrentRound(session, team);
    const rebuilt = rebuildRoundsFrom(session, openFrom);
    saveState(); render();
    toast(`Tim ${entityName(session, team.id)} diistirahatkan.${released.changed ? ' Posisinya di ronde ini diganti tim yang istirahat.' : ''}${released.cancelled ? ' Match-nya di ronde ini dibatalkan.' : ''}${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
  }

  function togglePlayer(id) {
    const session = getSession();
    if (!requireOwner()) return;
    const p = playerById(session, id);
    if (!p) return;
    const team = teamOfPlayer(session, id);
    if (team) {
      if (p.active) { restTeam(session, team); return; }
      setTeamActive(session, team, true);
      const rebuilt = rebuildUpcomingRounds(session);
      saveState(); render();
      toast(`Tim ${entityName(session, team.id)} aktif lagi mulai ronde berikutnya.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
      return;
    }
    const mateId = fixedPartnerMap(session).get(id);
    const mate = mateId ? playerById(session, mateId) : null;
    if (p.active) {
      const ids = [id, ...(mate && mate.active ? [mate.id] : [])];
      if (activePlayers(session).length - ids.length < 4) { toast('Minimal 4 pemain aktif harus tetap ada.'); return; }
      const standingsBefore = computeStandings(session);
      const markedLate = [];
      const liveIdx = liveRoundIndex(session);
      const restFrom = liveIdx >= 0 ? liveIdx : lastScoredRoundIndex(session) + 1;
      ids.forEach(pid => {
        const pp = playerById(session, pid);
        pp.active = false;
        pp.awayFrom = restFrom;
        if (lateRuleOn(session)) {
          const played = standingsBefore.find(s => s.id === pid)?.played || 0;
          if (played === 0 && !pp.lateArrived) {
            pp.lateArrived = true;
            pp.lateFrom = restFrom;
            markedLate.push(pp.name);
          }
        }
      });
      const openFrom = firstOpenRound(session); // sebelum match batal mengubah ronde berjalan
      const released = releasePlayersFromCurrentRound(session, ids);
      const rebuilt = rebuildRoundsFrom(session, openFrom);
      toast(`${ids.map(pid => playerById(session, pid).name).join(' & ')} diistirahatkan${markedLate.length ? ' & ditandai terlambat (dicabut otomatis kalau hanya terlewat 1 ronde)' : ''}.${releaseText(released)}${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
    } else {
      const ids = [id, ...(mate && !mate.active ? [mate.id] : [])];
      const plan = joinPlan(session, ids);
      if (plan) { openJoinModal(session, ids, plan); return; }
      activatePlayers(session, ids, null);
      return;
    }
    saveState(); render();
  }

  function removePlayer(id) {
    const session = getSession();
    if (!requireOwner()) return;
    const p = playerById(session, id);
    if (!p) return;
    const team = teamOfPlayer(session, id);
    if (team) {
      // Hasil match tersimpan atas nama tim, jadi satu orang tidak bisa dicabut sendiri.
      if (!p.active) { toast(`Tim ${entityName(session, team.id)} sudah tidak dijadwalkan. Namanya tetap ada supaya hasil match-nya tersimpan.`); return; }
      const problem = teamRestProblem(session, team);
      if (problem) { toast(problem); return; }
      if (confirm(`${p.name} satu tim di ${entityName(session, team.id)}. Berhentikan tim ini? Tim tidak dijadwalkan lagi dan hasil match yang sudah ada tetap tersimpan. Kalau orangnya diganti, pilih Batal lalu pakai Ganti Nama.`)) restTeam(session, team);
      return;
    }
    const inRound = session.rounds.some(r => r.matches.some(m => { const x = matchTeamIds(m); return x.t1.includes(id) || x.t2.includes(id); }) || (r.sitOutIds||[]).includes(id));
    const msg = inRound
      ? `${p.name} sudah tercatat di sesi ini. Hapus dari daftar pemain? Riwayat skor di ronde yang sudah selesai tetap tersimpan.`
      : `Hapus ${p.name} dari sesi?`;
    if (p.active && !usesTeams(session) && session.rounds.length && activePlayers(session).length <= 4) { toast('Minimal 4 pemain aktif harus tetap ada.'); return; }
    if (!confirm(msg)) return;
    session.fixedPairs = getFixedPairs(session).filter(pair => !(pair.playerIds || []).includes(id));
    p.active = false;
    const openFrom = firstOpenRound(session); // sebelum match batal mengubah ronde berjalan
    const released = releasePlayersFromCurrentRound(session, [id]);
    session.players = session.players.filter(x => x.id !== id);
    session.formerPlayers = { ...(session.formerPlayers || {}), [id]: p.name };
    const rebuilt = usesTeams(session) ? 0 : rebuildRoundsFrom(session, openFrom);
    saveState(); render();
    toast(`${p.name} dihapus.${releaseText(released)}${rebuilt ? ` ${rebuilt} ronde kosong disusun ulang.` : ''}`);
  }

  function deleteRound(idx) {
    const session = getSession();
    if (!session || !requireOwner()) return;
    if (!Array.isArray(session.rounds) || !session.rounds[idx]) return;
    if (!isAmericanoFamily(session.format) && session.rounds.length === 1) {
      toast('Ronde terakhir tidak bisa dihapus. Gunakan Selesai Pertandingan.');
      return;
    }
    const round = session.rounds[idx];
    const isKo = (r) => !!r.matches?.some(m => m.bracketMatchId);
    if (idx < session.rounds.length - 1 && isKo(session.rounds[session.rounds.length - 1])) {
      toast('Babak knockout sesudahnya memakai hasil ronde ini. Hapus dari ronde terakhir dulu.');
      return;
    }
    const scored = Array.isArray(round.matches) && roundHasScores(round, session);
    const msg = scored
      ? `Ronde ${round.number} sudah punya skor. Hapus ronde ini? Skor dan leaderboard akan dihitung ulang.`
      : `Hapus Ronde ${round.number}?`;
    if (!confirm(msg)) return;
    const live = liveRoundIndex(session);
    session.rounds.splice(idx, 1);
    session.rounds.forEach((r, i) => { r.number = i + 1; });
    if (session.format === 'group-stage-ko' && session.stage === 'knockout' && !session.rounds.some(isKo)) resetToGroupStage(session);
    // Jatah main berubah: ronde kosong sesudahnya disusun ulang. Kalau yang dihapus ronde
    // lama, ronde yang sedang dimainkan tidak diacak.
    const rebuilt = rebuildRoundsFrom(session, Math.max(idx, live, lastScoredRoundIndex(session) + 1));
    state.ui.viewingRound = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
    saveState(); render();
    toast(`Ronde dihapus. Sisa ${session.rounds.length} ronde. Leaderboard dihitung ulang.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
  }

  async function finishSession() {
    const session = getSession();
    if (!session || !requireOwner()) return;
    const played = (session.rounds || []).reduce((n, r) => n + (r.matches || []).filter(m => isMatchComplete(m, session, r)).length, 0);
    const msg = played
      ? `Selesaikan "${session.name}"?\n\n${played} match selesai akan disimpan ke riwayat. Leaderboard dihitung dari match yang selesai saja, lalu sesi dikosongkan.`
      : `Belum ada skor. Tetap selesaikan "${session.name}" dan simpan ke riwayat?`;
    if (!confirm(msg)) return;
    session.finishedAt = Date.now();
    if (!await archiveCurrentSession({ silent: true, force: true })) return;
    pushSession({ full: true }); // beri tahu HP lain lewat sesi bersama bahwa pertandingan selesai
    resetSession({ skipConfirm: true, skipArchive: true });
    toast(t('session.finished'));
  }

  function resetSession(opts = {}) {
    const session = getSession();
    if (session && !isSessionOwner(session)) { toast('Hanya host utama yang bisa memulai sesi baru.'); return; }
    if (!opts.skipConfirm && !confirm(t('session.newConfirm'))) return;
    const endedId = session?.sharedId;
    if (!opts.skipArchive && sessionHasScores(session)) archiveCurrentSession({ silent: true });
    if (endedId && sync.db && currentUser) {
      sync.db.ref('users/' + currentUser.uid + '/sessions/' + endedId).remove().catch(() => {});
      mySessions = mySessions.filter(x => x.id !== endedId);
    }
    if (sync.ref) { sync.ref.off(); sync.ref = null; }
    sync.sessionId = null;
    history.replaceState(null, '', location.pathname + location.search);
    const spin = state.spin;
    state = defaultState();
    state.spin = spin;
    resetSetupDraft();
    saveState(); render();
  }

  // Peserta yang masuk lewat link shared tidak boleh terjebak di layar
  // pertandingan. Tombol ini melepas sesi shared dan kembali ke home tanpa
  // menghapus data pertandingan milik host.
  function leaveSharedSession() {
    const session = getSession();
    if (!session) { render(); return; }
    if (isSessionOwner(session)) {
      toast('Host tidak perlu keluar. Gunakan Sesi Baru untuk mengakhiri pertandingan.');
      return;
    }
    if (!confirm(t('session.leaveConfirm'))) return;
    if (isLinkEditor(session) && sync.db && currentUser) {
      // Cabut grant milik perangkat ini; link tetap bisa dipakai co-host lain.
      sync.db.ref('sessionGrants/' + session.sharedId + '/' + currentUser.uid).remove().catch(() => {});
    }
    clearEditorState();
    if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
    sync.sessionId = null;
    state.session = null;
    state._sharedGuest = false;
    state.ui = defaultState().ui;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    history.replaceState(null, '', location.pathname + location.search);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('Kamu sudah keluar dari pertandingan dan kembali ke home.');
  }

  function openSyncWarning() {
    const modal = $('sync-warning-modal');
    if (modal) modal.classList.remove('hidden');
  }
  function closeSyncWarning() {
    const modal = $('sync-warning-modal');
    if (modal) modal.classList.add('hidden');
  }
  function maybeShowSyncWarning() {
    if (currentUser || !getSyncConfig()) return;
    try { if (localStorage.getItem('bergedel-sync-warning-seen-v25') === '1') return; } catch {}
    try { localStorage.setItem('bergedel-sync-warning-seen-v25', '1'); } catch {}
    openSyncWarning();
  }

  function bindEvents() {
    try {
    $('btn-lang-toggle').addEventListener('click', () => setLang(currentLang === 'id' ? 'en' : 'id'));
    const syncWarnClose = $('btn-close-sync-warning');
    if (syncWarnClose) syncWarnClose.addEventListener('click', closeSyncWarning);
    const syncWarnLater = $('btn-sync-warning-later');
    if (syncWarnLater) syncWarnLater.addEventListener('click', closeSyncWarning);
    const syncWarnLogin = $('btn-sync-warning-login');
    if (syncWarnLogin) syncWarnLogin.addEventListener('click', () => { closeSyncWarning(); openAuthModal(); });
    const syncWarnModal = $('sync-warning-modal');
    if (syncWarnModal) syncWarnModal.addEventListener('click', (e) => { if (e.target.id === 'sync-warning-modal') closeSyncWarning(); });
    const famEl = $('session-format-family');
    if (famEl) famEl.addEventListener('change', () => { syncFormatOptions(); renderFormatNote(); syncFormatUI(); renderSetupPairs(); });
    $('session-format').addEventListener('change', () => { renderFormatNote(); syncFormatUI(); renderSetupPairs(); });
    const groupCountEl = $('session-group-count');
    if (groupCountEl) groupCountEl.addEventListener('input', () => renderSetupPairs());
    const pairListEl = $('setup-pair-list');
    if (pairListEl) pairListEl.addEventListener('change', onSetupPairPoolChange);
    $('session-score-mode').addEventListener('change', syncScoreModeUI);
    $('session-ranking-mode').addEventListener('change', syncRankingModeUI);
    $('session-tennis-type').addEventListener('change', updateTennisTargetUI);
    $('session-tennis-target').addEventListener('input', updateTennisTargetUI);
    $('session-tennis-target').addEventListener('change', () => {
      $('session-tennis-target').value = String(clampInt($('session-tennis-target').value, TENNIS_MIN, TENNIS_MAX, 5));
      updateTennisTargetUI();
    });
    $('btn-add-player').addEventListener('click', addSetupPlayer);
    $('player-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSetupPlayer(); } });
    $('btn-import-reclub').addEventListener('click', importReClubNames);
    $('reclub-url-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); importReClubNames(); } });
    $('setup-player-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-remove');
      if (btn) removeSetupPlayer(Number(btn.dataset.idx));
    });
    $('setup-player-list').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-setup-gender]');
      if (!sel) return;
      const name = getSetupPlayers()[Number(sel.dataset.setupGender)];
      if (!name) return;
      setSetupGender(name, sel.value);
      renderSetupPlayers();
      saveState();
    });
    $('btn-add-setup-pair').addEventListener('click', addSetupPair);
    $('setup-pair-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-setup-pair]');
      if (btn) removeSetupPair(Number(btn.dataset.removeSetupPair));
    });
    $('btn-start-session').addEventListener('click', startSession);
    $('session-courts').addEventListener('input', renderSetupCourtNames);
    $('session-courts').addEventListener('change', renderSetupCourtNames);
    $('setup-court-names').addEventListener('input', () => { state._courtNames = readCourtNameInputs($('setup-court-names')); });
    $('btn-edit-court-names').addEventListener('click', () => {
      const session = getSession();
      renderCourtNameModal(session?.courts, session?.courtNames || []);
      $('court-modal').classList.remove('hidden');
    });
    $('session-court-count-input').addEventListener('change', () => {
      const names = readCourtNameInputs($('court-name-inputs'));
      renderCourtNameModal(Number($('session-court-count-input').value), names);
    });
    $('btn-close-court').addEventListener('click', () => $('court-modal').classList.add('hidden'));
    $('court-modal').addEventListener('click', (e) => { if (e.target.id === 'court-modal') $('court-modal').classList.add('hidden'); });
    $('btn-save-court-names').addEventListener('click', saveCourtSettings);

    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => { state.ui.tab = tab.dataset.tab; saveLocal(); render(); });
    });

    $('round-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-round-idx]');
      if (!btn) return;
      state.ui.viewingRound = Number(btn.dataset.roundIdx);
      state.ui.swapOpen = null;
      state.ui.swapPlayer = null;
      saveLocal();
      renderMatches(getSession());
    });
    ['matches-container', 'all-rounds-container'].forEach(id => {
      const el = $(id);
      el.addEventListener('input', onScoreInput);
      el.addEventListener('change', onScoreDone);
      el.addEventListener('click', onMatchesClick);
      // Skor langsung tertapis semua saat disentuh, jadi angka lama tidak
      // menghalangi ketikan pertama.
      const selectOnFocus = (e) => {
        const input = e.target.closest?.('.score-input');
        if (!input) return;
        // Browser menaruh kursor di ujung setelah focus; pilih lagi segera
        // setelah event supaya Tab/klik selalu mengganti angka lama, bukan menyisip.
        setTimeout(() => { if (document.activeElement === input) input.select(); }, 0);
      };
      el.addEventListener('focus', selectOnFocus, true);
      el.addEventListener('focusin', selectOnFocus);
      el.addEventListener('click', (e) => { if (e.target.classList?.contains('score-input')) e.target.select(); });
    });
    $('btn-next-round').addEventListener('click', nextRound);
    $('btn-prev-round').addEventListener('click', prevRound);
    $('btn-last-round')?.addEventListener('click', lastRound);
    $('btn-keep-awake')?.addEventListener('click', () => wakeLockManager.toggle());
    $('btn-stage-scoring')?.addEventListener('click', openStageScoring);
    $('btn-save-stage-scoring')?.addEventListener('click', saveStageScoring);
    $('btn-close-stage-scoring')?.addEventListener('click', () => $('stage-scoring-modal').classList.add('hidden'));
    $('stage-scoring-list')?.addEventListener('change', (e) => { const row = e.target.closest('.stage-row'); if (row) syncStageRow(row); });
    $('btn-add-round').addEventListener('click', addRound);
    $('btn-archive-session').addEventListener('click', () => archiveCurrentSession());
    $('btn-finish-session').addEventListener('click', finishSession);
    $('all-rounds-container').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-round]');
      if (btn) deleteRound(Number(btn.dataset.deleteRound));
    });

    $('btn-add-session-player').addEventListener('click', addSessionPlayer);
    $('session-player-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSessionPlayer(); } });
    $('session-player-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'toggle-player') togglePlayer(id);
      if (action === 'rename-player') renamePlayer(id);
      if (action === 'clear-late') clearLatePlayer(id);
      if (action === 'remove-player') removePlayer(id);
    });
    $('session-player-list').addEventListener('change', (e) => {
      const sel = e.target.closest('[data-session-gender]');
      if (!sel || !requireOwner()) return;
      const session = getSession();
      const p = playerById(session, sel.dataset.sessionGender);
      if (!p) return;
      p.gender = normalizeGender(sel.value);
      if (isMixedFormat(session.format)) rebuildUpcomingRounds(session);
      saveState();
      render();
    });
    $('btn-join-this').addEventListener('click', () => confirmJoin('this'));
    $('btn-join-next').addEventListener('click', () => confirmJoin('next'));
    $('btn-join-cancel').addEventListener('click', closeJoinModal);
    $('join-modal').addEventListener('click', (e) => { if (e.target.id === 'join-modal') closeJoinModal(); });
    $('btn-add-pair').addEventListener('click', addSessionPair);
    $('fixed-pair-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action="remove-pair"]');
      if (btn) removeSessionPair(btn.dataset.id);
    });
    $('btn-add-co-host').addEventListener('click', addCoHost);
    $('co-host-email').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addCoHost(); } });
    $('co-host-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-co-remove]');
      if (btn) removeCoHost(Number(btn.dataset.coRemove));
    });

    $('btn-reset-session').addEventListener('click', () => {
      resetSession();
      if (!getSession()) { state.ui.homeTab = 'create'; saveState(); render(); window.scrollTo(0, 0); }
    });
    $('btn-exit-shared').addEventListener('click', leaveSharedSession);
    const btnLeaveSession = $('btn-leave-session');
    if (btnLeaveSession) btnLeaveSession.addEventListener('click', leaveSharedSession);

    $('btn-home-login').addEventListener('click', openAuthModal);
    $('btn-home-history').addEventListener('click', openHomeHistory);
    $('home-dashboard').addEventListener('click', (e) => {
      const login = e.target.closest('[data-home-action="login"]');
      if (login) { openAuthModal(); return; }
      const historyBtn = e.target.closest('[data-home-history-open]');
      if (historyBtn) openHistory(historyBtn.dataset.homeHistoryOpen);
    });

    ['btn-spin-open', 'btn-spin-auth'].forEach(id => $(id).addEventListener('click', () => {
      $('account-modal').classList.add('hidden');
      $('auth-modal').classList.add('hidden');
      state.ui.spinOpen = true; saveLocal(); render();
      window.scrollTo(0, 0);
    }));
    $('btn-spin-back').addEventListener('click', () => { state.ui.spinOpen = false; saveLocal(); render(); });
    $('btn-add-spin-name').addEventListener('click', addSpinName);
    $('spin-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSpinName(); } });
    $('spin-name-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spin-remove]');
      if (btn) removeSpinName(Number(btn.dataset.spinRemove));
    });
    $('btn-spin-clear').addEventListener('click', clearSpinNames);
    $('spin-history').addEventListener('click', (e) => {
      if (e.target.closest('[data-action="clear-history"]')) { state.spin.history = []; saveSpin(); renderSpin(); }
    });
    $('btn-spin').addEventListener('click', spinWheel);

    $('btn-account').addEventListener('click', () => {
      if (isSignedInUser()) {
        renderAccountUI();
        accountStatus('');
        toggleAccountForm('');
        $('account-modal').classList.remove('hidden');
      } else openAuthModal();
    });
    $('btn-close-auth').addEventListener('click', () => $('auth-modal').classList.add('hidden'));
    $('auth-modal').addEventListener('click', (e) => { if (e.target.id === 'auth-modal') $('auth-modal').classList.add('hidden'); });
    $('btn-login').addEventListener('click', () => doLogin(false));
    $('btn-register').addEventListener('click', () => doLogin(true));
    $('btn-google').addEventListener('click', doGoogleLogin);
    $('auth-remember')?.addEventListener('change', () => { applyAuthPersistence().catch(() => {}); });
    $('auth-password').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doLogin(false); } });
    $('btn-close-account').addEventListener('click', () => $('account-modal').classList.add('hidden'));
    $('account-modal').addEventListener('click', (e) => { if (e.target.id === 'account-modal') $('account-modal').classList.add('hidden'); });
    const btnSaveDisplayName = $('btn-save-display-name');
    if (btnSaveDisplayName) btnSaveDisplayName.addEventListener('click', saveDisplayName);
    $('btn-account-name').addEventListener('click', () => toggleAccountForm('name'));
    $('btn-account-password').addEventListener('click', () => toggleAccountForm('password'));
    $('btn-save-password').addEventListener('click', changePassword);
    $('account-password-repeat').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); changePassword(); } });
    $('btn-reset-password').addEventListener('click', sendPasswordReset);
    const accountNameInput = $('account-display-name');
    if (accountNameInput) accountNameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); saveDisplayName(); } });
    $('btn-history').addEventListener('click', openHomeHistory);
    $('btn-close-library').addEventListener('click', () => $('library-modal').classList.add('hidden'));
    $('library-modal').addEventListener('click', (e) => { if (e.target.id === 'library-modal') $('library-modal').classList.add('hidden'); });
    $('btn-refresh-sessions').addEventListener('click', () => { accountStatus('Memuat ulang...'); subscribeMySessions(); subscribeHistory(); renderMySessions(); renderHistoryList(); accountStatus('Daftar sesi & riwayat dimuat ulang.'); });
    $('btn-logout').addEventListener('click', doLogout);
    $('my-session-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-my-action]');
      if (!btn) return;
      if (btn.dataset.myAction === 'open') openMySession(btn.dataset.myId);
      if (btn.dataset.myAction === 'delete') deleteMySession(btn.dataset.myId);
    });
    document.querySelectorAll('.account-tab').forEach(tab => tab.addEventListener('click', () => {
      document.querySelectorAll('.account-tab').forEach(t => t.classList.toggle('active', t === tab));
      const isHistory = tab.dataset.accountTab === 'history';
      $('account-tab-sessions').classList.toggle('hidden', isHistory);
      $('account-tab-history').classList.toggle('hidden', !isHistory);
    }));
    $('history-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-history-action]');
      if (!btn) return;
      if (btn.dataset.historyAction === 'open') openHistory(btn.dataset.historyId);
      if (btn.dataset.historyAction === 'delete') deleteHistory(btn.dataset.historyId);
    });
    document.querySelectorAll('.history-tab').forEach(tab => tab.addEventListener('click', () => setHistoryTab(tab.dataset.historyTab)));
    $('btn-close-history').addEventListener('click', closeHistoryDetail);
    $('history-modal').addEventListener('click', (e) => { if (e.target.id === 'history-modal') closeHistoryDetail(); });

    bindMobileChrome();
    [['leaderboard-body', 'live'], ['history-leaderboard-body', 'history']].forEach(([id, source]) => $(id).addEventListener('click', (e) => {
      const link = e.target.closest('tr')?.querySelector('[data-player-matches]');
      if (link) openPlayerMatches(source, link.dataset.playerMatches);
    }));
    $('btn-close-player-matches').addEventListener('click', closePlayerMatches);
    $('pm-pairs').addEventListener('click', (e) => { const btn = e.target.closest('[data-pm-pairs]'); if (btn) setPairDetail(btn.dataset.pmPairs); });
    $('btn-close-pm-pairs').addEventListener('click', () => setPairDetail(null));
    $('pm-pairs-modal').addEventListener('click', (e) => { if (e.target.id === 'pm-pairs-modal') setPairDetail(null); });
    $('player-matches-modal').addEventListener('click', (e) => { if (e.target.id === 'player-matches-modal') closePlayerMatches(); });
    $('btn-rebuild-empty')?.addEventListener('click', rebuildEmptyRoundsAction);
    $('btn-share-link').addEventListener('click', copyShareLink);
    const btnShareMatch = $('btn-share-match');
    if (btnShareMatch) btnShareMatch.addEventListener('click', copyShareLink);
    const btnShareEdit = $('btn-share-edit');
    if (btnShareEdit) btnShareEdit.addEventListener('click', openEditQr);
    const btnShareEditCohost = $('btn-share-edit-cohost');
    if (btnShareEditCohost) btnShareEditCohost.addEventListener('click', openEditQr);
    $('btn-qr-copy').addEventListener('click', copyEditLink);
    $('btn-close-qr').addEventListener('click', closeEditQr);
    $('qr-modal').addEventListener('click', (e) => { if (e.target.id === 'qr-modal') closeEditQr(); });
    } catch (e) { console.error('bindEvents', e); }
  }

  // ---------- Init ----------
  state.spin = loadSpin();
  myHistory = loadHistoryCache();
  setSetupPlayers(state._setupPlayers || []);
  setSetupGenders(state._setupGenders || {});
  bindEvents();
  applyStaticI18n();
  const versionEl = $('app-version');
  if (versionEl) versionEl.textContent = `Bergedel Score ${APP_VERSION}`;
  const hashId = getHashSessionId();
  const hashEditKey = getHashEditKey();
  if (hashId && hashEditKey) sync.pendingEditKey = hashEditKey;
  // Kalau perangkat ini sebelumnya hanya ikut lewat link shared, jangan
  // buka ulang sesi host secara otomatis saat pengguna kembali ke URL utama.
  if (!hashId && state._sharedGuest) {
    state.session = null;
    state._sharedGuest = false;
    state.ui = defaultState().ui;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
  const hasCfg = !!getSyncConfig();
  if (hasCfg) initFirebaseIfConfigured();
  if (hashId && sync.enabled) {
    subscribeSession(hashId);
  } else if (hashId && !hasCfg) {
    syncStatus('Link sesi terdeteksi. Menghubungkan ulang otomatis...');
    if (initFirebaseIfConfigured()) subscribeSession(hashId);
  } else if (sync.enabled && state.session?.sharedId && !state._sharedGuest) {
    setSharedSessionId(state.session.sharedId);
    subscribeSession(state.session.sharedId);
  }
  render();
  renderAccountUI();
  syncFormatFamilyFromFormat($('session-format')?.value || 'americano');
  syncFormatOptions($('session-format')?.value || 'americano');
  syncFormatUI();
  renderFormatNote();
  syncRankingModeUI();
  startReclubAutoRefresh();
  window.__bs = { computeStandings, rankingGroups, compareStandings, headToHeadMiniTable, generateNextRound, partnerUnitsForRound, activeFixedPairs, getFixedPairs, parseReClubNuxt, parseReClubDom, parseReClubMarkdown, cleanReClubName, normalizeGender };
  Object.assign(window.__bs, { bracketPodiumText, poolStandings, isPoolSession, buildPoolGroups, createBracketV2, recomputeBracketV2, bracketV2Entries, startKnockoutFromGroups, computeScheduleStats, simulateSchedule, rebuildUnscoredRounds, scorePatchUpdates, koStageKeys, koStageKey, koStageName, applyStageScoring, roundScoring, bracketChampionName, wakeLockManager });

  // ---------- Installable app (PWA) ----------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // Versi di URL memaksa browser mengambil sw.js baru segera setelah deploy,
      // jadi pengguna tidak tertahan di cache versi sebelumnya.
      navigator.serviceWorker
        .register('./sw.js?v=30', { updateViaCache: 'none' })
        .catch(err => console.warn('Service worker gagal didaftarkan:', err));
    });
  }
  const btnInstall = $('btn-install');
  if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) btnInstall.classList.add('hidden');
  let deferredInstall = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    btnInstall.classList.remove('hidden');
  });
  btnInstall.addEventListener('click', async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt();
    try { await deferredInstall.userChoice; } catch {}
    deferredInstall = null;
    btnInstall.classList.add('hidden');
  });
})();










