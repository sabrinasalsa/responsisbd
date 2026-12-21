const STORAGE_KEY = 'sbd_responsi_questions_v2';
const USED_KEY = 'sbd_responsi_used_v2';

const MODULE_THEMES = {
  2: 'Tema Hotel',
  3: 'Tema Gym',
  4: 'Tema Pastry',
  5: 'Tema Pastry'
};

const WHEEL_PALETTE = {
  easy: ['#16a34a', '#0f766e', '#22c55e', '#15803d', '#0d9488', '#059669'],
  medium: ['#d97706', '#ea580c', '#f59e0b', '#b45309', '#ca8a04', '#c2410c'],
  hard: ['#dc2626', '#b91c1c', '#ef4444', '#be123c', '#991b1b', '#e11d48']
};

const RING_CIRCUMFERENCE = 2 * Math.PI * 96; // 603.19

// State
let questionsData = loadQuestions();
let usedIds = loadUsed();
let currentView = 'home'; // 'home' | 'diff' | 'spin' | 'question'
let currentModule = 2;
let currentDiff = 'easy';
let currentAngle = 0;
let isSpinning = false;
let soundEnabled = true;
let audioCtx = null;

// Timer state
let timerTotalSec = 60;
let timerRemainingSec = 60;
let timerInterval = null;
let timerRunning = false;

// DOM refs
const views = {
  home: document.getElementById('homeView'),
  diff: document.getElementById('diffView'),
  spin: document.getElementById('spinView'),
  question: document.getElementById('questionView')
};

const btnHeaderBack = document.getElementById('btnHeaderBack');
const topbarSubtitle = document.getElementById('topbarSubtitle');
const headerPill = document.getElementById('headerPill');
const btnPutarLain = document.getElementById('btnPutarLain');

const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const btnSpin = document.getElementById('btnSpin');
const wheelCenterBtn = document.getElementById('wheelCenterBtn');
const btnResetPool = document.getElementById('btnResetPool');
const btnEmptyReset = document.getElementById('btnEmptyReset');
const chkRemoveAfterSpin = document.getElementById('chkRemoveAfterSpin');
const emptyState = document.getElementById('emptyState');
const stageBadge = document.getElementById('stageBadge');
const stageSubtitle = document.getElementById('stageSubtitle');

const qCodeBadge = document.getElementById('qCodeBadge');
const qDiffBadge = document.getElementById('qDiffBadge');
const qModuleLabel = document.getElementById('qModuleLabel');
const qBodyText = document.getElementById('qBodyText');

const timerDisplay = document.getElementById('timerDisplay');
const timerRingProgress = document.getElementById('timerRingProgress');
const timerStatusPill = document.getElementById('timerStatusPill');
const timerSubLabel = document.getElementById('timerSubLabel');
const btnTimerToggle = document.getElementById('btnTimerToggle');
const btnTimerAdd30 = document.getElementById('btnTimerAdd30');
const btnTimerReset = document.getElementById('btnTimerReset');

const manageModal = document.getElementById('manageModal');
const manageModule = document.getElementById('manageModule');
const manageDiff = document.getElementById('manageDiff');
const manageList = document.getElementById('manageList');
const addQuestionForm = document.getElementById('addQuestionForm');

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_QUESTIONS));
}

function loadQuestions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return cloneDefaults();
}

function saveQuestions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(questionsData));
}

function loadUsed() {
  try {
    const raw = localStorage.getItem(USED_KEY);
    if (raw) return new Set(JSON.parse(raw));
  } catch (e) { /* ignore */ }
  return new Set();
}

function saveUsed() {
  localStorage.setItem(USED_KEY, JSON.stringify([...usedIds]));
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(s / 60)).padStart(2, '0');
  const r = String(s % 60).padStart(2, '0');
  return `${m}:${r}`;
}

function cap(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function renderInlineCode(text) {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

function getAllInBucket(mod = currentModule, diff = currentDiff) {
  return (questionsData[mod] && questionsData[mod][diff]) || [];
}

function getPool(mod = currentModule, diff = currentDiff) {
  const all = getAllInBucket(mod, diff);
  if (!chkRemoveAfterSpin.checked) return all;
  return all.filter(q => !usedIds.has(q.id));
}

function getAvgDuration(mod, diff) {
  const list = getAllInBucket(mod, diff);
  if (list.length === 0) return DEFAULT_DURATIONS[diff];
  return list[0].duration || DEFAULT_DURATIONS[diff];
}

function getModuleTotal(mod) {
  return getAllInBucket(mod, 'easy').length
    + getAllInBucket(mod, 'medium').length
    + getAllInBucket(mod, 'hard').length;
}

// Navigation
function showView(name) {
  currentView = name;
  Object.keys(views).forEach(k => views[k].classList.toggle('hidden', k !== name));

  btnHeaderBack.classList.toggle('hidden', name === 'home');
  btnPutarLain.classList.toggle('hidden', name !== 'question');
  headerPill.classList.toggle('hidden', name === 'question');

  if (name === 'home') {
    stopTimer();
    topbarSubtitle.textContent = 'Pilih Modul Praktikum';
    updateHomeCounts();
  } else if (name === 'diff') {
    stopTimer();
    topbarSubtitle.textContent = 'Pilih Tingkat Kesulitan';
    headerPill.textContent = `Modul ${currentModule} · ${MODULE_THEMES[currentModule]}`;
    updateDiffView();
  } else if (name === 'spin') {
    stopTimer();
    topbarSubtitle.textContent = `Putar Roda · ${cap(currentDiff)}`;
    headerPill.textContent = `Modul ${currentModule} · ${MODULE_THEMES[currentModule]}`;
    updateSpinUI();
  } else if (name === 'question') {
    topbarSubtitle.textContent = 'Soal terpilih dan timer pengerjaan';
  }
}

function updateHomeCounts() {
  let grandTotal = 0;
  [2, 3, 4, 5].forEach(mod => {
    const total = getModuleTotal(mod);
    grandTotal += total;
    const el = document.getElementById(`homeCount${mod}`);
    if (el) el.textContent = `${total} soal`;
  });
  headerPill.textContent = `4 Modul · ${grandTotal} Soal`;
}

function updateDiffView() {
  document.getElementById('diffViewDesc').textContent =
    `Modul ${currentModule} — ${MODULE_THEMES[currentModule]} · Pilih tingkatan sebelum memutar roda nomor soal.`;

  ['easy', 'medium', 'hard'].forEach(diff => {
    const list = getAllInBucket(currentModule, diff);
    const dur = getAvgDuration(currentModule, diff);
    const min = Math.round(dur / 60);
    const key = cap(diff);
    document.getElementById(`diffTime${key}`).textContent = formatTime(dur);
    document.getElementById(`diffCount${key}`).textContent = `${list.length} Nomor`;
    document.getElementById(`diffDesc${key}`).textContent =
      `${list.length} nomor soal acak dengan durasi mulai ${min} menit.`;
  });
}

// Audio
function ensureAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
}

function playTick() {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(620, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.045);
}

function playWin() {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    const t = audioCtx.currentTime + i * 0.09;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.32);
  });
}

function playAlarm() {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;
  for (let i = 0; i < 3; i++) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    const t = audioCtx.currentTime + i * 0.25;
    osc.frequency.setValueAtTime(880, t);
    gain.gain.setValueAtTime(0.07, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  }
}

// Wheel
function drawWheel() {
  const pool = getPool();
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.min(cx, cy) - 14;

  ctx.clearRect(0, 0, w, h);

  ctx.beginPath();
  ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
  ctx.fillStyle = '#e5e7eb';
  ctx.fill();

  if (pool.length === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#f4f5f6';
    ctx.fill();
    ctx.fillStyle = '#5c666d';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Kosong', cx, cy);
    return;
  }

  const slice = (Math.PI * 2) / pool.length;
  const palette = WHEEL_PALETTE[currentDiff];

  pool.forEach((item, i) => {
    const start = currentAngle + i * slice;
    const end = start + slice;

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, end);
    ctx.closePath();
    ctx.fillStyle = palette[i % palette.length];
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start + slice / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px Inter, sans-serif';
    const label = item.label.length > 14 ? item.label.slice(0, 14) + '…' : item.label;
    ctx.fillText(label, radius - 22, 0);
    ctx.restore();
  });
}

function updateSpinUI() {
  const pool = getPool();
  const total = getAllInBucket().length;
  stageBadge.className = `stage-badge ${currentDiff}`;
  stageBadge.textContent = `Modul ${currentModule} · ${cap(currentDiff)} (${pool.length}/${total})`;

  const disabled = pool.length === 0 || isSpinning;
  btnSpin.disabled = disabled;
  wheelCenterBtn.disabled = disabled;

  if (pool.length === 0) {
    emptyState.classList.remove('hidden');
    stageSubtitle.textContent = 'Semua soal sudah terpakai';
  } else {
    emptyState.classList.add('hidden');
    stageSubtitle.textContent = `${pool.length} nomor soal siap diputar`;
  }

  drawWheel();
}

function spinWheel() {
  const pool = getPool();
  if (isSpinning || pool.length === 0) return;

  isSpinning = true;
  btnSpin.disabled = true;
  wheelCenterBtn.disabled = true;
  stageSubtitle.textContent = 'Memutar roda...';

  const slice = (Math.PI * 2) / pool.length;
  const targetIndex = Math.floor(Math.random() * pool.length);
  const pointerAngle = -Math.PI / 2;
  const extraSpins = 5 + Math.floor(Math.random() * 3);
  const targetCenter = targetIndex * slice + slice / 2;
  const finalAngleMod = (pointerAngle - targetCenter) % (Math.PI * 2);
  const normalizedStart = currentAngle % (Math.PI * 2);
  let delta = finalAngleMod - normalizedStart;
  if (delta < 0) delta += Math.PI * 2;
  const startAngle = currentAngle;
  const totalDelta = extraSpins * Math.PI * 2 + delta;

  const duration = 3800;
  const startTime = performance.now();
  let lastSliceIdx = -1;

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    currentAngle = startAngle + totalDelta * easeOutCubic(progress);
    drawWheel();

    const angleAtPointer = ((pointerAngle - currentAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const currentSliceIdx = Math.floor(angleAtPointer / slice) % pool.length;
    if (currentSliceIdx !== lastSliceIdx) {
      lastSliceIdx = currentSliceIdx;
      playTick();
    }

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      isSpinning = false;
      const selected = pool[targetIndex];
      playWin();
      if (chkRemoveAfterSpin.checked) {
        usedIds.add(selected.id);
        saveUsed();
      }
      openQuestionView(selected);
    }
  }

  requestAnimationFrame(frame);
}

// Question View & Circular Timer
function openQuestionView(item) {
  const dur = item.duration || DEFAULT_DURATIONS[currentDiff];
  const code = item.id.toUpperCase();
  qCodeBadge.textContent = `${item.label} · ${code}`;
  qDiffBadge.className = `stage-badge ${currentDiff}`;
  qDiffBadge.textContent = `${cap(currentDiff)} · ${formatTime(dur)}`;
  qModuleLabel.textContent = `Modul ${currentModule} · ${MODULE_THEMES[currentModule]}`;
  qBodyText.innerHTML = renderInlineCode(item.text);
  timerSubLabel.textContent = `Durasi ${cap(currentDiff)}`;

  setTimerDuration(dur);
  showView('question');
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
  btnTimerToggle.textContent = timerRemainingSec <= 0 ? '↺ Mulai Ulang' : '▶ Mulai Timer';
  timerStatusPill.textContent = timerRemainingSec <= 0 ? 'Selesai' : (timerRemainingSec < timerTotalSec ? 'Pause' : 'Siap');
}

function updateTimerView() {
  timerDisplay.textContent = formatTime(timerRemainingSec);
  const ratio = timerTotalSec > 0 ? Math.max(0, timerRemainingSec / timerTotalSec) : 0;
  timerRingProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
  timerRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - ratio));

  timerDisplay.classList.remove('warning', 'danger');
  if (timerRemainingSec <= 15) {
    timerDisplay.classList.add('danger');
    timerRingProgress.style.stroke = '#dc2626';
  } else if (timerRemainingSec <= 30) {
    timerDisplay.classList.add('warning');
    timerRingProgress.style.stroke = '#d97706';
  } else {
    timerRingProgress.style.stroke = '#00574d';
  }
}

function setTimerDuration(sec) {
  stopTimer();
  timerTotalSec = sec;
  timerRemainingSec = sec;
  timerStatusPill.textContent = 'Siap';
  updateTimerView();
}

function toggleTimer() {
  if (timerRunning) {
    stopTimer();
    return;
  }
  if (timerRemainingSec <= 0) timerRemainingSec = timerTotalSec;
  timerRunning = true;
  btnTimerToggle.textContent = '⏸ Pause';
  timerStatusPill.textContent = 'Berjalan';
  timerInterval = setInterval(() => {
    timerRemainingSec -= 1;
    updateTimerView();
    if (timerRemainingSec <= 0) {
      stopTimer();
      playAlarm();
      btnTimerToggle.textContent = '⏰ Waktu Habis';
      timerStatusPill.textContent = 'Habis';
    }
  }, 1000);
}

// Manage Modal
function renderManageList() {
  const mod = Number(manageModule.value);
  const diff = manageDiff.value;
  const list = getAllInBucket(mod, diff);
  manageList.innerHTML = '';

  if (list.length === 0) {
    manageList.innerHTML = '<p class="muted small" style="text-align:center;padding:12px;">Belum ada soal di kategori ini.</p>';
    return;
  }

  list.forEach(item => {
    const row = document.createElement('div');
    row.className = 'manage-item';
    const secLabel = item.duration ? `${item.duration} detik` : `default (${DEFAULT_DURATIONS[diff]}s)`;
    row.innerHTML = `
      <div>
        <div><strong>${item.label}</strong>${renderInlineCode(item.text)}</div>
        <div class="manage-item-meta">Timer: ${secLabel}</div>
      </div>
      <button class="btn btn-danger-ghost btn-sm" data-del="${item.id}">Hapus</button>
    `;
    manageList.appendChild(row);
  });

  manageList.querySelectorAll('[data-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.del;
      questionsData[mod][diff] = questionsData[mod][diff].filter(q => q.id !== id);
      usedIds.delete(id);
      saveQuestions();
      saveUsed();
      renderManageList();
      updateHomeCounts();
      if (currentView === 'diff') updateDiffView();
      if (currentView === 'spin') updateSpinUI();
    });
  });
}

// Events
document.querySelectorAll('[data-open-module]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    currentModule = Number(el.dataset.openModule);
    showView('diff');
  });
});

document.querySelectorAll('[data-open-diff]').forEach(el => {
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    currentDiff = el.dataset.openDiff;
    showView('spin');
  });
});

btnHeaderBack.addEventListener('click', () => {
  if (isSpinning) return;
  if (currentView === 'question') showView('spin');
  else if (currentView === 'spin') showView('diff');
  else showView('home');
});

btnPutarLain.addEventListener('click', () => showView('spin'));

btnSpin.addEventListener('click', spinWheel);
wheelCenterBtn.addEventListener('click', spinWheel);
chkRemoveAfterSpin.addEventListener('change', updateSpinUI);

function resetCurrentPool() {
  getAllInBucket().forEach(q => usedIds.delete(q.id));
  saveUsed();
  updateSpinUI();
}
btnResetPool.addEventListener('click', resetCurrentPool);
btnEmptyReset.addEventListener('click', resetCurrentPool);

btnTimerToggle.addEventListener('click', toggleTimer);
btnTimerReset.addEventListener('click', () => setTimerDuration(timerTotalSec));
btnTimerAdd30.addEventListener('click', () => {
  timerTotalSec += 30;
  timerRemainingSec += 30;
  updateTimerView();
});

document.getElementById('btnSound').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  document.getElementById('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
});

const btnManage = document.getElementById('btnManage');
if (btnManage) {
  btnManage.addEventListener('click', () => {
    manageModule.value = String(currentModule);
    manageDiff.value = currentDiff;
    renderManageList();
    manageModal.classList.remove('hidden');
  });
}
document.getElementById('btnCloseManage').addEventListener('click', () => manageModal.classList.add('hidden'));
manageModule.addEventListener('change', renderManageList);
manageDiff.addEventListener('change', renderManageList);

addQuestionForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const mod = Number(manageModule.value);
  const diff = manageDiff.value;
  const label = document.getElementById('inputLabel').value.trim();
  const text = document.getElementById('inputText').value.trim();
  const durVal = document.getElementById('inputDuration').value.trim();
  if (!label || !text) return;

  const newItem = {
    id: `m${mod}${diff[0]}_${Date.now().toString(36)}`,
    label,
    text
  };
  if (durVal) newItem.duration = Math.max(10, Number(durVal));

  questionsData[mod][diff].push(newItem);
  saveQuestions();
  addQuestionForm.reset();
  renderManageList();
  updateHomeCounts();
  if (currentView === 'diff') updateDiffView();
  if (currentView === 'spin') updateSpinUI();
});

document.getElementById('btnExportJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(questionsData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'soal-responsi-sbd.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('btnResetDefault').addEventListener('click', () => {
  if (!confirm('Reset semua soal kembali ke default bawaan?')) return;
  questionsData = cloneDefaults();
  usedIds.clear();
  saveQuestions();
  saveUsed();
  renderManageList();
  updateHomeCounts();
  if (currentView === 'diff') updateDiffView();
  if (currentView === 'spin') updateSpinUI();
});

manageModal.addEventListener('click', (e) => {
  if (e.target === manageModal) manageModal.classList.add('hidden');
});

// Init
showView('home');
