(() => {
  'use strict';

  const STORAGE_KEY = 'bergedel-score-v1';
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
  const SPIN_MAX = 30;
  const WHEEL_COLORS = ['#d7ff3f', '#4ec4a0', '#f6c76b', '#7aa7ff', '#ff8fa3', '#b79cff'];
  const TENNIS_MIN = 1;
  const TENNIS_MAX = 7;
  const FORMATS = {
    americano: {
      label: 'Americano',
      note: 'Semua pemain berotasi partner dan lawan. Setiap pemain mengumpulkan poin dari skor timnya. Cocok untuk permainan sosial yang adil.'
    },
    mexicano: {
      label: 'Mexicano',
      note: 'Ronde 1 acak. Ronde berikutnya dipasangkan berdasarkan ranking: grup 4 pemain per court, dipasangkan 1&4 vs 2&3 agar lebih seimbang.'
    },
    king: {
      label: 'King of The Hill',
      note: 'Pemenang naik ke court lebih tinggi, yang kalah turun. Court 1 adalah court tertinggi. Partner diacak ulang tiap ronde.'
    }
  };

  const $ = (id) => document.getElementById(id);
  const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const clone = (obj) => JSON.parse(JSON.stringify(obj));
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  let state = loadState();
  let toastTimer;
  let wheelRotation = 0;
  let spinAnim = null;
  let spinning = false;
  let sync = { app: null, db: null, auth: null, authUnsub: null, personalRef: null, ref: null, sessionId: null, enabled: false, applyingRemote: false, ready: false };
  let currentUser = null;
  let mySessions = [];

  function emptySpin() { return { names: [], history: [] }; }

  function defaultState() {
    return {
      version: 1,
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
      return { ...defaultState(), ...parsed, ui: { ...defaultState().ui, ...(parsed.ui || {}) } };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    if (state.session && !state.session.sharedId && currentUser) {
      state.session.sharedId = 'me_' + currentUser.uid.slice(0, 6) + '_' + uid();
    }
    if (state.session && currentUser && !state.session.ownerUid) {
      state.session.ownerUid = currentUser.uid;
      state.session.ownerEmail = currentUser.email || currentUser.displayName || '';
    }
    if (state.session && !Array.isArray(state.session.coHosts)) state.session.coHosts = [];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    pushSession();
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
  function activePlayers(session = getSession()) { return session.players.filter(p => p.active); }
  function allPlayers(session = getSession()) { return session.players; }
  function playerById(session, id) { return session.players.find(p => p.id === id); }

  // ---------- Fixed Partner ----------
  function getFixedPairs(session) { return Array.isArray(session.fixedPairs) ? session.fixedPairs : []; }

  function getCoHosts(session) { return Array.isArray(session.coHosts) ? session.coHosts : []; }
  function isSessionOwner(session) {
    if (!currentUser || !session) return false;
    if (session.ownerUid) return session.ownerUid === currentUser.uid;
    return !session.ownerEmail;
  }
  function canManageCoHosts(session) { return isSessionOwner(session); }
  function isCoHost(session) {
    if (!currentUser || !session) return false;
    if (isSessionOwner(session)) return true;
    const email = (currentUser.email || '').trim().toLowerCase();
    return getCoHosts(session).some(c =>
      (c?.uid && c.uid === currentUser.uid) ||
      (c?.email && String(c.email).trim().toLowerCase() === email && !!email)
    );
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
    if (!session || session.format !== 'americano') return 0;
    return Math.max(0, Math.min(3, Number(session.winnerGap ?? 1) || 0));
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
  // → A&C dan B&D jadi partner di ronde yang ditentukan jedanya.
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
    const pairs = [];
    for (let i = 0; i + 1 < winners.length; i += 2) {
      const a = shuffle(winners[i]);
      const b = shuffle(winners[i + 1]);
      pairs.push([a[0], b[0]], [a[1], b[1]]);
    }
    if (winners.length % 2 === 1) pairs.push(winners[winners.length - 1].slice());
    return pairs;
  }

  function partnerUnitsForRound(session, targetIdx) {
    const activeIds = new Set(activePlayers(session).map(p => p.id));
    const fixed = activeFixedPairs(session);
    const fixedOwners = new Set(fixed.flat());
    const seen = new Set();
    const units = [];
    const add = pair => {
      if (!Array.isArray(pair) || pair.length !== 2) return;
      const [a, b] = pair;
      if (!activeIds.has(a) || !activeIds.has(b) || a === b) return;
      const key = [a, b].sort().join('|');
      if (seen.has(key)) return;
      seen.add(key);
      units.push([a, b]);
    };
    fixed.forEach(add);
    if (session.format === 'americano') {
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

  function initFirebaseIfConfigured() {
    const cfg = getSyncConfig();
    if (!cfg) { sync.enabled = false; sync.ready = false; syncStatus('Sync belum dikonfigurasi.'); return false; }
    if (!window.firebase) { syncStatus('Firebase SDK belum termuat.'); return false; }
    try {
      const cfgKey = JSON.stringify(cfg);
      if (sync.app && sync.cfgKey !== cfgKey) {
        try { if (sync.ref) sync.ref.off(); } catch {}
        try { if (sync.personalRef) sync.personalRef.off(); } catch {}
        try { if (sync.authUnsub) sync.authUnsub(); } catch {}
        try { sync.app.delete(); } catch {}
        sync.app = null; sync.db = null; sync.ref = null; sync.personalRef = null;
        sync.auth = null; sync.authUnsub = null;
        currentUser = null; mySessions = [];
      }
      if (!sync.app) {
        sync.app = firebase.initializeApp(cfg, 'bergedel-' + Date.now());
        sync.db = sync.app.database();
        sync.cfgKey = cfgKey;
        if (typeof firebase.auth === 'function') {
          sync.auth = sync.app.auth();
          sync.authUnsub = sync.auth.onAuthStateChanged((user) => {
            currentUser = user ? { uid: user.uid, email: user.email || '', displayName: user.displayName || '' } : null;
            mySessions = [];
            if (user) subscribeMySessions();
            else if (sync.personalRef) { try { sync.personalRef.off(); } catch {} sync.personalRef = null; }
            renderAccountUI();
            syncStatus(currentUser
              ? `Terhubung sebagai ${currentUser.email || currentUser.displayName}. Sesi tersimpan di akun ini.`
              : 'Terhubung ke Firebase. Sesi bisa dibagikan lewat link.');
            if (!$('account-modal').classList.contains('hidden')) renderMySessions();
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

  function setSharedSessionId(id) {
    sync.sessionId = id;
    if (state.session) state.session.sharedId = id;
    const newHash = sessionHashId(id);
    if (location.hash !== newHash) history.replaceState(null, '', newHash);
  }

  function pushSession() {
    if (!sync.enabled || !sync.ready || !sync.sessionId || sync.applyingRemote) return;
    if (!state.session) return;
    try {
      sync.db.ref('sessions/' + sync.sessionId).set({
        session: state.session,
        spin: state.spin,
        updatedAt: Date.now()
      });
    } catch (e) { console.error(e); }
  }

  function subscribeSession(id) {
    if (!initFirebaseIfConfigured()) return;
    if (sync.ref) { sync.ref.off(); sync.ref = null; }
    sync.sessionId = id;
    sync.ref = sync.db.ref('sessions/' + id);
    syncStatus('Menghubungkan sesi bersama...');
    sync.ref.on('value', (snap) => {
      const val = snap.val();
      if (!val || !val.session) {
        // if we have local session with same id, push it
        if (state.session && state.session.sharedId === id) pushSession();
        return;
      }
      sync.applyingRemote = true;
      try {
        state.session = val.session;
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
        syncStatus('Sync online belum aktif. Buka Sync Online untuk menghubungkan kembali.');
        $('sync-modal').classList.remove('hidden');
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
    try { await navigator.clipboard.writeText(link); $('sync-modal').classList.add('hidden'); toast('Link live disalin. Bagikan ke pemain lain.'); }
    catch { prompt('Salin link ini:', link); }
  }

  function disconnectSync() {
    if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
    if (sync.personalRef) { try { sync.personalRef.off(); } catch {} sync.personalRef = null; }
    if (sync.authUnsub) { try { sync.authUnsub(); } catch {} sync.authUnsub = null; }
    const app = sync.app;
    sync.enabled = false; sync.ready = false; sync.sessionId = null; sync.app = null;
    sync.db = null; sync.auth = null; sync.cfgKey = null;
    currentUser = null; mySessions = [];
    if (app) { try { app.delete(); } catch {} }
    setSyncConfig(null);
    renderAccountUI();
    syncStatus('Sync diputuskan.');
    toast('Sync online diputuskan.');
  }

  function pushPersonal() {
    if (!sync.db || !currentUser || !state.session || !state.session.sharedId) return;
    try {
      sync.db.ref('users/' + currentUser.uid + '/sessions/' + state.session.sharedId).set({
        session: state.session,
        spin: state.spin,
        updatedAt: Date.now()
      });
    } catch (e) { console.error(e); }
  }

  function pushPersonalSpin() {
    if (!sync.db || !currentUser || state.session) return;
    try { sync.db.ref('users/' + currentUser.uid + '/spin').set(state.spin); }
    catch (e) { console.error(e); }
  }

  function accountStatus(msg) { const el = $('account-status'); if (el) el.textContent = msg || ''; }
  function authError(e) {
    const messages = {
      'auth/invalid-email': 'Email tidak valid.',
      'auth/user-disabled': 'Akun ini dinonaktifkan.',
      'auth/user-not-found': 'Email belum terdaftar.',
      'auth/wrong-password': 'Password salah.',
      'auth/email-already-in-use': 'Email sudah terdaftar.',
      'auth/weak-password': 'Password minimal 6 karakter.',
      'auth/popup-closed-by-user': 'Jendela Google ditutup.',
      'auth/popup-blocked': 'Popup diblokir browser. Coba lagi atau izinkan popup.',
      'auth/operation-not-allowed': 'Metode login ini belum diaktifkan di Firebase Console.',
      'auth/network-request-failed': 'Gagal terhubung ke Firebase. Periksa internet.'
    };
    return messages[e?.code] || e?.message || 'Gagal memproses akun.';
  }

  function renderAccountUI() {
    const btn = $('btn-account');
    btn.textContent = currentUser ? (currentUser.email || currentUser.displayName || 'Akun').slice(0, 22) : 'Masuk';
    btn.title = currentUser ? 'Kelola akun dan sesi tersimpan' : 'Masuk atau daftar akun';
    const email = $('account-email');
    if (email) email.textContent = currentUser ? `Login sebagai ${currentUser.email || currentUser.displayName}` : '';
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
      if (!$('account-modal').classList.contains('hidden')) renderMySessions();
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

  async function openMySession(id) {
    if (!currentUser || !sync.db) return;
    accountStatus('Membuka sesi...');
    try {
      const snap = await sync.db.ref('users/' + currentUser.uid + '/sessions/' + id).once('value');
      const val = snap.val();
      if (!val?.session) { accountStatus('Sesi tidak ditemukan.'); return; }
      if (sync.ref) { try { sync.ref.off(); } catch {} sync.ref = null; }
      state.session = val.session;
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
      $('account-modal').classList.add('hidden');
      render();
      toast('Sesi dibuka dari akun.');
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

  function openAuthModal() {
    if (!getSyncConfig() || !sync.enabled) {
      syncStatus('Isi config Firebase dulu lewat tombol Sync Online sebelum membuat akun.');
      const cfg = getSyncConfig();
      $('sync-config-input').value = cfg ? JSON.stringify(cfg, null, 2) : '';
      $('sync-modal').classList.remove('hidden');
      return;
    }
    $('auth-status').textContent = currentUser ? `Sedang login sebagai ${currentUser.email || currentUser.displayName}.` : '';
    $('auth-modal').classList.remove('hidden');
  }

  async function doLogin(register) {
    if (!sync.auth) { $('auth-status').textContent = 'Firebase Auth belum siap.'; return; }
    const email = $('auth-email').value.trim();
    const password = $('auth-password').value;
    if (!email || !password) { $('auth-status').textContent = 'Email dan password wajib diisi.'; return; }
    $('auth-status').textContent = register ? 'Membuat akun...' : 'Masuk...';
    try {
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
    if (!sync.auth) return;
    try { await sync.auth.signOut(); toast('Berhasil keluar.'); }
    catch (e) { accountStatus('Gagal keluar: ' + (e.message || e)); }
  }

  // ---------- Setup ----------
  function renderFormatNote() {
    const fmt = $('session-format').value;
    $('format-note').textContent = FORMATS[fmt].note;
  }

  function syncScoreModeUI() {
    const mode = $('session-score-mode').value;
    $('field-points').classList.toggle('hidden', mode !== 'points');
    $('field-tennis').classList.toggle('hidden', mode !== 'tennis');
    updateTennisTargetUI();
  }

  function syncFormatUI() {
    const fmt = $('session-format').value;
    const showRounds = fmt === 'americano';
    $('field-americano-rounds').classList.toggle('hidden', !showRounds);
    $('field-winner-gap').classList.toggle('hidden', !showRounds);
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

  function renderCourtNameModal() {
    const session = getSession();
    const wrap = $('court-name-inputs');
    if (!session || !wrap) return;
    const values = Array.from({ length: session.courts }, (_, i) => session.courtNames?.[i] || '');
    wrap.innerHTML = courtNameInputs(values, true);
  }

  function saveCourtNames() {
    const session = getSession();
    if (!session) return;
    session.courtNames = readCourtNameInputs($('court-name-inputs'));
    saveState();
    render();
    $('court-modal').classList.add('hidden');
    toast('Nama court diperbarui.');
  }

  function getSetupPlayers() {
    return (state._setupPlayers || []);
  }
  function setSetupPlayers(players) {
    state._setupPlayers = players;
  }

  function renderSetupPlayers() {
    const list = getSetupPlayers();
    $('player-count').textContent = String(list.length);
    const wrap = $('setup-player-list');
    wrap.innerHTML = '';
    list.forEach((name, idx) => {
      const chip = document.createElement('div');
      chip.className = 'player-chip';
      chip.innerHTML = `<span>${escapeHtml(name)}</span><button class="chip-remove" data-idx="${idx}" title="Hapus">&times;</button>`;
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
    setSetupPlayers(list);
    input.value = '';
    input.focus();
    renderSetupPlayers();
  }

  function removeSetupPlayer(idx) {
    const list = getSetupPlayers();
    list.splice(idx, 1);
    setSetupPlayers(list);
    renderSetupPlayers();
  }

  function getSetupPairs() { return Array.isArray(state._setupPairs) ? state._setupPairs : []; }
  function setSetupPairs(pairs) { state._setupPairs = pairs; }

  function addSetupPair() {
    const a = $('setup-pair-a').value;
    const b = $('setup-pair-b').value;
    const names = getSetupPlayers();
    if (!a || !b || a === b) { toast('Pilih dua pemain berbeda.'); return; }
    if (!names.includes(a) || !names.includes(b)) { toast('Pemain belum terdaftar.'); return; }
    const pairs = getSetupPairs();
    if (pairs.some(p => p.includes(a) || p.includes(b))) { toast('Pemain sudah masuk pasangan lain.'); return; }
    pairs.push([a, b]);
    setSetupPairs(pairs);
    renderSetupPlayers();
    toast(`${a} + ${b} dikunci sebagai pasangan.`);
  }

  function removeSetupPair(idx) {
    const pairs = getSetupPairs();
    if (idx < 0 || idx >= pairs.length) return;
    pairs.splice(idx, 1);
    setSetupPairs(pairs);
    renderSetupPlayers();
  }

  function renderSetupPairs() {
    const names = getSetupPlayers();
    setSetupPairs(getSetupPairs().filter(p => Array.isArray(p) && p.length === 2 && names.includes(p[0]) && names.includes(p[1])));
    const pairs = getSetupPairs();
    $('setup-pair-count').textContent = String(pairs.length);
    const aSel = $('setup-pair-a'), bSel = $('setup-pair-b');
    const oldA = aSel.value, oldB = bSel.value;
    const options = names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    aSel.innerHTML = '<option value="">Pilih pemain A...</option>' + options;
    bSel.innerHTML = '<option value="">Pilih pemain B...</option>' + options;
    if (names.includes(oldA)) aSel.value = oldA;
    if (names.includes(oldB)) bSel.value = oldB;
    const list = $('setup-pair-list');
    list.innerHTML = '';
    pairs.forEach((p, idx) => {
      const chip = document.createElement('div');
      chip.className = 'pair-chip';
      chip.innerHTML = `<span>${escapeHtml(p[0])} + ${escapeHtml(p[1])}</span><button class="chip-remove" data-remove-setup-pair="${idx}" title="Lepas pasangan">&times;</button>`;
      list.appendChild(chip);
    });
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
      ? `Best of ${target} game — yang pertama menang ${Math.floor(target / 2) + 1} game.`
      : `Race to ${target} game — yang pertama capai ${target} game.`;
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
      ? `Best of ${target} game (menang ${Math.floor(target / 2) + 1})`
      : `Race to ${target} game`;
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
    const names = getSetupPlayers();
    if (names.length < 4) { toast('Minimal 4 pemain untuk mulai sesi.'); return; }

    const players = names.map(n => ({ id: uid(), name: n, active: true }));
    const nameToId = new Map(players.map(p => [p.name, p.id]));
    const fixedPairs = getSetupPairs()
      .map(p => ({ id: uid(), playerIds: [nameToId.get(p[0]), nameToId.get(p[1])] }))
      .filter(p => p.playerIds.every(Boolean));
    const session = {
      id: uid(),
      name,
      format,
      scoringMode,
      pointsPerMatch,
      tennisFormat,
      fixedPairs,
      courts,
      courtNames,
      winnerGap: format === 'americano' ? winnerGap : 0,
      plannedRounds: format === 'americano' ? roundsCount : null,
      players,
      rounds: [],
      ownerUid: currentUser?.uid || null,
      ownerEmail: currentUser ? (currentUser.email || currentUser.displayName || '') : '',
      coHosts: [],
      createdAt: Date.now()
    };
    state.session = session;
    state.ui.tab = 'matches';
    state.ui.viewingRound = 0;
    const initialRounds = format === 'americano' ? roundsCount : 1;
    for (let i = 0; i < initialRounds; i++) {
      if (!generateNextRound(session, { silent: true })) break;
    }
    if (sync.enabled && sync.ready) {
      const sid = session.sharedId || ('sess_' + uid());
      setSharedSessionId(sid);
      subscribeSession(sid);
    }
    saveState();
    render();
    toast(sync.sessionId ? 'Sesi dimulai & link sinkron siap dibagikan.' : 'Sesi dimulai!');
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
    const bestof = session.tennisFormat?.type === 'bestof';
    if (t.games1 >= tw && (bestof || t.games1 - t.games2 >= 1)) return 1;
    if (t.games2 >= tw && (bestof || t.games2 - t.games1 >= 1)) return 2;
    return 0;
  }

  function addTennisPoint(m, session, team) {
    const t = ensureTennisMatch(m);
    if (t.games1 + t.games2 >= tennisTotalGames(session)) return;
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

  function isMatchComplete(m, sessionOrPoints) {
    const session = typeof sessionOrPoints === 'object' ? sessionOrPoints : null;
    const scoringMode = session?.scoringMode || 'points';
    if (scoringMode === 'tennis') {
      const t = ensureTennisMatch(m);
      return (t.games1 + t.games2) > 0;
    }
    if (m.score1 === '' || m.score1 === null || m.score1 === undefined) return false;
    if (m.score2 === '' || m.score2 === null || m.score2 === undefined) return false;
    const s1 = Number(m.score1), s2 = Number(m.score2);
    if (!Number.isFinite(s1) || !Number.isFinite(s2)) return false;
    if (s1 < 0 || s2 < 0) return false;
    return (s1 + s2) > 0 || (s1 === 0 && s2 === 0);
  }

  function matchScores(m, session) {
    if ((session.scoringMode || 'points') === 'tennis') {
      const t = ensureTennisMatch(m);
      return { s1: t.games1, s2: t.games2 };
    }
    return { s1: Number(m.score1) || 0, s2: Number(m.score2) || 0 };
  }

  function computeStandings(session) {
    const stats = new Map();
    for (const p of session.players) {
      stats.set(p.id, { id: p.id, name: p.name, active: p.active, played: 0, wins: 0, draws: 0, losses: 0, pointsFor: 0, pointsAgainst: 0, diff: 0, comp: 0, points: 0 });
    }
    for (const round of session.rounds) {
      for (const m of round.matches) {
        if (!isMatchComplete(m, session)) continue;
        const { s1, s2 } = matchScores(m, session);
        const t1win = s1 > s2, draw = s1 === s2;
        for (const pid of m.team1) {
          const st = stats.get(pid); if (!st) continue;
          st.played++; st.pointsFor += s1; st.pointsAgainst += s2;
          if (draw) st.draws++; else if (t1win) st.wins++; else st.losses++;
        }
        for (const pid of m.team2) {
          const st = stats.get(pid); if (!st) continue;
          st.played++; st.pointsFor += s2; st.pointsAgainst += s1;
          if (draw) st.draws++; else if (!t1win) st.wins++; else st.losses++;
        }
      }
    }
    const all = [...stats.values()];
    const maxPlayed = all.reduce((m, st) => Math.max(m, st.played), 0);
    const totalPoints = all.reduce((sum, st) => sum + st.pointsFor, 0);
    const totalPlayed = all.reduce((sum, st) => sum + st.played, 0);
    const avgPoints = totalPlayed ? totalPoints / totalPlayed : 0;
    for (const st of all) {
      st.diff = st.pointsFor - st.pointsAgainst;
      st.comp = maxPlayed > st.played ? Math.round((maxPlayed - st.played) * avgPoints) : 0;
      st.points = st.pointsFor + st.comp;
    }
    return all.sort((a, b) =>
      b.points - a.points || b.diff - a.diff || b.wins - a.wins || a.name.localeCompare(b.name)
    );
  }

  function roundComplete(round, session) {
    return round.matches.length > 0 && round.matches.every(m => isMatchComplete(m, session));
  }

  function generateNextRound(session, opts = {}) {
    const roundNum = session.rounds.length + 1;
    const players = shuffle(activePlayers(session).map(p => p.id));
    if (players.length < 4) {
      if (!opts.silent) toast('Butuh minimal 4 pemain aktif.');
      return false;
    }

    let matches = [];
    let sitOutIds = [];

    if (session.format === 'americano') {
      ({ matches, sitOutIds } = generateAmericano(session, players));
    } else if (session.format === 'mexicano') {
      ({ matches, sitOutIds } = generateMexicano(session, players));
    } else {
      ({ matches, sitOutIds } = generateKing(session, players));
    }

    session.rounds.push({ number: roundNum, matches, sitOutIds });
    if (!opts.keepView) state.ui.viewingRound = session.rounds.length - 1;
    return true;
  }

  function buildMatchesFromGroups(groups, session) {
    const matches = [];
    groups.forEach((g, i) => {
      if (g.length < 4) return;
      matches.push({
        id: uid(),
        court: i + 1,
        team1: [g[0], g[1]],
        team2: [g[2], g[3]],
        score1: '',
        score2: ''
      });
    });
    return matches;
  }

  function generateAmericano(session, shuffledIds) {
    const n = shuffledIds.length;
    const courtCount = Math.min(session.courts, Math.floor(n / 4));
    const usable = courtCount * 4;
    const counts = playCounts(session);
    const units = partnerUnitsForRound(session, session.rounds.length);

    // Prioritize players with fewer games played; shuffle ties.
    const ranked = shuffledIds.slice().sort((a,b) => {
      const da = counts.get(a)||0, db = counts.get(b)||0;
      if (da !== db) return da - db;
      return Math.random() - 0.5;
    });
    const picked = selectWithFixedPairs(ranked, usable, units);
    const playing = picked.playing;
    const sitOutIds = picked.sitOutIds.slice();

    const history = pairHistory(session);
    const groups = [];
    let pool = playing.slice();
    while (pool.length >= 4 && groups.length < courtCount) {
      const group = pickBestGroup(pool, history, units);
      groups.push(group);
      pool = pool.filter(id => !group.includes(id));
    }
    while (pool.length >= 4 && groups.length < courtCount) {
      const group = pool.splice(0, 4);
      groups.push(splitFourForMatch(group, history, units, 'americano'));
    }
    reconcilePairsInGroups(groups, units, history);

    return { matches: buildMatchesFromGroups(groups, session), sitOutIds: sitOutIds.concat(pool) };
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
        for (const a of m.team1) for (const b of m.team2) inc(opponents, a, b);
      }
    }
    return {
      partner(a,b){ return partners.get(key(a,b))||0; },
      opponent(a,b){ return opponents.get(key(a,b))||0; },
      get(a,b){ return partners.get(key(a,b))||0; }
    };
  }

  function playCounts(session) {
    const counts = new Map();
    for (const p of session.players) counts.set(p.id, 0);
    for (const r of session.rounds) {
      for (const m of r.matches) {
        for (const id of [...m.team1, ...m.team2]) counts.set(id, (counts.get(id)||0)+1);
      }
    }
    return counts;
  }

  function selectWithFixedPairs(ordered, usable, units) {
    const partner = new Map();
    for (const [a, b] of units || []) { partner.set(a, b); partner.set(b, a); }
    const queue = ordered.slice();
    const selected = [];
    const selectedSet = new Set();
    const skipped = [];
    while (selected.length < usable && queue.length) {
      const id = queue.shift();
      if (selectedSet.has(id)) continue;
      const mate = partner.get(id);
      if (mate && !selectedSet.has(mate)) {
        if (selected.length + 2 <= usable && queue.includes(mate)) {
          selected.push(id, mate);
          selectedSet.add(id); selectedSet.add(mate);
          queue.splice(queue.indexOf(mate), 1);
        } else {
          skipped.push(id);
        }
        continue;
      }
      selected.push(id);
      selectedSet.add(id);
    }
    for (const id of skipped) {
      if (selected.length >= usable) break;
      const mate = partner.get(id);
      if (mate && !selectedSet.has(mate)) continue;
      if (!selectedSet.has(id)) { selected.push(id); selectedSet.add(id); }
    }
    return { playing: selected, sitOutIds: ordered.filter(id => !selectedSet.has(id)) };
  }

  function reconcilePairsInGroups(groups, units, history) {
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

  function rankPairingScore(t1, t2, history, mode, g) {
    const partnerScore = history.partner(t1[0], t1[1]) + history.partner(t2[0], t2[1]);
    let oppScore = 0;
    for (const a of t1) for (const b of t2) oppScore += history.opponent(a, b);
    if (mode === 'mexicano') {
      const rank = new Map(g.map((id, i) => [id, i + 1]));
      const balance = Math.abs((rank.get(t1[0]) + rank.get(t1[1])) - (rank.get(t2[0]) + rank.get(t2[1])));
      return partnerScore * 12 + oppScore * 2 + balance;
    }
    // Americano: hindari pengulangan pasangan seminimal mungkin. Bobot besar
    // membuat split dengan pasangan baru selalu menang atas split yang mengulang.
    return partnerScore * 1000 + oppScore;
  }

  function splitFourForMatch(g, history, units, mode) {
    const pairs = (units || []).filter(([a, b]) => g.includes(a) && g.includes(b));
    if (pairs.length >= 2) {
      return [...shuffle(pairs[0].slice()), ...shuffle(pairs[1].slice())];
    }
    if (pairs.length === 1) {
      const others = g.filter(id => !pairs[0].includes(id));
      if (others.length === 2) return [...pairs[0], ...shuffle(others)];
    }
    if (mode === 'king' || !history) return shuffle(g);
    const splits = [
      [[g[0], g[1]], [g[2], g[3]]],
      [[g[0], g[2]], [g[1], g[3]]],
      [[g[0], g[3]], [g[1], g[2]]]
    ];
    let best = mode === 'mexicano' ? splits[2] : splits[0];
    let bestScore = Infinity;
    for (const [t1, t2] of splits) {
      const score = rankPairingScore(t1, t2, history, mode, g);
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

  function pickBestGroup(pool, history, units) {
    if (pool.length <= 4) return splitFourForMatch(pool, history, units, 'americano');
    const arr = shuffle(pool);
    let combos = arr.length <= 16
      ? fourCombinations(arr)
      : Array.from({ length: 600 }, () => shuffle(arr).slice(0, 4));
    // Jika terlalu banyak kombinasi, ambil sebagian secara acak agar tetap ringan.
    if (combos.length > 1200) combos = shuffle(combos).slice(0, 1200);
    let best = null;
    let bestScore = Infinity;
    for (const combo of combos) {
      const arranged = splitFourForMatch(combo, history, units, 'americano');
      const score = rankPairingScore(
        [arranged[0], arranged[1]],
        [arranged[2], arranged[3]],
        history,
        'americano',
        combo
      ) + Math.random() * 0.001; // tie-break acak supaya tidak terlalu deterministik
      if (score < bestScore) { bestScore = score; best = arranged; }
    }
    return best || splitFourForMatch(arr.slice(0, 4), history, units, 'americano');
  }

  function bestPairingForFour(g, history, units) { return splitFourForMatch(g, history, units, 'americano'); }
  function bestMexicanoPairing(g, history, units) { return splitFourForMatch(g, history, units, 'mexicano'); }

  function generateMexicano(session, shuffledIds) {
    const n = shuffledIds.length;
    const courtCount = Math.min(session.courts, Math.floor(n / 4));
    const usable = courtCount * 4;
    const counts = playCounts(session);
    const history = pairHistory(session);
    let ordered;
    if (session.rounds.length === 0) {
      ordered = shuffledIds.slice().sort((a,b) => (counts.get(a)||0)-(counts.get(b)||0) || Math.random()-0.5);
    } else {
      const standings = computeStandings(session).filter(s => s.active);
      const rankMap = new Map(standings.map((s, i) => [s.id, i]));
      for (const id of shuffledIds) if (!rankMap.has(id)) rankMap.set(id, standings.length + 1);
      ordered = shuffledIds.slice().sort((a,b) => {
        const ra = rankMap.get(a) ?? 999, rb = rankMap.get(b) ?? 999;
        if (ra !== rb) return ra - rb;
        return (counts.get(a)||0) - (counts.get(b)||0);
      });
    }
    const units = activeFixedPairs(session);
    const picked = selectWithFixedPairs(ordered, usable, units);
    const playing = picked.playing;
    const sitOutIds = picked.sitOutIds.slice();
    const groups = [];
    for (let i = 0; i < playing.length; i += 4) {
      const g = playing.slice(i, i + 4);
      if (g.length < 4) { sitOutIds.push(...g); continue; }
      groups.push(bestMexicanoPairing(g, history, units));
    }
    reconcilePairsInGroups(groups, units, history);
    return { matches: buildMatchesFromGroups(groups, session), sitOutIds };
  }

  function generateKing(session, shuffledIds) {
    const n = shuffledIds.length;
    const courtCount = Math.min(session.courts, Math.floor(n / 4));
    const usable = courtCount * 4;
    let courtsPlayers = []; // array of 4-player arrays per court

    if (session.rounds.length === 0) {
      const picked = selectWithFixedPairs(shuffledIds, usable, activeFixedPairs(session));
      courtsPlayers = groupUnitsIntoCourts(picked.playing, session).courts;
    } else {
      const prev = session.rounds[session.rounds.length - 1];
      // Determine movement based on previous results
      const courtResult = new Map(); // playerId -> targetCourtIndex
      const prevCourtCount = Math.max(session.courts, prev.matches.length);
      // initialize with previous court positions
      prev.matches.forEach((m, ci) => {
        const all = [...m.team1, ...m.team2];
        all.forEach(pid => { if (!courtResult.has(pid)) courtResult.set(pid, ci); });
      });

      for (let ci = 0; ci < prev.matches.length; ci++) {
        const m = prev.matches[ci];
        if (!isMatchComplete(m, session)) {
          [...m.team1, ...m.team2].forEach(pid => courtResult.set(pid, ci));
          continue;
        }
        const { s1, s2 } = matchScores(m, session);
        let winners, losers;
        if (s1 === s2) { winners = m.team1; losers = m.team2; } // draw: keep split stable
        else if (s1 > s2) { winners = m.team1; losers = m.team2; }
        else { winners = m.team2; losers = m.team1; }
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

      // Build court buckets for active players
      const buckets = Array.from({ length: courtCount }, () => []);
      const unplaced = [];
      for (const pid of shuffledIds) {
        const target = courtResult.has(pid) ? courtResult.get(pid) : -1;
        if (target >= 0 && target < courtCount) buckets[target].push(pid);
        else unplaced.push(pid);
      }
      // Fill missing spots from unplaced or overflow
      for (const pid of unplaced) {
        let placed = false;
        for (let c = 0; c < courtCount; c++) { if (buckets[c].length < 4) { buckets[c].push(pid); placed = true; break; } }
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
    if (!Number.isInteger(idx) || idx < 0 || idx >= getSpinNames().length) return;
    state.spin.names.splice(idx, 1);
    saveSpin(); renderSpin();
  }

  function clearSpinNames() {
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
    const names = getSpinNames();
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
  function render() {
    const session = getSession();
    const spinOpen = !!state.ui?.spinOpen;
    $('view-spin').classList.toggle('hidden', !spinOpen);
    if (spinOpen) {
      $('view-setup').classList.add('hidden');
      $('view-session').classList.add('hidden');
      $('btn-reset-session').classList.add('hidden');
      $('btn-share-link').classList.add('hidden');
      const shareMatchSpin = $('btn-share-match');
      if (shareMatchSpin) shareMatchSpin.classList.add('hidden');
      renderSpin();
      return;
    }
    $('btn-reset-session').classList.toggle('hidden', !session);
    const canShare = !!session;
    $('btn-share-link').classList.toggle('hidden', !canShare);
    const shareMatch = $('btn-share-match');
    if (shareMatch) shareMatch.classList.toggle('hidden', !canShare);
    if (!session) {
      $('view-setup').classList.remove('hidden');
      $('view-session').classList.add('hidden');
      renderSetupPlayers();
      renderFormatNote();
      syncScoreModeUI();
      syncFormatUI();
      renderSetupCourtNames();
      return;
    }
    $('view-setup').classList.add('hidden');
    $('view-session').classList.remove('hidden');
    renderSession(session);
  }

  function renderSession(session) {
    $('session-title').textContent = session.name;
    const modeLabel = (session.scoringMode || 'points') === 'tennis' ? `Tenis ${tennisFormatLabel(session)}` : `${session.pointsPerMatch} poin / match`;
    $('session-meta').textContent = FORMATS[session.format].label;
    const pairInfo = getFixedPairs(session).length ? ` • ${getFixedPairs(session).length} pasangan tetap` : '';
    const winnerInfo = session.format === 'americano' ? ` • Winner jeda ${winnerGapFor(session)} ronde` : '';
    const role = isSessionOwner(session) ? ' • Host utama' : (isCoHost(session) ? ' • Host tambahan' : '');
    $('session-submeta').textContent = `${modeLabel} • ${session.courts} court • ${session.players.length} pemain terdaftar${pairInfo}${winnerInfo}${role}`;
    $('stat-round').textContent = String(session.rounds.length);
    $('stat-courts').textContent = String(session.courts);
    $('stat-active').textContent = String(activePlayers(session).length);

    // Tabs
    document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === state.ui.tab));
    $('tab-matches').classList.toggle('hidden', state.ui.tab !== 'matches');
    $('tab-leaderboard').classList.toggle('hidden', state.ui.tab !== 'leaderboard');
    $('tab-players').classList.toggle('hidden', state.ui.tab !== 'players');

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
    const placeholder = selectedId === '' ? '<option value="" selected disabled>Pilih pemain...</option>' : '';
    return placeholder + session.players.map(p => `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)}${!p.active ? ' (istirahat)' : ''}</option>`).join('');
  }

  function renderMatchCard(session, round, roundIdx, m) {
    const t1Ids = m.team1.slice();
    const t2Ids = m.team2.slice();
    const t1 = t1Ids.map(id => playerById(session, id)?.name || '?');
    const t2 = t2Ids.map(id => playerById(session, id)?.name || '?');
    const scoringMode = session.scoringMode || 'points';
    const complete = isMatchComplete(m, session);
    let t1win = false, t2win = false;
    let input1Html = '', input2Html = '';
    let hintHtml = '';

    if (scoringMode === 'tennis') {
      const t = ensureTennisMatch(m);
      const winner = tennisMatchWinner(m, session);
      if (winner) { t1win = winner === 1; t2win = winner === 2; }
      else if ((t.games1 + t.games2) > 0) { t1win = t.games1 > t.games2; t2win = t.games2 > t.games1; }
      const winTarget = tennisTargetWins(session);
      const totalGames = tennisTotalGames(session);
      input1Html = `<input class="score-input tennis-game-input" type="number" min="0" max="${totalGames}" inputmode="numeric" aria-label="Skor game team 1" data-round="${roundIdx}" data-match="${m.id}" data-team="1" data-scoretype="tennis" value="${t.games1}" placeholder="0">`;
      input2Html = `<input class="score-input tennis-game-input" type="number" min="0" max="${totalGames}" inputmode="numeric" aria-label="Skor game team 2" data-round="${roundIdx}" data-match="${m.id}" data-team="2" data-scoretype="tennis" value="${t.games2}" placeholder="0">`;
      hintHtml = `<div class="score-hint">${tennisFormatLabel(session)} • Isi satu sisi, sisi lawan otomatis jadi sisa ${totalGames} game (boleh 4-1).</div>`;
    } else {
      const s1 = m.score1 === '' ? '' : Number(m.score1);
      const s2 = m.score2 === '' ? '' : Number(m.score2);
      t1win = complete && Number(s1) > Number(s2);
      t2win = complete && Number(s2) > Number(s1);
      const pointTarget = Number(session.pointsPerMatch) || 21;
      input1Html = `<input class="score-input" type="number" min="0" max="${pointTarget}" inputmode="numeric" aria-label="Skor team 1" data-round="${roundIdx}" data-match="${m.id}" data-team="1" value="${m.score1 === '' ? '' : escapeHtml(m.score1)}" placeholder="0">`;
      input2Html = `<input class="score-input" type="number" min="0" max="${pointTarget}" inputmode="numeric" aria-label="Skor team 2" data-round="${roundIdx}" data-match="${m.id}" data-team="2" value="${m.score2 === '' ? '' : escapeHtml(m.score2)}" placeholder="0">`;
      hintHtml = `<div class="score-hint">Target ${pointTarget} poin total. Isi satu sisi, sisi lawan otomatis jadi sisa target.</div>`;
    }

    const swapKey = `${roundIdx}:${m.id}`;
    const swapOpen = state.ui.swapOpen === swapKey;
    const matchPlayerIds = [...m.team1, ...m.team2];
    const matchOptions = matchPlayerIds.map(id => {
      const p = playerById(session, id);
      return `<option value="${id}" ${id === state.ui.swapPlayer ? 'selected' : ''}>${escapeHtml(p?.name || '?')}</option>`;
    }).join('');
    const swapHtml = swapOpen ? `
      <div class="swap-wrap">
        <div class="swap-panel">
          <div class="swap-grid">
            <label class="field"><span>Pemain yang diganti</span><select data-swap-a="${swapKey}">${matchOptions}</select></label>
            <label class="field"><span>Ganti dengan</span><select data-swap-b="${swapKey}">${playerOptionsHtml(session, '')}</select></label>
          </div>
          <div class="swap-actions">
            <button class="btn btn-primary btn-sm" data-swap-apply="${swapKey}">Terapkan Ganti</button>
            <button class="btn btn-ghost btn-sm" data-swap-cancel="${swapKey}">Batal</button>
          </div>
          <div class="score-hint">Klik nama pemain lain di kartu ini untuk mengganti pemain tersebut. Jika pengganti sedang di court/sit-out, posisinya ditukar otomatis.</div>
        </div>
      </div>` : '';

    const card = document.createElement('div');
    card.className = 'match-card';
    card.innerHTML = `
      <div class="match-head">
        <div class="court-name">${escapeHtml(courtName(session, m.court))}</div>
        <div class="match-status ${complete ? 'done' : 'pending'}">${complete ? 'Selesai' : 'Belum skor'}</div>
      </div>
      <div class="match-body">
        <div class="team ${t1win ? 'winner' : ''}"><div class="team-score">${input1Html}</div><div class="team-names"><span class="player-name-swap" data-swap-toggle="${swapKey}" data-swap-player="${t1Ids[0]}" title="Klik untuk ganti pemain">${escapeHtml(t1[0])}</span><span class="player-name-swap" data-swap-toggle="${swapKey}" data-swap-player="${t1Ids[1]}" title="Klik untuk ganti pemain">${escapeHtml(t1[1])}</span></div></div>
        <div class="vs">VS</div>
        <div class="team ${t2win ? 'winner' : ''}"><div class="team-names"><span class="player-name-swap" data-swap-toggle="${swapKey}" data-swap-player="${t2Ids[0]}" title="Klik untuk ganti pemain">${escapeHtml(t2[0])}</span><span class="player-name-swap" data-swap-toggle="${swapKey}" data-swap-player="${t2Ids[1]}" title="Klik untuk ganti pemain">${escapeHtml(t2[1])}</span></div><div class="team-score">${input2Html}</div></div>
      </div>
      ${hintHtml}
      ${swapHtml}
    `;
    return card;
  }

  function renderRoundBlock(session, round, roundIdx) {
    const block = document.createElement('div');
    block.className = 'round-block';
    const head = document.createElement('div');
    head.className = 'round-block-head';
    head.innerHTML = `<div><p class="eyebrow">Ronde ${round.number}</p><h4>${roundComplete(round, session) ? 'Selesai' : 'Berjalan'}</h4></div>`;
    block.appendChild(head);
    const grid = document.createElement('div');
    grid.className = 'matches-grid';
    round.matches.forEach(m => grid.appendChild(renderMatchCard(session, round, roundIdx, m)));
    block.appendChild(grid);
    if (round.sitOutIds && round.sitOutIds.length) {
      const names = round.sitOutIds.map(id => playerById(session, id)?.name).filter(Boolean);
      const sit = document.createElement('div');
      sit.className = 'sitout-box';
      sit.innerHTML = `<strong>Istirahat ronde ini:</strong> ${names.map(escapeHtml).join(', ')}`;
      block.appendChild(sit);
    }
    return block;
  }

  function renderMatches(session) {
    const container = $('matches-container');
    const allContainer = $('all-rounds-container');
    const sitout = $('sitout-container');
    const isAmericanoAll = session.format === 'americano';

    $('btn-prev-round').classList.toggle('hidden', isAmericanoAll);
    $('btn-next-round').classList.toggle('hidden', isAmericanoAll);
    $('btn-add-round').classList.toggle('hidden', !isAmericanoAll);
    $('btn-add-round').textContent = 'Tambah Ronde';
    $('round-eyebrow').textContent = isAmericanoAll ? `Total ${session.rounds.length} ronde` : `Ronde ${getViewingRound(session)?.number || '-'}`;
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
      const tabs = $('round-tabs');
      const idx = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
      state.ui.viewingRound = idx;
      tabs.classList.remove('hidden');
      tabs.innerHTML = session.rounds.map((r, i) => {
        const done = roundComplete(r, session);
        return `<button class="round-tab ${i === idx ? 'active' : ''} ${done ? 'done' : ''}" data-round-idx="${i}">Ronde ${r.number}${done ? ' ✓' : ''}</button>`;
      }).join('');
      allContainer.classList.remove('hidden');
      allContainer.innerHTML = '';
      allContainer.appendChild(renderRoundBlock(session, session.rounds[idx], idx));
      return;
    }

    $('round-tabs').classList.add('hidden');
    $('round-tabs').innerHTML = '';
    allContainer.classList.add('hidden');
    allContainer.innerHTML = '';
    container.classList.remove('hidden');
    const round = getViewingRound(session);
    if (!round) return;
    $('round-eyebrow').textContent = `Ronde ${round.number}`;
    $('btn-prev-round').disabled = state.ui.viewingRound <= 0;
    const isLast = state.ui.viewingRound === session.rounds.length - 1;
    $('btn-next-round').textContent = isLast ? 'Ronde Berikutnya' : 'Lihat Ronde Terakhir';
    container.innerHTML = '';
    round.matches.forEach(m => container.appendChild(renderMatchCard(session, round, state.ui.viewingRound, m)));
    if (round.sitOutIds && round.sitOutIds.length) {
      const names = round.sitOutIds.map(id => playerById(session, id)?.name).filter(Boolean);
      sitout.innerHTML = `<strong>Istirahat ronde ini:</strong> ${names.map(escapeHtml).join(', ')}`;
      sitout.classList.remove('hidden');
    } else {
      sitout.classList.add('hidden');
      sitout.innerHTML = '';
    }
  }

  function renderLeaderboard(session) {
    const tbody = $('leaderboard-body');
    const standings = computeStandings(session);
    tbody.innerHTML = '';
    if (!standings.length) {
      tbody.innerHTML = '<tr class="empty-row"><td colspan="6">Belum ada pemain.</td></tr>';
      return;
    }
    standings.forEach((s, i) => {
      const tr = document.createElement('tr');
      const diffClass = s.diff > 0 ? 'pos' : s.diff < 0 ? 'neg' : '';
      const diffText = s.diff > 0 ? `+${s.diff}` : String(s.diff);
      tr.innerHTML = `
        <td class="rank ${i < 3 ? 'top' : ''}">${i + 1}</td>
        <td class="player-cell">${escapeHtml(s.name)}${!s.active ? ' <span class="muted small">(istirahat)</span>' : ''}</td>
        <td>${s.played}</td>
        <td>${s.wins}/${s.draws}/${s.losses}</td>
        <td><strong>${s.points}</strong>${s.comp ? ` <span class="muted small">(+${s.comp})</span>` : ''}</td>
        <td class="${diffClass}">${diffText}</td>
      `;
      tbody.appendChild(tr);
    });
  }

  function renderFixedPairs(session) {
    const pairs = getFixedPairs(session).filter(p => Array.isArray(p?.playerIds) && p.playerIds.every(id => playerById(session, id)));
    $('fixed-pair-count').textContent = String(pairs.length);
    const aSel = $('pair-player-a'), bSel = $('pair-player-b');
    const oldA = aSel.value, oldB = bSel.value;
    const options = session.players.map(p => `<option value="${p.id}">${escapeHtml(p.name)}${p.active ? '' : ' (istirahat)'}</option>`).join('');
    aSel.innerHTML = '<option value="">Pilih pemain A...</option>' + options;
    bSel.innerHTML = '<option value="">Pilih pemain B...</option>' + options;
    if (session.players.some(p => p.id === oldA)) aSel.value = oldA;
    if (session.players.some(p => p.id === oldB)) bSel.value = oldB;
    const list = $('fixed-pair-list');
    list.innerHTML = '';
    pairs.forEach(pair => {
      const [a, b] = pair.playerIds;
      const chip = document.createElement('div');
      chip.className = 'pair-chip';
      const label = `${playerById(session, a).name} + ${playerById(session, b).name}`;
      chip.innerHTML = `<span>${escapeHtml(label)}</span><button class="chip-remove" data-action="remove-pair" data-id="${escapeHtml(pair.id || '')}" title="Lepas pasangan">&times;</button>`;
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
      list.innerHTML = `<div class="muted small">${canManage ? 'Belum ada host tambahan.' : 'Host tambahan diatur oleh host utama.'}</div>`;
      return;
    }
    list.innerHTML = hosts.map((h, i) => `<div class="session-player-item">
      <div class="session-player-info">
        <div class="avatar">${escapeHtml((String(h.email || 'H').trim()[0] || 'H').toUpperCase())}</div>
        <div style="min-width:0">
          <div class="session-player-name">${escapeHtml(h.email || h.uid || 'Host tambahan')}</div>
          <div class="session-player-meta">${h.uid ? 'Akun terhubung' : 'Menunggu login dengan email ini'}</div>
        </div>
        <span class="pill active">Host</span>
      </div>
      ${canManage ? `<div class="session-player-actions"><button class="btn btn-danger btn-sm" data-co-remove="${i}">Hapus</button></div>` : ''}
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
    const wrap = $('session-player-list');
    wrap.innerHTML = '';
    const standings = computeStandings(session);
    const statsMap = new Map(standings.map(s => [s.id, s]));
    session.players.forEach(p => {
      const st = statsMap.get(p.id);
      const item = document.createElement('div');
      item.className = 'session-player-item';
      const initial = (p.name.trim()[0] || '?').toUpperCase();
      item.innerHTML = `
        <div class="session-player-info">
          <div class="avatar">${escapeHtml(initial)}</div>
          <div style="min-width:0">
            <div class="session-player-name">${escapeHtml(p.name)}</div>
            <div class="session-player-meta">${st ? `${st.played} match • ${st.pointsFor} poin` : 'Belum main'}</div>
          </div>
          <span class="pill ${p.active ? 'active' : 'sitout'}">${p.active ? 'Aktif' : 'Istirahat'}</span>
        </div>
        <div class="session-player-actions">
          <button class="btn btn-ghost btn-sm" data-action="toggle-player" data-id="${p.id}">${p.active ? 'Istirahatkan' : 'Aktifkan'}</button>
          <button class="btn btn-danger btn-sm" data-action="remove-player" data-id="${p.id}">Hapus</button>
        </div>
      `;
      wrap.appendChild(item);
    });
  }

  // ---------- Events / actions ----------
  function onScoreInput(e) {
    const t = e.target;
    if (!t.classList.contains('score-input')) return;
    const session = getSession();
    if (!session) return;
    const roundIdx = Number(t.dataset.round);
    const matchId = t.dataset.match;
    const team = t.dataset.team;
    const round = session.rounds[roundIdx];
    if (!round) return;
    const match = round.matches.find(m => m.id === matchId);
    if (!match) return;
    const raw = t.value;
    const isTennis = t.dataset.scoretype === 'tennis';
    const target = isTennis ? tennisTotalGames(session) : (Number(session.pointsPerMatch) || 21);
    if (isTennis) {
      const ten = ensureTennisMatch(match);
      ten.p1 = 0; ten.p2 = 0; // direct game score entry resets point-by-point state
      if (raw === '') {
        ten.games1 = 0; ten.games2 = 0;
      } else {
        const val = Math.max(0, Math.min(target, parseInt(raw, 10) || 0));
        if (team === '1') { ten.games1 = val; ten.games2 = target - val; }
        else { ten.games2 = val; ten.games1 = target - val; }
      }
    } else {
      if (raw === '') {
        match.score1 = ''; match.score2 = '';
      } else {
        const val = Math.max(0, Math.min(target, parseInt(raw, 10) || 0));
        if (team === '1') { match.score1 = val; match.score2 = target - val; }
        else { match.score2 = val; match.score1 = target - val; }
      }
    }
    maybeRebuildWinnerRounds(session, roundIdx);
    saveState();
    renderMatches(session);
    renderLeaderboard(session);
    const sel = `.score-input[data-round="${roundIdx}"][data-match="${matchId}"][data-team="${team}"]${t.dataset.scoretype === 'tennis' ? '[data-scoretype="tennis"]' : ':not([data-scoretype="tennis"])'}`;
    const next = document.querySelector(sel);
    if (next) {
      next.focus();
      try { if (next.type !== 'number') next.setSelectionRange(next.value.length, next.value.length); } catch {}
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
    if (!session) return;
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
    state.ui.swapOpen = null;
    state.ui.swapPlayer = null;
    saveState();
    render();
  }

  function onMatchesClick(e) {
    const swapToggle = e.target.closest('[data-swap-toggle]');
    if (swapToggle) {
      const key = swapToggle.dataset.swapToggle;
      const playerId = swapToggle.dataset.swapPlayer || null;
      if (state.ui.swapOpen === key && state.ui.swapPlayer === playerId) {
        state.ui.swapOpen = null; state.ui.swapPlayer = null;
      } else {
        state.ui.swapOpen = key; state.ui.swapPlayer = playerId;
      }
      saveState(); render(); return;
    }
    const swapCancel = e.target.closest('[data-swap-cancel]');
    if (swapCancel) { state.ui.swapOpen = null; state.ui.swapPlayer = null; saveState(); renderMatches(getSession()); return; }
    const swapApply = e.target.closest('[data-swap-apply]');
    if (swapApply) {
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
    maybeRebuildWinnerRounds(session, roundIdx);
    saveState();
    renderMatches(session);
    renderLeaderboard(session);
  }

  function nextRound() {
    const session = getSession();
    if (!session) return;
    const isLast = state.ui.viewingRound === session.rounds.length - 1;
    if (!isLast) {
      state.ui.viewingRound = session.rounds.length - 1;
      saveState(); render(); return;
    }
    const current = session.rounds[state.ui.viewingRound];
    if (current && !roundComplete(current, session)) {
      const ok = confirm('Masih ada match yang belum diisi skornya. Tetap buat ronde berikutnya?');
      if (!ok) return;
    }
    if (activePlayers(session).length < 4) { toast('Butuh minimal 4 pemain aktif.'); return; }
    const created = generateNextRound(session);
    if (created) { saveState(); render(); toast(`Ronde ${session.rounds.length} dibuat.`); }
  }

  function addRound() {
    const session = getSession();
    if (!session) return;
    if (activePlayers(session).length < 4) { toast('Butuh minimal 4 pemain aktif.'); return; }
    const created = generateNextRound(session);
    if (created) { saveState(); render(); toast(`Ronde ${session.rounds.length} ditambahkan.`); }
  }

  function prevRound() {
    const session = getSession();
    if (!session) return;
    state.ui.viewingRound = Math.max(0, state.ui.viewingRound - 1);
    saveState(); render();
  }

  function addSessionPair() {
    const session = getSession();
    if (!session) return;
    const a = $('pair-player-a').value;
    const b = $('pair-player-b').value;
    if (!a || !b || a === b) { toast('Pilih dua pemain berbeda.'); return; }
    if (!playerById(session, a) || !playerById(session, b)) { toast('Pemain tidak ditemukan.'); return; }
    if (getFixedPairs(session).some(p => (p.playerIds || []).includes(a) || (p.playerIds || []).includes(b))) {
      toast('Pemain sudah masuk pasangan lain.');
      return;
    }
    session.fixedPairs = getFixedPairs(session);
    session.fixedPairs.push({ id: uid(), playerIds: [a, b] });
    saveState(); render();
    toast(`${playerById(session, a).name} + ${playerById(session, b).name} dikunci sebagai pasangan.`);
  }

  function removeSessionPair(id) {
    const session = getSession();
    if (!session) return;
    session.fixedPairs = getFixedPairs(session).filter(p => p.id !== id);
    saveState(); render();
    toast('Pasangan dilepas.');
  }

  function addSessionPlayer() {
    const session = getSession();
    const input = $('session-player-input');
    const name = input.value.trim();
    if (!name) return;
    if (session.players.some(p => p.name.toLowerCase() === name.toLowerCase())) { toast('Nama pemain sudah ada.'); return; }
    session.players.push({ id: uid(), name, active: true });
    input.value = '';
    saveState(); render();
    toast(`${name} ditambahkan. Akan masuk di ronde berikutnya.`);
  }

  function releasePlayersFromCurrentRound(session, ids) {
    const round = getViewingRound(session);
    if (!round) return 0;
    const leaving = new Set(ids);
    const partner = fixedPartnerMap(session);
    let changed = 0;
    for (const m of round.matches) {
      if (isMatchComplete(m, session)) continue;
      const slots = [];
      for (const team of [m.team1, m.team2]) {
        team.forEach((id, idx) => { if (leaving.has(id)) slots.push({ team, idx, pid: id }); });
      }
      if (!slots.length) continue;
      const sitPool = (round.sitOutIds || []).filter(id => {
        const p = playerById(session, id);
        return p && p.active && !leaving.has(id);
      });
      const used = new Set();
      const replaced = [];
      const taken = new Set();
      const takePair = () => {
        for (const id of sitPool) {
          const mate = partner.get(id);
          if (mate && sitPool.includes(mate) && !used.has(id) && !used.has(mate)) return [id, mate];
        }
        const singles = sitPool.filter(id => !used.has(id) && !partner.get(id));
        return singles.length >= 2 ? singles.slice(0, 2) : null;
      };
      for (const slot of slots) {
        if (taken.has(slot)) continue;
        const mateId = partner.get(slot.pid);
        const mateSlot = mateId && leaving.has(mateId) ? slots.find(s => s.pid === mateId) : null;
        if (mateSlot) {
          const pair = takePair();
          if (!pair) continue;
          slot.team[slot.idx] = pair[0];
          mateSlot.team[mateSlot.idx] = pair[1];
          pair.forEach(id => used.add(id));
          replaced.push(slot.pid, mateSlot.pid);
          taken.add(slot); taken.add(mateSlot);
          changed += 2;
          continue;
        }
        if (mateId) continue;
        const candidate = sitPool.find(id => !used.has(id) && !partner.get(id));
        if (!candidate) continue;
        slot.team[slot.idx] = candidate;
        used.add(candidate);
        replaced.push(slot.pid);
        changed++;
      }
      if (used.size) {
        round.sitOutIds = (round.sitOutIds || []).filter(id => !used.has(id));
        replaced.forEach(id => { if (!round.sitOutIds.includes(id)) round.sitOutIds.push(id); });
      }
    }
    return changed;
  }

  function roundHasScores(round, session) {
    return round.matches.some(m => {
      if ((session.scoringMode || 'points') === 'tennis') {
        const t = m.tennis;
        return !!(t && ((t.games1 || 0) > 0 || (t.games2 || 0) > 0 || (t.p1 || 0) > 0 || (t.p2 || 0) > 0));
      }
      return String(m.score1 ?? '') !== '' || String(m.score2 ?? '') !== '';
    });
  }

  // Americano dibuat random di awal. Saat ada pemain diistirahatkan di tengah,
  // ronde berikutnya yang masih kosong disusun ulang agar pemain aktif tetap
  // terbagi merata (mengutamakan yang paling sedikit main) tanpa mengubah
  // ronde yang sudah diisi skornya.
  function maybeRebuildWinnerRounds(session, roundIdx) {
    if (!session || session.format !== 'americano') return 0;
    const round = session.rounds[roundIdx];
    if (!round || !roundComplete(round, session)) return 0;
    return rebuildFutureRounds(session, roundIdx);
  }

  function rebuildFutureRounds(session, fromIdx) {
    if (session.format !== 'americano') return 0;
    const idx = Math.max(0, Math.min(fromIdx, session.rounds.length - 1));
    const future = session.rounds.slice(idx + 1);
    if (!future.length || future.some(r => roundHasScores(r, session))) return 0;
    const count = future.length;
    const viewing = state.ui.viewingRound;
    session.rounds.length = idx + 1;
    let made = 0;
    for (let i = 0; i < count; i++) {
      if (generateNextRound(session, { silent: true, keepView: true })) made++;
    }
    state.ui.viewingRound = Math.min(viewing, session.rounds.length - 1);
    return made;
  }

  function togglePlayer(id) {
    const session = getSession();
    const p = playerById(session, id);
    if (!p) return;
    const mateId = fixedPartnerMap(session).get(id);
    const mate = mateId ? playerById(session, mateId) : null;
    const roundIdx = Math.max(0, Math.min(state.ui.viewingRound, session.rounds.length - 1));
    if (p.active) {
      const ids = [id, ...(mate && mate.active ? [mate.id] : [])];
      if (activePlayers(session).length - ids.length < 4) { toast('Minimal 4 pemain aktif harus tetap ada.'); return; }
      ids.forEach(pid => { playerById(session, pid).active = false; });
      const replaced = releasePlayersFromCurrentRound(session, ids);
      const rebuilt = rebuildFutureRounds(session, roundIdx);
      toast(`${ids.map(pid => playerById(session, pid).name).join(' & ')} diistirahatkan.${replaced ? ` ${replaced} slot ronde ini diganti dari pemain istirahat.` : ''}${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
    } else {
      p.active = true;
      if (mate && !mate.active) mate.active = true;
      const rebuilt = rebuildFutureRounds(session, roundIdx);
      toast(`${p.name}${mate ? ' & ' + mate.name : ''} diaktifkan kembali.${rebuilt ? ` ${rebuilt} ronde berikutnya disusun ulang.` : ''}`);
    }
    saveState(); render();
  }

  function removePlayer(id) {
    const session = getSession();
    const p = playerById(session, id);
    if (!p) return;
    const inRound = session.rounds.some(r => r.matches.some(m => m.team1.includes(id) || m.team2.includes(id)) || (r.sitOutIds||[]).includes(id));
    const msg = inRound
      ? `${p.name} sudah tercatat di sesi ini. Hapus dari daftar pemain? Riwayat skor yang sudah ada tetap dihitung.`
      : `Hapus ${p.name} dari sesi?`;
    if (!confirm(msg)) return;
    session.players = session.players.filter(x => x.id !== id);
    session.fixedPairs = getFixedPairs(session).filter(pair => !(pair.playerIds || []).includes(id));
    saveState(); render();
    toast(`${p.name} dihapus.`);
  }

  function resetSession() {
    if (!confirm('Mulai sesi baru? Data sesi saat ini akan dihapus dari perangkat ini.')) return;
    const setup = state._setupPlayers || [];
    const setupPairs = getSetupPairs();
    if (sync.ref) { sync.ref.off(); sync.ref = null; }
    sync.sessionId = null;
    history.replaceState(null, '', location.pathname + location.search);
    const spin = state.spin;
    state = defaultState();
    state.spin = spin;
    state._setupPlayers = setup;
    state._setupPairs = setupPairs;
    saveState(); render();
  }

  function bindEvents() {
    $('session-format').addEventListener('change', () => { renderFormatNote(); syncFormatUI(); });
    $('session-score-mode').addEventListener('change', syncScoreModeUI);
    $('session-tennis-type').addEventListener('change', updateTennisTargetUI);
    $('session-tennis-target').addEventListener('input', updateTennisTargetUI);
    $('session-tennis-target').addEventListener('change', () => {
      $('session-tennis-target').value = String(clampInt($('session-tennis-target').value, TENNIS_MIN, TENNIS_MAX, 5));
      updateTennisTargetUI();
    });
    $('btn-add-player').addEventListener('click', addSetupPlayer);
    $('player-name-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSetupPlayer(); } });
    $('setup-player-list').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-remove');
      if (btn) removeSetupPlayer(Number(btn.dataset.idx));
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
    $('btn-edit-court-names').addEventListener('click', () => { renderCourtNameModal(); $('court-modal').classList.remove('hidden'); });
    $('btn-close-court').addEventListener('click', () => $('court-modal').classList.add('hidden'));
    $('court-modal').addEventListener('click', (e) => { if (e.target.id === 'court-modal') $('court-modal').classList.add('hidden'); });
    $('btn-save-court-names').addEventListener('click', saveCourtNames);

    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => { state.ui.tab = tab.dataset.tab; saveState(); render(); });
    });

    $('round-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-round-idx]');
      if (!btn) return;
      state.ui.viewingRound = Number(btn.dataset.roundIdx);
      state.ui.swapOpen = null;
      state.ui.swapPlayer = null;
      saveState();
      renderMatches(getSession());
    });
    $('matches-container').addEventListener('input', onScoreInput);
    $('matches-container').addEventListener('click', onMatchesClick);
    $('all-rounds-container').addEventListener('input', onScoreInput);
    $('all-rounds-container').addEventListener('click', onMatchesClick);
    $('btn-next-round').addEventListener('click', nextRound);
    $('btn-prev-round').addEventListener('click', prevRound);
    $('btn-add-round').addEventListener('click', addRound);

    $('btn-add-session-player').addEventListener('click', addSessionPlayer);
    $('session-player-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); addSessionPlayer(); } });
    $('session-player-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { action, id } = btn.dataset;
      if (action === 'toggle-player') togglePlayer(id);
      if (action === 'remove-player') removePlayer(id);
    });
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

    $('btn-reset-session').addEventListener('click', resetSession);

    $('btn-spin-open').addEventListener('click', () => { state.ui.spinOpen = true; saveState(); render(); });
    $('btn-spin-back').addEventListener('click', () => { state.ui.spinOpen = false; saveState(); render(); });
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
      if (currentUser) {
        renderMySessions();
        accountStatus('');
        $('account-modal').classList.remove('hidden');
      } else openAuthModal();
    });
    $('btn-close-auth').addEventListener('click', () => $('auth-modal').classList.add('hidden'));
    $('auth-modal').addEventListener('click', (e) => { if (e.target.id === 'auth-modal') $('auth-modal').classList.add('hidden'); });
    $('btn-login').addEventListener('click', () => doLogin(false));
    $('btn-register').addEventListener('click', () => doLogin(true));
    $('btn-google').addEventListener('click', doGoogleLogin);
    $('auth-password').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doLogin(false); } });
    $('btn-close-account').addEventListener('click', () => $('account-modal').classList.add('hidden'));
    $('account-modal').addEventListener('click', (e) => { if (e.target.id === 'account-modal') $('account-modal').classList.add('hidden'); });
    $('btn-refresh-sessions').addEventListener('click', () => { accountStatus('Memuat ulang...'); subscribeMySessions(); renderMySessions(); accountStatus('Daftar sesi dimuat ulang.'); });
    $('btn-logout').addEventListener('click', doLogout);
    $('my-session-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-my-action]');
      if (!btn) return;
      if (btn.dataset.myAction === 'open') openMySession(btn.dataset.myId);
      if (btn.dataset.myAction === 'delete') deleteMySession(btn.dataset.myId);
    });

    $('btn-sync-config').addEventListener('click', () => {
      const cfg = getSyncConfig();
      $('sync-config-input').value = cfg ? JSON.stringify(cfg, null, 2) : '';
      syncStatus(sync.enabled ? 'Terhubung ke Firebase.' : 'Tempel config Firebase lalu simpan.');
      $('sync-modal').classList.remove('hidden');
    });
    $('btn-close-sync').addEventListener('click', () => $('sync-modal').classList.add('hidden'));
    $('sync-modal').addEventListener('click', (e) => { if (e.target.id === 'sync-modal') $('sync-modal').classList.add('hidden'); });
    $('btn-save-sync').addEventListener('click', () => {
      try {
        const cfg = parseFirebaseConfig($('sync-config-input').value);
        setSyncConfig(cfg);
        if (initFirebaseIfConfigured()) {
          const hashId = getHashSessionId();
          if (hashId) subscribeSession(hashId);
          else if (state.session) { const sid = state.session.sharedId || ('sess_' + uid()); setSharedSessionId(sid); subscribeSession(sid); saveState(); }
          render();
          toast('Firebase terhubung.');
        }
      } catch (e) { syncStatus('Config tidak valid: ' + (e.message || e)); }
    });
    $('btn-clear-sync').addEventListener('click', () => { disconnectSync(); $('sync-config-input').value = ''; render(); });
    $('btn-share-link').addEventListener('click', copyShareLink);
    const btnShareMatch = $('btn-share-match');
    if (btnShareMatch) btnShareMatch.addEventListener('click', copyShareLink);
  }

  // ---------- Init ----------
  state.spin = loadSpin();
  setSetupPlayers(state._setupPlayers || []);
  bindEvents();
  const hashId = getHashSessionId();
  const hasCfg = !!getSyncConfig();
  if (hasCfg) initFirebaseIfConfigured();
  if (hashId && sync.enabled) {
    subscribeSession(hashId);
  } else if (hashId && !hasCfg) {
    syncStatus('Link sesi terdeteksi. Tempel config Firebase untuk bergabung.');
    $('sync-modal').classList.remove('hidden');
  } else if (sync.enabled && state.session?.sharedId) {
    setSharedSessionId(state.session.sharedId);
    subscribeSession(state.session.sharedId);
  }
  render();
  renderAccountUI();

  // ---------- Installable app (PWA) ----------
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(err => console.warn('Service worker gagal didaftarkan:', err));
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

