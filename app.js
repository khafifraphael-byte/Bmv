/* ─── STATE ──────────────────────────────────────────────── */
const S = {
  habits: [],     // {id, label, type:'start'|'stop', streak:0}
  history: [],    // {date:'YYYY-MM-DD', done:[ids], score:0}
  activeType: 'start',
  chartPeriod: 7,
  scoreRingChart: null,
  dailyScoreChart: null,
  habitsChart: null,
  radarChart: null,
};

/* ─── PERSISTENCE ────────────────────────────────────────── */
function save() {
  localStorage.setItem('habitus_habits', JSON.stringify(S.habits));
  localStorage.setItem('habitus_history', JSON.stringify(S.history));
}
function load() {
  try {
    const h = localStorage.getItem('habitus_habits');
    const hist = localStorage.getItem('habitus_history');
    if (h)    S.habits  = JSON.parse(h);
    if (hist) S.history = JSON.parse(hist);
  } catch(e) {}
}

/* ─── UTILITIES ──────────────────────────────────────────── */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }
function today() {
  const d = new Date();
  return d.toISOString().slice(0,10);
}
function formatDatePT(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', {weekday:'long', day:'numeric', month:'long'});
}
function getOrCreateTodayEntry() {
  const t = today();
  let entry = S.history.find(h => h.date === t);
  if (!entry) {
    entry = {date: t, done: [], score: 0};
    S.history.push(entry);
  }
  return entry;
}
function computeScore(doneIds) {
  const total = S.habits.length;
  if (total === 0) return 0;
  return Math.round((doneIds.length / total) * 100);
}
function computeStreak() {
  const sorted = [...S.history].sort((a,b) => b.date.localeCompare(a.date));
  let streak = 0;
  let prev = today();
  for (const entry of sorted) {
    const diff = daysBetween(entry.date, prev);
    if (diff > 1) break;
    if (entry.score > 0) { streak++; prev = entry.date; }
    else break;
  }
  return streak;
}
function computeBestStreak() {
  const sorted = [...S.history].sort((a,b) => a.date.localeCompare(b.date));
  let best = 0, cur = 0, prevDate = null;
  for (const entry of sorted) {
    if (entry.score === 0) { cur = 0; prevDate = null; continue; }
    if (!prevDate) { cur = 1; }
    else {
      const diff = daysBetween(prevDate, entry.date);
      if (diff === 1) cur++;
      else cur = 1;
    }
    if (cur > best) best = cur;
    prevDate = entry.date;
  }
  return best;
}
function daysBetween(a, b) {
  return Math.abs((new Date(b) - new Date(a)) / 86400000);
}
function datesBack(n) {
  const res = [];
  for (let i = n-1; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    res.push(d.toISOString().slice(0,10));
  }
  return res;
}
function shortDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('pt-BR', {day:'2-digit', month:'2-digit'});
}

/* ─── MOTIVATIONAL PHRASES ───────────────────────────────── */
const PHRASES = [
  "Cada dia é uma chance de ser melhor do que ontem. <strong>Você consegue.</strong>",
  "Hábitos constantes criam resultados extraordinários. <strong>Continue!</strong>",
  "A consistência é a chave do sucesso. <strong>Um passo de cada vez.</strong>",
  "Pequenas vitórias diárias constroem grandes conquistas. <strong>Siga em frente!</strong>",
  "Seu futuro eu vai agradecer pelo esforço de hoje. <strong>Não desista.</strong>",
  "A disciplina é a ponte entre metas e realizações. <strong>Você está no caminho certo.</strong>",
  "Cada hábito mantido é uma batalha vencida. <strong>Parabéns por estar aqui!</strong>",
  "O segredo é começar. Depois, é só continuar. <strong>Você já começou!</strong>",
  "Confie no processo. Os resultados virão. <strong>Mantenha o foco.</strong>",
  "Grandes transformações começam com pequenos hábitos. <strong>O seu momento é agora.</strong>",
];

/* ─── ACHIEVEMENTS ───────────────────────────────────────── */
const ACHIEVEMENTS = [
  { id:'first_day',   icon:'🌱', name:'Primeiro Passo',   desc:'Complete seu primeiro dia',    check: () => S.history.filter(h=>h.score>0).length >= 1 },
  { id:'3_streak',    icon:'🔥', name:'Em Chamas',         desc:'3 dias consecutivos',           check: () => computeStreak() >= 3 },
  { id:'7_streak',    icon:'⚡', name:'Semana Perfeita',   desc:'7 dias consecutivos',           check: () => computeStreak() >= 7 },
  { id:'14_streak',   icon:'💎', name:'Duas Semanas',      desc:'14 dias consecutivos',          check: () => computeStreak() >= 14 },
  { id:'30_streak',   icon:'👑', name:'Um Mês Incrível',   desc:'30 dias consecutivos',          check: () => computeStreak() >= 30 },
  { id:'perfect_day', icon:'💯', name:'Dia Perfeito',      desc:'100% dos hábitos em um dia',    check: () => S.history.some(h=>h.score===100) },
  { id:'5_habits',    icon:'🎯', name:'Focado',            desc:'Cadastre 5 hábitos',            check: () => S.habits.length >= 5 },
  { id:'early',       icon:'🌅', name:'Madrugador',        desc:'Registre antes das 8h',         check: () => false },
  { id:'comeback',    icon:'🦅', name:'Renascido',         desc:'Volte após 3 dias sem registro', check: () => false },
  { id:'warrior',     icon:'⚔️', name:'Guerreiro',         desc:'50 dias registrados',           check: () => S.history.filter(h=>h.score>0).length >= 50 },
];

function getUnlockedIds() {
  return ACHIEVEMENTS.filter(a => a.check()).map(a => a.id);
}

/* ─── ONBOARDING ─────────────────────────────────────────── */
document.querySelectorAll('.htab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.htab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    S.activeType = btn.dataset.type;
    document.querySelectorAll('.habit-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('panel-' + S.activeType).classList.add('active');
  });
});

document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    const label = chip.dataset.label;
    const type = chip.closest('.habit-panel').id.replace('panel-','');
    const exists = S.habits.find(h => h.label === label && h.type === type);
    if (!exists) {
      S.habits.push({id: uid(), label, type, streak: 0});
    } else {
      S.habits = S.habits.filter(h => !(h.label === label && h.type === type));
    }
    renderHabitLists();
  });
});

function addHabitFromInput(type) {
  const input = document.getElementById('input-' + type);
  const label = input.value.trim();
  if (!label) return;
  if (S.habits.find(h => h.label === label && h.type === type)) { input.value=''; return; }
  S.habits.push({id: uid(), label, type, streak: 0});
  input.value = '';
  renderHabitLists();
}
document.getElementById('input-start').addEventListener('keydown', e => { if(e.key==='Enter') addHabitFromInput('start'); });
document.getElementById('input-stop').addEventListener('keydown',  e => { if(e.key==='Enter') addHabitFromInput('stop');  });

function renderHabitLists() {
  ['start','stop'].forEach(type => {
    const ul = document.getElementById('list-' + type);
    ul.innerHTML = '';
    S.habits.filter(h => h.type === type).forEach(h => {
      const li = document.createElement('li');
      li.className = 'habit-item';
      li.innerHTML = `
        <span>${h.label}</span>
        <span class="type-pill type-${type}">${type==='start' ? 'Começar' : 'Parar'}</span>
        <button class="remove-btn" onclick="removeHabit('${h.id}')">✕</button>
      `;
      ul.appendChild(li);
    });
  });
}

function removeHabit(id) {
  S.habits = S.habits.filter(h => h.id !== id);
  renderHabitLists();
}

function launchDashboard() {
  if (S.habits.length === 0) {
    alert('Adicione pelo menos um hábito para começar!');
    return;
  }
  save();
  showDashboard();
}

function resetOnboarding() {
  document.getElementById('screen-onboarding').classList.add('active');
  document.getElementById('screen-dashboard').classList.remove('active');
  renderHabitLists();
}

/* ─── DASHBOARD ──────────────────────────────────────────── */
function showDashboard() {
  document.getElementById('screen-onboarding').classList.remove('active');
  document.getElementById('screen-dashboard').classList.add('active');
  showTab('hoje');
}

function showTab(name) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  const idx = ['hoje','progresso','conquistas'].indexOf(name);
  document.querySelectorAll('.nav-tab')[idx].classList.add('active');
  if (name === 'hoje')       renderToday();
  if (name === 'progresso')  renderProgress();
  if (name === 'conquistas') renderAchievements();
}

/* ─── TODAY ──────────────────────────────────────────────── */
function renderToday() {
  const entry = getOrCreateTodayEntry();
  const streak = computeStreak();

  document.getElementById('today-label').textContent = formatDatePT(today()).toUpperCase();
  document.getElementById('streak-headline').innerHTML =
    streak > 0 ? `<span style="color:var(--accent4)">🔥 ${streak} dias!</span>` : 'vamos começar!';

  const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];
  document.getElementById('motivation-banner').innerHTML = `"${phrase}"`;

  renderDailyList('start', entry);
  renderDailyList('stop',  entry);
  drawScoreRing(computeScore(entry.done));
}

function renderDailyList(type, entry) {
  const ul = document.getElementById('daily-' + type);
  ul.innerHTML = '';
  const habits = S.habits.filter(h => h.type === type);
  if (habits.length === 0) {
    ul.innerHTML = `<li style="color:var(--muted);font-size:.85rem;padding:12px 0">Nenhum hábito deste tipo cadastrado.</li>`;
    return;
  }
  habits.forEach(h => {
    const done = entry.done.includes(h.id);
    const li = document.createElement('li');
    li.className = 'daily-item' + (type==='stop'?' stop-type':'') + (done?' done':'');
    li.dataset.id = h.id;
    li.innerHTML = `
      <div class="habit-checkbox">
        <svg class="check-icon" viewBox="0 0 12 10" width="12" height="10">
          <path d="M1 5 L4.5 8.5 L11 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        </svg>
      </div>
      <div class="habit-info">
        <div class="habit-name">${h.label}</div>
        <div class="habit-streak">${h.streak > 0 ? `<span class="streak-fire">🔥</span> ${h.streak} dias em sequência` : 'Começando hoje'}</div>
      </div>
    `;
    li.addEventListener('click', () => toggleHabit(h.id));
    ul.appendChild(li);
  });
}

function toggleHabit(id) {
  const entry = getOrCreateTodayEntry();
  if (entry.done.includes(id)) {
    entry.done = entry.done.filter(d => d !== id);
  } else {
    entry.done.push(id);
  }
  entry.score = computeScore(entry.done);
  save();
  const el = document.querySelector(`.daily-item[data-id="${id}"]`);
  if (el) el.classList.toggle('done', entry.done.includes(id));
  drawScoreRing(entry.score);
}

function drawScoreRing(score) {
  document.getElementById('score-number').textContent = score;
  const canvas = document.getElementById('score-ring');
  const ctx = canvas.getContext('2d');
  const cx = 45, cy = 45, r = 36;
  ctx.clearRect(0, 0, 90, 90);

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 7;
  ctx.stroke();

  if (score > 0) {
    const grad = ctx.createLinearGradient(0, 0, 90, 90);
    grad.addColorStop(0, '#6C63FF');
    grad.addColorStop(1, '#00D4AA');
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + (score/100) * Math.PI * 2);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.stroke();
  }
}

function checkInDay() {
  const entry = getOrCreateTodayEntry();
  if (entry.checkedIn) { alert('Você já registrou hoje!'); return; }
  entry.checkedIn = true;
  entry.score = computeScore(entry.done);

  // update streaks
  S.habits.forEach(h => {
    if (entry.done.includes(h.id)) h.streak++;
    else h.streak = 0;
  });

  save();

  const newlyUnlocked = [];
  const prevUnlocked = JSON.parse(localStorage.getItem('habitus_unlocked') || '[]');
  const nowUnlocked = getUnlockedIds();
  nowUnlocked.forEach(id => {
    if (!prevUnlocked.includes(id)) {
      newlyUnlocked.push(id);
    }
  });
  localStorage.setItem('habitus_unlocked', JSON.stringify(nowUnlocked));

  const streakNow = computeStreak();
  const modalTitle = entry.score === 100 ? '🏆 Dia Perfeito!' : entry.score >= 50 ? '🎯 Bom trabalho!' : '📝 Dia registrado!';
  const modalBody  = `Você completou <strong>${entry.done.length} de ${S.habits.length}</strong> hábitos hoje.<br/>Score: <strong>${entry.score}%</strong> · Sequência: <strong>${streakNow} dias</strong>`;

  document.getElementById('modal-title').innerHTML = modalTitle;
  document.getElementById('modal-body').innerHTML = modalBody;

  const badgesEl = document.getElementById('modal-badges');
  badgesEl.innerHTML = '';
  newlyUnlocked.forEach(id => {
    const ach = ACHIEVEMENTS.find(a => a.id === id);
    if (ach) {
      const span = document.createElement('span');
      span.className = 'new-badge';
      span.textContent = `${ach.icon} ${ach.name} desbloqueado!`;
      badgesEl.appendChild(span);
    }
  });

  document.getElementById('modal-checkin').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal-checkin').classList.add('hidden');
  renderToday();
}

/* ─── PROGRESS ───────────────────────────────────────────── */
let currentPeriod = 7;

function setPeriod(n, btn) {
  currentPeriod = n;
  document.querySelectorAll('.ptog').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProgress();
}

function renderProgress() {
  const streak    = computeStreak();
  const best      = computeBestStreak();
  const total     = S.history.filter(h => h.score > 0).length;
  const daysWithData = S.history.filter(h => h.score > 0);
  const rate      = daysWithData.length > 0
    ? Math.round(daysWithData.reduce((s,h)=>s+h.score,0)/daysWithData.length)
    : 0;

  document.getElementById('stat-streak').textContent = streak;
  document.getElementById('stat-best').textContent   = best;
  document.getElementById('stat-total').textContent  = total;
  document.getElementById('stat-rate').textContent   = rate + '%';

  const dates = datesBack(currentPeriod);
  const scores = dates.map(d => {
    const e = S.history.find(h => h.date === d);
    return e ? e.score : 0;
  });
  const habitsCount = dates.map(d => {
    const e = S.history.find(h => h.date === d);
    return e ? e.done.length : 0;
  });
  const labels = dates.map(shortDate);

  drawLineChart('chart-score', labels, scores, 'Score (%)', '#6C63FF', '#00D4AA');
  drawBarChart('chart-habits', labels, habitsCount, 'Hábitos concluídos', '#6C63FF');
  drawHeatmap();
  drawRadar();
}

const CHART_DEFAULTS = {
  color: '#7878a0',
  borderColor: 'rgba(255,255,255,0.07)',
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1a1a26',
      titleColor: '#f0f0f8',
      bodyColor: '#7878a0',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
    }
  },
};

function drawLineChart(id, labels, data, label, c1, c2) {
  const canvas = document.getElementById(id);
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, canvas.width || 600, 0);
  grad.addColorStop(0, c1); grad.addColorStop(1, c2 || c1);
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 180);
  bgGrad.addColorStop(0, c1 + '50'); bgGrad.addColorStop(1, 'transparent');

  if (canvas._chart) canvas._chart.destroy();
  canvas._chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label,
        data,
        borderColor: grad,
        backgroundColor: bgGrad,
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: c1,
        pointBorderColor: '#0a0a0f',
        pointBorderWidth: 2,
        fill: true,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: { ticks: {color:'#7878a0', font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'} },
        y: { ticks: {color:'#7878a0', font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'}, min:0, max:100 },
      },
      ...CHART_DEFAULTS,
    }
  });
}

function drawBarChart(id, labels, data, label, color) {
  const canvas = document.getElementById(id);
  const ctx = canvas.getContext('2d');
  if (canvas._chart) canvas._chart.destroy();
  canvas._chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: 'rgba(108,99,255,0.5)',
        borderColor: '#6C63FF',
        borderWidth: 1.5,
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true,
      scales: {
        x: { ticks: {color:'#7878a0', font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'} },
        y: { ticks: {color:'#7878a0', font:{size:11}}, grid:{color:'rgba(255,255,255,0.04)'}, min:0 },
      },
      ...CHART_DEFAULTS,
    }
  });
}

function drawHeatmap() {
  const container = document.getElementById('heatmap');
  container.innerHTML = '';
  const days = datesBack(84); // 12 weeks
  const cols = {};
  days.forEach((d, i) => {
    const week = Math.floor(i / 7);
    if (!cols[week]) cols[week] = [];
    cols[week].push(d);
  });
  Object.values(cols).forEach(weekDays => {
    const col = document.createElement('div');
    col.className = 'heatmap-col';
    weekDays.forEach(d => {
      const cell = document.createElement('div');
      cell.className = 'heatmap-cell';
      const entry = S.history.find(h => h.date === d);
      if (entry) {
        const s = entry.score;
        if (s >= 75) cell.classList.add('h4');
        else if (s >= 50) cell.classList.add('h3');
        else if (s >= 25) cell.classList.add('h2');
        else if (s > 0)   cell.classList.add('h1');
      }
      cell.title = d + (entry ? ` — ${entry.score}%` : '');
      col.appendChild(cell);
    });
    container.appendChild(col);
  });
}

function drawRadar() {
  const canvas = document.getElementById('chart-radar');
  const ctx = canvas.getContext('2d');
  if (canvas._chart) canvas._chart.destroy();

  const habits = S.habits.slice(0, 8);
  if (habits.length < 3) {
    canvas.style.display = 'none';
    return;
  }
  canvas.style.display = '';

  const labels = habits.map(h => h.label.length > 18 ? h.label.slice(0,18)+'…' : h.label);
  const last14 = datesBack(14);
  const data = habits.map(h => {
    const doneCount = last14.filter(d => {
      const e = S.history.find(x => x.date === d);
      return e && e.done.includes(h.id);
    }).length;
    return Math.round((doneCount / 14) * 100);
  });

  canvas._chart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels,
      datasets: [{
        label: 'Consistência (14d)',
        data,
        backgroundColor: 'rgba(108,99,255,0.2)',
        borderColor: '#6C63FF',
        borderWidth: 2,
        pointBackgroundColor: '#00D4AA',
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      scales: {
        r: {
          angleLines: { color: 'rgba(255,255,255,0.07)' },
          grid: { color: 'rgba(255,255,255,0.07)' },
          pointLabels: { color: '#7878a0', font: {size: 11} },
          ticks: { backdropColor: 'transparent', color: '#7878a0', font:{size:9} },
          min: 0, max: 100,
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: CHART_DEFAULTS.plugins.tooltip,
      }
    }
  });
}

/* ─── ACHIEVEMENTS ───────────────────────────────────────── */
function renderAchievements() {
  const unlocked = getUnlockedIds();
  const grid = document.getElementById('achievements-grid');
  grid.innerHTML = '';

  ACHIEVEMENTS.forEach(ach => {
    const isUnlocked = unlocked.includes(ach.id);
    const card = document.createElement('div');
    card.className = 'ach-card ' + (isUnlocked ? 'unlocked' : 'locked');
    card.innerHTML = `
      ${isUnlocked ? '<div class="ach-badge">✓ Obtida</div>' : ''}
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-name">${ach.name}</div>
      <div class="ach-desc">${ach.desc}</div>
    `;
    grid.appendChild(card);
  });

  renderMilestones();
}

function renderMilestones() {
  const streak  = computeStreak();
  const total   = S.history.filter(h => h.score > 0).length;

  const milestones = [
    { name:'7 dias seguidos',   val: streak, max: 7 },
    { name:'30 dias seguidos',  val: streak, max: 30 },
    { name:'100 dias registrados', val: total, max: 100 },
    { name:'Score médio 80%',   val: avgScore(), max: 80 },
  ];

  const container = document.getElementById('milestones-list');
  container.innerHTML = '';
  milestones.forEach(m => {
    const pct = Math.min(100, Math.round((m.val / m.max) * 100));
    const div = document.createElement('div');
    div.className = 'milestone-item';
    div.innerHTML = `
      <div class="milestone-top">
        <span class="milestone-name">${m.name}</span>
        <span class="milestone-pct">${m.val}/${m.max}</span>
      </div>
      <div class="milestone-bar-bg">
        <div class="milestone-bar-fill" style="width:${pct}%"></div>
      </div>
    `;
    container.appendChild(div);
  });
}

function avgScore() {
  const days = S.history.filter(h => h.score > 0);
  if (!days.length) return 0;
  return Math.round(days.reduce((s,h)=>s+h.score,0)/days.length);
}

/* ─── INIT ───────────────────────────────────────────────── */
(function init() {
  load();
  if (S.habits.length > 0) {
    showDashboard();
  } else {
    document.getElementById('screen-onboarding').classList.add('active');
  }
})();
