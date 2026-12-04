const $ = s => document.querySelector(s);
const KEY = 'planner_tasks';
let tasks = [];
try { tasks = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { tasks = []; }
if (localStorage.getItem(KEY) === null) {
  tasks = [{ id: 1, title: 'Веб-бағдарламалау СӨЖ №1', done: false }, { id: 2, title: 'Дәріс конспектісін қарау', done: true }];
}
const save = () => localStorage.setItem(KEY, JSON.stringify(tasks));

// Тақырып (жарық/қараңғы)
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
$('#themeBtn').addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// Статистика (басты бет)
function stats() {
  if (!$('#sTotal')) return;
  const d = tasks.filter(t => t.done).length;
  $('#sTotal').textContent = tasks.length;
  $('#sDone').textContent = d;
  $('#sLeft').textContent = tasks.length - d;
}
stats();

// Тапсырмалар беті
function render() {
  const list = $('#list'); if (!list) return;
  const q = $('#search').value.trim().toLowerCase(), f = $('#filter').value;
  list.textContent = '';
  const shown = tasks.filter(t => t.title.toLowerCase().includes(q) && (f === 'all' || (f === 'done') === t.done));
  if (!shown.length) { const li = document.createElement('li'); li.textContent = 'Тапсырма табылмады.'; list.append(li); }
  shown.forEach(t => {
    const li = document.createElement('li');
    const span = document.createElement('span'); span.textContent = t.title; if (t.done) span.className = 'done';
    const ok = document.createElement('button'); ok.textContent = t.done ? 'Қайтару' : 'Орындалды';
    ok.addEventListener('click', () => { t.done = !t.done; save(); render(); });
    const del = document.createElement('button'); del.textContent = 'Жою'; del.className = 'del';
    del.addEventListener('click', () => { tasks = tasks.filter(x => x.id !== t.id); save(); render(); });
    li.append(span, ok, del); list.append(li);
  });
}
if ($('#taskForm')) {
  $('#taskForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#taskInput').value.trim();
    if (v.length < 3) { $('#taskErr').textContent = 'Тапсырма атауы кемінде 3 таңба болуы керек.'; return; }
    $('#taskErr').textContent = '';
    tasks.push({ id: Date.now(), title: v, done: false });
    save(); $('#taskInput').value = ''; render();
  });
  $('#search').addEventListener('input', render);
  $('#filter').addEventListener('change', render);
  render();
}

// Байланыс формасы
if ($('#contactForm')) {
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#name').value.trim(), email = $('#email').value.trim(), text = $('#text').value.trim();
    const msg = $('#formMsg');
    if (!name || !email || !text) { msg.className = 'err'; msg.textContent = 'Барлық міндетті өрістерді толтырыңыз.'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.className = 'err'; msg.textContent = 'Email форматы дұрыс емес.'; return; }
    localStorage.setItem('lastFeedback', JSON.stringify({ name, email, text }));
    msg.className = 'ok'; msg.textContent = 'Рахмет, ' + name + '! Хабарламаңыз қабылданды.';
    e.target.reset();
  });
}
