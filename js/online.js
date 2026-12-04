// Онлайн тапсырмалар: REST API (JSONPlaceholder) интеграциясы
// Ескерту: $, tasks, save script.js ішінде жарияланған, сондықтан мұнда getElementById қолданылады.
const API_BASE = 'https://jsonplaceholder.typicode.com/todos';
const LOCAL_URL = 'data/todos.json';
const el = id => document.getElementById(id);

let apiItems = [];
let lastUrl = null;

class HttpError extends Error {
  constructor(status) { super('HTTP ' + status); this.status = status; }
}

function setStatus(text, bad, retry, local) {
  el('apiStatusBox').hidden = !text;
  el('apiStatusBox').classList.toggle('bad', !!bad);
  el('apiStatusText').textContent = text || '';
  el('apiRetry').hidden = !retry;
  el('apiLocal').hidden = !local;
}

async function getJson(url) {
  let res;
  try { res = await fetch(url); }
  catch (e) { throw new TypeError('network'); }   // желілік қате
  if (!res.ok) throw new HttpError(res.status);   // HTTP қате күйі
  return res.json();
}

function buildUrl() {
  const params = new URLSearchParams({ userId: el('apiUser').value });
  if (el('apiStatus').value) params.set('completed', el('apiStatus').value);
  return API_BASE + '?' + params.toString();
}

function validQuery(q) {
  if (q.length > 50) return 'Іздеу жолы 50 таңбадан аспауы тиіс.';
  if (!/^[\p{L}\p{N}\s'’.,-]*$/u.test(q)) return 'Іздеу жолында рұқсат етілмеген таңбалар бар.';
  return '';
}

async function loadTodos(url) {
  const err = validQuery(el('apiQuery').value.trim());
  el('apiErr').textContent = err;
  if (err) return;
  const isLocal = url === LOCAL_URL;
  url = url || buildUrl();
  lastUrl = url;
  el('apiDetail').hidden = true;
  el('apiList').textContent = '';
  el('apiCount').textContent = '';
  setStatus('Жүктелуде…');
  try {
    const data = await getJson(url);
    if (!Array.isArray(data)) throw new Error('format');
    apiItems = data;
    setStatus(isLocal ? 'Жергілікті резервтік деректер көрсетілуде.' : '');
    renderTodos();
  } catch (e) {
    let msg = 'Деректер пішімі дұрыс емес.';
    if (e instanceof HttpError) msg = 'Сервер қате жауап берді (код ' + e.status + ').';
    else if (e instanceof TypeError) msg = 'Желілік қате: интернет байланысын тексеріңіз.';
    setStatus(msg, true, true, !isLocal);
  }
}

function renderTodos() {
  const q = el('apiQuery').value.trim().toLowerCase();
  const list = el('apiList');
  list.textContent = '';
  const shown = apiItems.filter(t => String(t.title).toLowerCase().includes(q));
  if (!shown.length) {
    el('apiCount').textContent = 'Дерек табылмады.';
    return;
  }
  el('apiCount').textContent = 'Табылды: ' + shown.length;
  shown.forEach(t => {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = t.title;                  // textContent: HTML орындалмайды
    if (t.completed) span.className = 'done';
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = t.completed ? 'орындалған' : 'орындалмаған';
    const more = document.createElement('button');
    more.type = 'button'; more.textContent = 'Толығырақ';
    more.addEventListener('click', () => showDetail(t.id));
    const add = document.createElement('button');
    add.type = 'button'; add.textContent = 'Жоспарға қосу';
    add.addEventListener('click', () => addToPlan(t, add));
    li.append(span, tag, more, add);
    list.append(li);
  });
}

// GET /todos/{id}
async function showDetail(id) {
  const box = el('apiDetail');
  const dl = el('apiDl');
  dl.textContent = '';
  box.hidden = false;
  const note = document.createElement('dd');
  note.textContent = 'Жүктелуде…';
  dl.append(document.createElement('dt'), note);
  try {
    const t = await getJson(API_BASE + '/' + encodeURIComponent(id));
    dl.textContent = '';
    [['ID', t.id], ['Пайдаланушы', t.userId], ['Атауы', t.title], ['Күйі', t.completed ? 'орындалған' : 'орындалмаған']].forEach(([k, v]) => {
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = v;
      dl.append(dt, dd);
    });
  } catch (e) {
    dl.textContent = '';
    const dd = document.createElement('dd');
    dd.textContent = e instanceof HttpError ? 'Сервер қатесі (код ' + e.status + ').' : 'Желілік қате: мәліметті алу мүмкін болмады.';
    dl.append(document.createElement('dt'), dd);
  }
}

// API жазбасын жергілікті жоспарға қосу (script.js ішіндегі tasks және save)
function addToPlan(t, btn) {
  if (tasks.some(x => x.title === t.title)) { btn.textContent = 'Бұрын қосылған'; return; }
  tasks.push({ id: Date.now(), title: t.title, done: !!t.completed });
  save();
  btn.textContent = 'Қосылды';
  btn.disabled = true;
}

el('apiForm').addEventListener('submit', e => { e.preventDefault(); loadTodos(); });
el('apiQuery').addEventListener('input', () => { if (apiItems.length) renderTodos(); });
el('apiRetry').addEventListener('click', () => loadTodos(lastUrl));
el('apiLocal').addEventListener('click', () => loadTodos(LOCAL_URL));
