{
/* ===== Настройки сайта: меняйте здесь ===== */
const CFG = {
  donateUrl: '',            // ссылка на Boosty / CloudTips; пусто — кнопка скрыта
  donateText: 'Поддержать проект',
  progMinutes: 30,
  opdMinutes: 60,
  opd2Minutes: 60
};

const main = document.getElementById('app');
const bar = document.getElementById('bar');
const modal = document.getElementById('modal');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const GROUPS = {
  prog: { title: 'Программирование', about: 'Контрольные работы по Java.', sems: [['prog', 'prog2'], ['prog3']] },
  opd: { title: 'ОПД', about: 'Основы профессиональной деятельности: рубежные контроли.', sems: [['opd', 'opd2'], ['opd3', 'opd4']] }
};
const QL = c => c === 'prog3' ? KR3 : KR2;
const isHidden = w => typeof HIDDEN !== 'undefined' && HIDDEN.includes(w);
const semWorks = g => GROUPS[g].sems.map(ws => ws.filter(w => COURSES[w] && !isHidden(w)));
const COURSES = {
  prog: { group: 'prog', title: 'Программирование', name: 'Контрольная работа №1', short: 'КР №1', min: CFG.progMinutes,
    desc: 'Основы Java: ветвления, циклы, switch, строки, массивы, методы.', meta: '20 вопросов · ' + CFG.progMinutes + ' минут · максимум 1.00 балла' },
  prog2: { group: 'prog', title: 'Программирование', name: 'Контрольная работа №2', short: 'КР №2', min: 30,
    desc: 'ООП в Java: принципы SOLID, переопределение и перегрузка методов, полиморфизм, вложенные классы, порядок инициализации, исключения, enum, record, интерфейсы.', meta: '15 вопросов · 30 минут · Рекомендуем начать с вариантов 1–10.' },
  prog3: { group: 'prog', title: 'Программирование', name: 'Контрольная работа №3', short: 'КР №3', min: 20,
    desc: 'Потоки ввода-вывода java.io, коллекции, функциональные интерфейсы и лямбды, JavaFX, локализация (ResourceBundle), состояния потоков, сетевые классы, Stream API, паттерны проектирования.', meta: '10 вопросов · 20 минут · максимум 20 баллов' },
  opd3: { group: 'opd', title: 'ОПД', name: 'Рубежный контроль №3', short: 'РК №3', min: 90,
    desc: 'Программа на ассемблере БЭВМ для обработки массива: 32-битные значения, расширение знака, функция от элементов или агрегирование (сумма, минимум/максимум, логические операции). Редактор с компиляцией и пошаговым выполнением, проверка на скрытых тестах.', meta: '1 задание · 90 минут' },
  opd4: { group: 'opd', title: 'ОПД', name: 'Рубежный контроль №4', short: 'РК №4', min: 60,
    desc: 'Трассировка микропрограммы: выполнение одной команды БЭВМ по микрокомандам. Для каждой микрокоманды — её адрес, содержимое MR, значения регистров, флаги и адрес следующей микрокоманды.', meta: '1 задание · 60 минут', train: true },
  opd: { group: 'opd', title: 'ОПД', name: 'Рубежный контроль №1', short: 'РК №1', min: CFG.opdMinutes,
    desc: 'Задание 1: дерево каталогов, содержимое файлов и права доступа (в терминале).<br>Задание 2: перевод в 16-ю систему, сложение в 16-разрядном дополнительном коде, флаги C и V.', meta: '2 задания · ' + CFG.opdMinutes + ' минут' },
  micro2: { group: 'opd', title: 'ОПД', name: 'Практика · трассировка микропрограммы', short: 'Микропрограмма', min: CFG.opd2Minutes,
    desc: 'Трассировка микропрограммы БЭВМ. Введите номер варианта или выберите случайный вариант.',
    meta: 'Варианты 1–3 и 100–700 · 60 минут', train: true },
  opd2: { group: 'opd', title: 'ОПД', name: 'Рубежный контроль №2', short: 'РК №2', min: CFG.opd2Minutes,
    desc: 'Базовые команды БЭВМ. Для обращения к памяти используется только прямая абсолютная адресация.<br>Задание 1: таблица трассировки программы БЭВМ (IP, CR, AR, DR, SP, BR, AC, NZVC после каждой команды).<br>Задание 2: восстановить формулу, которую вычисляет программа.', meta: 'Варианты 1–3 и 100–700 · 2 задания · ' + CFG.opd2Minutes + ' минут', train: true }
};
let exam = store.get('krt.exam', null);
if (exam && (isHidden(exam.course) || !COURSES[exam.course])) exam = null;
let data = null, dataKey = '', timerId = null, shell = null;

function getData() {
  const key = exam.course + ':' + exam.seed + ':' + !!exam.priority + ':' + !!exam.mixed + ':' + !!exam.exam15 + ':' + !!exam.numbered + ':' + !!exam.directOnly + ':' + !!exam.compact;
  if (key !== dataKey) { data = exam.course === 'prog' ? GEN.buildProg(exam.seed) : exam.course === 'prog2' ? (exam.exam15 ? KR2.exam15(exam.seed, exam.mixed) : exam.priority ? KR2.priorityQuestions(exam.seed) : exam.mixed ? KR2.mixed(exam.seed) : KR2.build(exam.seed)) : exam.course === 'prog3' ? KR3.build(exam.seed) : exam.course === 'opd2' ? (exam.numbered ? BCOMP.adapted(+exam.v,MC.numbered(+exam.v),exam.directOnly,exam.compact) : BCOMP.buildVariant(exam.seed)) : ['opd4','micro2'].includes(exam.course) ? (exam.course === 'micro2' ? MC.numbered(+exam.v) : MC.build(exam.seed)) : exam.course === 'opd3' ? RK3.build(exam.seed) : GEN.buildOpd(exam.seed); dataKey = key; }
  return data;
}
function save() { store.set('krt.exam', exam); }
const fmtTime = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const pct = x => Math.round(x * 100) + '%';
const fmtPts = x => (Math.round(x * 100) / 100).toString().replace('.', ',');
const dateStr = t => new Date(t).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });

/* ---------- модальное окно ---------- */
function ask(html, buttons) {
  modal.innerHTML = '<div class="dlg" role="dialog" aria-modal="true"><div class="dlg-body">' + html + '</div><div class="dlg-btns">' +
    buttons.map((b, i) => '<button class="btn ' + (b.cls || '') + '" data-i="' + i + '">' + esc(b.label) + '</button>').join('') + '</div></div>';
  modal.hidden = false;
  modal.querySelectorAll('button').forEach(btn => btn.onclick = () => { modal.hidden = true; const f = buttons[+btn.dataset.i].fn; if (f) f(); });
  const first = modal.querySelector('.btn'); if (first) first.focus();
}

/* ---------- главная ---------- */
const java2Opts = () => Array.from({length: 30}, (_, i) =>
  '<option value="' + (i+1) + '">Вариант ' + (i+1) + '</option>').join('') +
  '<option value="r">Случайный вариант</option>';
const varOpts = () => '<option value="r">Случайный вариант</option>' + Array.from({ length: 20 }, (_, i) => '<option value="' + (i + 1) + '">Вариант ' + (i + 1) + '</option>').join('');
function histTable() {
  const hist = store.get('krt.hist', []).filter(h => COURSES[h.course]);
  return `<section class="band">
    <h2>Мои попытки</h2>
    ${hist.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>Дата</th><th>Работа</th><th>Вариант</th><th class="num">Результат</th></tr></thead><tbody>
      ${hist.slice().reverse().map(h => `<tr><td>${esc(dateStr(h.when))}</td><td>${esc(COURSES[h.course].title + ', ' + COURSES[h.course].short)}</td><td>${esc(h.label)}</td><td class="num"><b>${esc(h.score)}</b>${h.timeout ? ' <span class="muted">(время вышло)</span>' : ''}</td></tr>`).join('')}
      </tbody></table></div><button class="link" id="clearHist">Очистить историю</button>` : '<p class="muted">Попыток пока нет. История хранится только в этом браузере.</p>'}
  </section>`;
}
function bindHist(after) {
  const ch = document.getElementById('clearHist');
  if (ch) ch.onclick = () => ask('<p>Удалить историю попыток в этом браузере?</p>', [{ label: 'Удалить', cls: 'danger', fn: () => { store.del('krt.hist'); after(); } }, { label: 'Отмена' }]);
}
function homeTabs(current) {
  return `<nav class="tabs home-tabs" aria-label="Разделы подготовки">
    <a href="#" class="tab${current === 'tests' ? ' on' : ''}"${current === 'tests' ? ' aria-current="page"' : ''}>Подготовка к контрольным</a>
    <a href="#labs" class="tab${current === 'labs' ? ' on' : ''}"${current === 'labs' ? ' aria-current="page"' : ''}>Подготовка к лабораторным работам и эмулятор</a>
  </nav>`;
}

function renderDefenceAnswer(answer) {
  const [intro, explanation] = answer.split('{deMorgan}');
  if (!explanation) return `<p dir="auto">${esc(answer)}</p>`;
  return `<p dir="auto">${esc(intro.trim())}</p>
    <p class="lab-defence-formula" dir="ltr"><code>A ∨ B = ¬(¬A ∧ ¬B)</code></p>
    <p dir="auto">${esc(explanation.trim())}</p>`;
}

function renderLabDefence() {
  let locale;
  try { locale = localStorage.getItem('bevm.locale'); } catch {}
  if (!Object.hasOwn(LAB_DEFENCE_LANGUAGES, locale)) locale = 'ru';

  const section = document.getElementById('labDefence');
  const russianLabels = ['Язык', 'Подготовка к защите по ОПД', 'Лабораторная №',
    'Вопросы и ответы к защите лабораторной работы №',
    'Вопросы и ответы скоро появятся.'];

  function update(language) {
    const translation = LAB_DEFENCE_TRANSLATIONS[language]?.split('\n');
    const [label, heading, lab, qaHeading, notice] = translation
      ? translation[0].split('|') : russianLabels;
    const questions = translation ? translation.slice(1).map(pair => pair.split('|')) : LAB_DEFENCE[0][2];
    const openQuestions = Array.from(section.querySelectorAll('details'), item => item.open);
    const labName = number => language === 'ru' ? lab + number : lab + ' ' + number;

    section.lang = language;
    section.dir = language === 'ar' ? 'rtl' : 'ltr';
    section.innerHTML = `<div class="lab-defence-heading">
      <h2>${esc(heading)}</h2>
      <label>${esc(label)}
        <select id="labDefenceLanguage">${Object.entries(LAB_DEFENCE_LANGUAGES).map(([code, name]) =>
          `<option value="${code}" lang="${code}"${code === language ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select>
      </label>
    </div>
    <nav class="lab-defence-nav" aria-label="${esc(heading)}">
      ${LAB_DEFENCE.map(([number]) => `<a class="btn" href="#labs/defence-${number}">${esc(labName(number))}</a>`).join('')}
    </nav>
    ${LAB_DEFENCE.map(([number]) => `<section class="course lab-defence" id="defence-${number}">
      ${number === 2 ? `<h2>${esc(qaHeading)}${language === 'ru' ? '' : ' '}${number}</h2>
        ${questions.map(([question, answer], i) => `<details${openQuestions[i] ? ' open' : ''}><summary>${esc(question)}</summary>${renderDefenceAnswer(answer)}</details>`).join('')}`
        : `<h2>${esc(labName(number))}</h2><p>${esc(notice)}</p>`}
    </section>`).join('')}`;

    const selector = document.getElementById('labDefenceLanguage');
    selector.onchange = () => {
      try { localStorage.setItem('bevm.locale', selector.value); } catch {}
      update(selector.value);
      document.getElementById('labDefenceLanguage').focus({ preventScroll: true });
    };
  }

  update(locale);
}

function renderLabs() {
  stopTimer(); bar.hidden = true; document.body.className = ''; main.onclick = main.onkeydown = null;
  main.innerHTML = `<section class="band">
    ${homeTabs('labs')}
    <h1>Подготовка к лабораторным работам</h1>
    <h2>Эмулятор</h2>
    <div class="course">
      <div class="c-info"><h3>БЭВМ-NG</h3><p>Загрузка программы в HEX или на ассемблере, пошаговое выполнение и разбор трассы.</p></div>
      <div class="c-start"><a class="btn" href="emulator/help.html">Инструкция</a><a class="btn primary" href="emulator/">Открыть эмулятор</a></div>
    </div>
    <div id="labDefence"></div>
    <p><a href="https://se.ifmo.ru/courses/csbasics#labs">Задания и методические указания ИТМО</a></p>
  </section>`;
  renderLabDefence();
  const anchor = /^#labs\/(defence-[2-7])$/.exec(location.hash);
  if (anchor) document.getElementById(anchor[1]).scrollIntoView();
  else window.scrollTo(0, 0);
}

function renderHome() {
  const h = (location.hash || '').slice(1), g = h.split('-')[0];
  if (h === 'labs' || /^labs\/defence-[2-7]$/.test(h)) return renderLabs();
  if (GROUPS[g]) return renderGroup(g, h.endsWith('-2') ? 1 : 0);
  stopTimer(); bar.hidden = true; document.body.className = ''; main.onclick = main.onkeydown = null;
  main.innerHTML = `
  <section class="band">
    ${homeTabs('tests')}
    <h1>Подготовка к контрольным работам</h1>
    <p class="lede">Тренировочные варианты для 1 курса ФПИиКТ.</p>
    ${Object.keys(GROUPS).map(k => `<a class="course group" href="#${k}">
      <div class="c-info"><h2>${esc(GROUPS[k].title)}</h2><p>${esc(GROUPS[k].about)}</p>
      <p class="meta">${semWorks(k).map((ws, i) => (i + 1) + ' семестр: ' + (ws.length ? ws.map(w => esc(COURSES[w].short)).join(', ') : 'скоро')).join(' · ')}</p></div>
      <span class="btn primary">Открыть</span></a>`).join('')}
    <p class="note">Нумерованные варианты всегда одинаковые. Случайный вариант собирается заново при каждом запуске. Если время закончится, ответы сохранятся и работа будет сдана автоматически.</p>
  </section>` + histTable();
  bindHist(renderHome);
  window.scrollTo(0, 0);
}
function renderGroup(g, sem) {
  stopTimer(); bar.hidden = true; document.body.className = '';
  main.onclick = main.onkeydown = null;
  const G = GROUPS[g], works = semWorks(g)[sem];
  main.innerHTML = `
  <section class="band">
    <p class="crumbs"><a href="#">Главная</a> / ${esc(G.title)}</p>
    <h1>${esc(G.title)}</h1>
    <nav class="tabs home-tabs" aria-label="Разделы подготовки">
      ${G.sems.map((x, i) => `<a href="#${g}-${i + 1}" class="tab${i === sem ? ' on' : ''}"${i === sem ? ' aria-current="page"' : ''}>${i + 1} семестр</a>`).join('')}
      ${g === 'opd' ? '<a href="#labs" class="tab">Подготовка к лабораторным работам и эмулятор</a>' : ''}
    </nav>
    ${works.length ? '' : '<p class="muted">Скоро.</p>'}
    ${works.map(w => { const C = COURSES[w]; return `<div class="course">
      <div class="c-info"><h2>${esc(C.name)}</h2><p>${C.desc}</p><p class="meta">${esc(C.meta)}</p>
      ${g === 'prog' ? `<label class="chk"><input type="checkbox" id="guard-${w}" aria-describedby="rules-${w}"> Режим экзамена</label>
      <details class="guardRules" id="rules-${w}"><summary>Как работает режим экзамена?</summary>
Как в LMS, мы стараемся заметить попытки списывания. Смена вкладки, потеря фокуса и попытки скопировать или вставить текст попадают в отчёт на этом устройстве.</details>` : ''}
      ${C.train ? `<label class="chk"><input type="checkbox" id="tr-${w}"> ${C.trainText || 'Режим обучения: проверка и подсказка по каждой строке во время решения'}</label>` : ''}</div>
      ${w === 'opd2' ? `<form class="c-start variantEntry" id="microPick">
        <label for="v-opd2">Номер варианта</label>
        <input id="v-opd2" inputmode="numeric" placeholder="Например, 324" required autocomplete="off">
        <button class="btn primary">Начать попытку</button>
        <button type="button" class="btn" id="randomMicro">Случайный вариант</button>
      </form>` : `<div class="c-start"><label class="sr" for="v-${w}">Вариант</label><select id="v-${w}">${w === 'prog2' ? java2Opts() : varOpts()}</select><button class="btn primary" data-start="${w}">Начать попытку</button></div>`}
    </div>`; }).join('')}
  </section>` + histTable();
  const picker = document.getElementById('microPick');
  if (picker) {
    const field = document.getElementById('v-opd2');
    field.oninput = () => field.setCustomValidity('');
    picker.onsubmit = e => {
      e.preventDefault();
      const raw = field.value.trim();
      if (!/^\d{1,3}$/.test(raw) || !MC.validNumber(Number(raw))) {
        field.setCustomValidity('Введите номер от 1 до 3 или от 100 до 700.');
        field.reportValidity(); return;
      }
      startExam('opd2', String(Number(raw)), document.getElementById('tr-opd2').checked);
    };
    document.getElementById('randomMicro').onclick = () => {
      field.value = randomMicroNumber(); field.setCustomValidity(''); picker.requestSubmit();
    };
  }
  main.querySelectorAll('[data-start]').forEach(b => b.onclick = () => {
    const c = b.dataset.start, tr = document.getElementById('tr-' + c);
    startExam(c, document.getElementById('v-' + c).value, tr && tr.checked, document.getElementById('guard-' + c)?.checked);
  });
  bindHist(() => renderGroup(g, sem));
  window.scrollTo(0, 0);
}
function goHome() { exam = null; store.del('krt.exam'); renderHome(); }

// Local reminders only. Preserve the running clock and never change grades.
const reminder = document.createElement('dialog');
reminder.id = 'examReminder';
reminder.setAttribute('aria-labelledby', 'reminderTitle');
reminder.innerHTML = `<strong id="reminderTitle">👀 Куда это мы?</strong>
  <p id="reason"></p><p>Если потянуло за подсказкой, дайте своей памяти ещё один шанс. На экзамене будьте внимательнее!</p>
  <p class="muted">Таймер идёт. Баллы не снимаются.</p>
  <button class="btn primary">Вернуться к заданиям</button>`;
document.body.append(reminder);
let away = false, focusDelay;
function guarded() {
  return exam && exam.guard && !exam.finishedAt && Date.now() < exam.startedAt + exam.dur;
}
function stopGuard() {
  clearTimeout(focusDelay);
  away = false;
  reminder.close();
}
reminder.querySelector('button').onclick = () => reminder.close();
const signals = {
  hidden: 'Вкладка с контрольной была скрыта.',
  blur: 'Окно с контрольной потеряло фокус.',
  copy: 'Копирование заблокировано.',
  cut: 'Вырезание заблокировано.',
  paste: 'Вставка заблокирована.',
  drag: 'Перетаскивание текста заблокировано.'
};
function warn(kind) {
  if (!guarded()) return;
  exam.warnings++;
  const events = exam.activity ||= [];
  events.push({ms: Date.now() - exam.startedAt, kind});
  if (events.length > 200) events.shift();
  save();
  const badge = document.getElementById('warningCount');
  if (badge) badge.textContent = exam.warnings;
  reminder.querySelector('#reason').textContent = signals[kind];
  if (!reminder.open) reminder.showModal();
}
function activityReport() {
  const events = exam.activity || [];
  const rows = events.map(e => '<li><time>' + fmtTime(e.ms) + '</time> · ' + esc(signals[e.kind] || 'Событие') + '</li>').join('');
  return `<section class="activityReport"><strong>Режим экзамена · событий: ${exam.warnings}</strong>
    ${rows ? '<details><summary>Отчёт за попытку</summary><ol>' + rows + '</ol></details>' : ''}
    ${exam.warnings > events.length ? '<p>Часть событий не вошла в подробный отчёт.</p>' : ''}
    <small>События не доказывают списывание и не влияют на оценку.</small></section>`;
}
// Blur and visibilitychange often describe the same departure.
function checkFocus() {
  clearTimeout(focusDelay);
  if (!guarded()) return;
  if (!document.hidden && document.hasFocus()) { away = false; return; }
  if (away) return;
  away = true;
  warn(document.hidden ? 'hidden' : 'blur');
}
window.addEventListener('blur', () => {
  if (!guarded()) return;
  clearTimeout(focusDelay);
  focusDelay = setTimeout(checkFocus, 200);
});
window.addEventListener('focus', checkFocus);
document.addEventListener('visibilitychange', checkFocus);
for (const event of ['copy', 'cut', 'paste', 'dragstart', 'drop', 'beforeinput']) {
  main.addEventListener(event, e => {
    if (!guarded()) return;
    if (event === 'beforeinput' && !['insertFromPaste','insertFromDrop'].includes(e.inputType)) return;
    e.preventDefault();
    const kind = event === 'beforeinput' ? (e.inputType === 'insertFromPaste' ? 'paste' : 'drag')
      : event === 'drop' || event === 'dragstart' ? 'drag' : event;
    if (!reminder.open) warn(kind);
  }, true);
}

// Check for a visibility or focus transition before exposing a guarded attempt.
function verifyVisibility(ready) {
  const panel = document.createElement('dialog');
  panel.id = 'visibilityCheck';
  panel.setAttribute('aria-labelledby', 'checkTitle');
  panel.innerHTML = `<strong id="checkTitle">Проверка режима экзамена</strong>
    <p>Откройте другую вкладку в этом окне на пару секунд и вернитесь. Можно также свернуть окно и открыть его снова.</p>
    <p role="status">Ждём смены вкладки… Таймер ещё не запущен.</p>
    <p class="muted">Если кнопка неактивна, обновите страницу после отключения расширений и повторите проверку.</p>
    <button class="btn primary" disabled>Начать контрольную</button>
    <button class="btn">Отмена</button>`;
  document.body.append(panel);
  const [begin, cancel] = panel.querySelectorAll('button');
  const status = panel.querySelector('[role=status]');
  // Read current state too: the browser can deliver focus and visibility
  // events in either order, or coalesce them during a quick tab switch.
  let left = false, passed = false;
  function observe() {
    if (passed || !panel.open) return;
    if (document.hidden || document.visibilityState === 'hidden' || !document.hasFocus()) {
      left = true;
    } else if (left) {
      passed = true;
      begin.disabled = false;
      status.textContent = 'Проверка пройдена. Можно начинать!';
      begin.focus();
      detach();
    }
  }
  function changed(e) {
    if (!e.isTrusted) return;
    observe();
  }
  const poll = setInterval(observe, 150);
  function detach() {
    clearInterval(poll);
    document.removeEventListener('visibilitychange', changed, true);
    window.removeEventListener('blur', changed);
    window.removeEventListener('focus', changed);
  }
  function cleanup() {
    detach();
    window.removeEventListener('hashchange', cleanup);
    panel.close();
    panel.remove();
  }
  document.addEventListener('visibilitychange', changed, true);
  window.addEventListener('blur', changed);
  window.addEventListener('focus', changed);
  window.addEventListener('hashchange', cleanup);
  cancel.onclick = cleanup;
  panel.oncancel = cleanup;
  begin.onclick = () => {
    if (!passed || document.hidden) return;
    cleanup();
    ready();
  };
  panel.showModal();
}
function randomMicroNumber() {
  const x = Math.floor(Math.random()*604);
  return String(x<3 ? x+1 : x+97);
}
function startExam(course, v, train, guard = false) {
  if (['opd2','micro2'].includes(course) && v === 'r') v = randomMicroNumber();
  const begin = () => beginAttempt(course, v, train, guard);
  if (guard && COURSES[course].group === 'prog') verifyVisibility(begin);
  else begin();
}
function beginAttempt(course, v, train, guard) {
  // The original Java 2 seeds now appear at positions 11–30.
  const java2 = course === 'prog2';
  const fixed = java2 && v === 'r' ? 'reported-r'+(Math.random()*4294967296>>>0)
    : java2 && Number(v)<=10 ? 'reported-'+(Number(v)-1) : null;
  const seed = fixed || (v === 'r' ? (Math.floor(Math.random() * 4294967296) >>> 0) : GEN.hash(course + '-v' + (java2 ? Number(v) - 10 : v)));
  exam = { course, v, seed, train: !!train, label: (v === 'r' ? 'Случайный вариант ' + (java2 ? Number(seed.slice(10)) : seed).toString(36).toUpperCase() : 'Вариант ' + v) + (train ? (course === 'prog2' ? ' (слайды)' : ' (обучение)') : ''), startedAt: Date.now(), dur: COURSES[course].min * 60000, answers: {}, term: [], sh: course === 'opd' ? SHELL.newState() : null };
  if (guard && COURSES[course].group === 'prog') {
    exam.guard = true;
    exam.warnings = 0;
    exam.label += ' · Экзамен';
    exam.activity = [];
  }
  if (course === 'opd2') {
    exam.numbered = true;
    exam.directOnly = true;
    exam.compact = true;
  }
  if (java2) exam.exam15 = true;
  if (java2 && v === 'r') exam.mixed = true;
  if (course === 'prog2' && train) {
    exam.qi = 0; exam.qStart = exam.startedAt;
    exam.dur = getData().reduce((t, q) => t + q.secs, 0) * 1000;
  }
  save(); renderExam();
}
const slideMode = () => exam && exam.course === 'prog2' && exam.train;

/* ---------- таймер и шапка ---------- */
function stopTimer() { if (timerId) clearInterval(timerId); timerId = null; }
function tick() {
  if (slideMode()) {
    const qs = getData(); let moved = false;
    while (exam.qi < qs.length && Date.now() >= exam.qStart + qs[exam.qi].secs * 1000) { exam.qStart += qs[exam.qi].secs * 1000; exam.qi++; moved = true; }
    if (moved) { save(); if (exam.qi >= qs.length) return finish(false); renderSlide(); }
    const ql = exam.qStart + qs[exam.qi].secs * 1000 - Date.now(), t = document.getElementById('timer');
    if (t) { t.textContent = fmtTime(ql); t.classList.toggle('warn', ql < 10000); }
    const st = document.getElementById('slideTime'); if (st) st.textContent = fmtTime(ql);
    return;
  }
  const left = exam.startedAt + exam.dur - Date.now();
  const t = document.getElementById('timer');
  if (t) { t.textContent = fmtTime(left); t.classList.toggle('warn', left < 5 * 60000); }
  if (left <= 0) finish(true);
}
function renderBar() {
  bar.hidden = false; document.body.className = 'in-exam mode-' + exam.course;
  bar.innerHTML = `<div class="bar-in"><div class="bar-title">${esc(COURSES[exam.course].title)}. ${esc(COURSES[exam.course].name)}<span class="muted">${esc(exam.label)}</span></div>
    <div class="bar-time">${slideMode() ? 'На вопрос' : 'Осталось'} <b class="timer" id="timer">--:--</b>${exam.guard ? ' <small class="guardTag">Экзамен · 👀 <b id="warningCount">' + exam.warnings + '</b></small>' : ''}</div>
    <div class="bar-prog" id="progress"></div>
    <button class="btn finish" id="finishBtn">Завершить</button><button class="link" id="quitBtn">Прервать попытку</button></div>`;
  document.getElementById('finishBtn').onclick = confirmFinish;
  document.getElementById('quitBtn').onclick = () => ask('<p>Прервать попытку? Ответы не сохранятся и в историю не попадут.</p>', [{ label: 'Прервать', cls: 'danger', fn: () => { stopGuard(); const g = COURSES[exam.course].group + (semWorks(COURSES[exam.course].group)[1].includes(exam.course) ? '-2' : ''); exam = null; store.del('krt.exam'); location.hash = g; renderHome(); } }, { label: 'Продолжить' }]);
  stopTimer(); tick(); timerId = setInterval(tick, 500);
}
function confirmFinish() {
  const un = unanswered();
  ask('<h3>Завершить попытку?</h3><p>' + (un ? 'Без ответа: <b>' + un + '</b>. ' : 'Все ответы заполнены. ') + 'После завершения изменить ответы будет нельзя.</p>', [{ label: 'Завершить', cls: 'primary', fn: () => finish(false) }, { label: 'Вернуться к ответам' }]);
}
function unanswered() {
  const a = exam.answers;
  if (['prog', 'prog2', 'prog3'].includes(exam.course)) return getData().filter((q, i) => { const x = a[i]; return x == null || x === '' || (Array.isArray(x) && !x.length) || (q.type === 'cats' && Object.values(x).filter(Boolean).length < q.items.length); }).length;
  if (exam.course === 'opd3') return (a.code || '').trim() ? 0 : 1;
  if (['opd4','micro2'].includes(exam.course)) { const v = getData(), m = a.m || {}; let n = 0; v.rows.forEach((r, i) => MC.COLS.forEach(c => { if (!m[i + '|' + c]) n++; })); return n; }
  if (exam.course === 'opd2') { const v = getData(); let n = a.f == null ? 1 : 0; v.rows.forEach((r, i) => BCOMP.COLS.forEach(c => { const x = (a.t || {})[i + c]; if (x == null || x === '') n++; })); return n; }
  return ['a', 'b', 's', 'C', 'V'].filter(k => a[k] == null || a[k] === '').length;
}

/* ---------- экзамен: программирование ---------- */
function renderProg() {
  const qs = getData(), a = exam.answers;
  main.innerHTML = '<section class="band exam"><div class="sheet"><ol class="qlist">' + qs.map((q, i) => {
    let inp = '';
    if (q.type === 'text') inp = `<input class="ans" data-q="${i}" value="${esc(a[i] || '')}" placeholder="${exam.course === 'prog2' ? 'Мой ответ' : 'Введите строку'}" autocomplete="off" spellcheck="false" aria-label="Ответ на вопрос ${i + 1}">`;
    else if (q.type === 'single') inp = '<div class="opts">' + q.opts.map((o, j) => `<label class="opt"><input type="radio" name="q${i}" data-q="${i}" value="${j}" ${a[i] === j ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('') + '</div>';
    else if (q.type === 'cats') inp = '<div class="cats">' + q.items.map((it, k) => `<label class="catrow"><span>${esc(it)}</span><select data-q="${i}" data-k="${k}"><option value="">— категория —</option>${q.cats.map(c => `<option ${(a[i] || {})[k] === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label>`).join('') + '</div>';
    else inp = '<div class="opts">' + q.opts.map((o, j) => `<label class="opt"><input type="checkbox" data-q="${i}" value="${j}" ${(a[i] || []).includes(j) ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('') + '</div>';
    return `<li class="q" id="q${i}"><h3><span class="qn">${i + 1}.</span> ${esc(q.prompt)}</h3>
      ${q.pre ? `<pre class="code">${esc(q.pre)}</pre><p class="call">Код:</p>` : ''}${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}${q.call ? `<p class="call">${esc(q.call)}</p>` : ''}${q.note ? `<p class="call">${esc(q.note)}</p>` : ''}
      ${q.type === 'multi' ? '<details class="howto"><summary>Как оценивается?</summary><p>Балл = (верно отмеченные − неверно отмеченные) / число верных вариантов, но не меньше нуля.</p></details>' : ''}
      ${q.pts ? `<p class="pts">Баллы за вопрос: ${q.pts.toFixed(2)}</p>` : ''}${inp}</li>`;
  }).join('') + '</ol><div class="endrow"><button class="btn primary" id="finish2">Завершить попытку</button></div></div></section>';
  main.oninput = main.onchange = e => {
    const el = e.target; if (!el.dataset || el.dataset.q == null) return;
    const i = +el.dataset.q;
    if (el.type === 'radio') exam.answers[i] = +el.value;
    else if (el.type === 'checkbox') exam.answers[i] = [...main.querySelectorAll('input[type=checkbox][data-q="' + i + '"]:checked')].map(x => +x.value);
    else if (el.dataset.k != null) exam.answers[i] = Object.assign({}, exam.answers[i], { [el.dataset.k]: el.value });
    else exam.answers[i] = el.value;
    save(); updProgress();
  };
  document.getElementById('finish2').onclick = confirmFinish;
  updProgress();
}
function updProgress() {
  const p = document.getElementById('progress'); if (!p) return;
  const total = ['prog', 'prog2', 'prog3'].includes(exam.course) ? getData().length : exam.course === 'opd2' ? getData().rows.length * 8 + 1 : ['opd4','micro2'].includes(exam.course) ? getData().rows.length * MC.COLS.length : exam.course === 'opd3' ? 1 : 5, done = total - unanswered();
  if (exam.course === 'opd3') { p.textContent = (exam.answers.code || '').trim() ? 'Код сохранён' : 'Код не написан'; return; }
  p.textContent = (exam.course === 'opd2' || ['opd4','micro2'].includes(exam.course) ? 'Заполнено ' : 'Отвечено ') + done + ' из ' + total;
}

/* ---------- экзамен: программирование КР2 (по одному вопросу) ---------- */
function renderSlide() {
  const qs = getData(), i = exam.qi, q = qs[i], a = exam.answers, last = i === qs.length - 1;
  let inp;
  if (q.type === 'text') inp = `<input class="ans" data-q="${i}" value="${esc(a[i] || '')}" placeholder="Мой ответ" autocomplete="off" spellcheck="false" aria-label="Ответ">`;
  else inp = '<div class="opts">' + q.opts.map((o, j) => `<label class="opt"><input type="checkbox" data-q="${i}" value="${j}" ${(a[i] || []).includes(j) ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('') + '</div>';
  main.innerHTML = `<section class="band exam"><div class="sheet slide">
    <div class="slide-top"><h2><span class="qn">${i + 1}.</span> ${esc(q.prompt)}</h2><div class="slide-clock"><span class="muted">Вопрос ${i + 1} из ${qs.length}</span><b id="slideTime">--:--</b></div></div>
    ${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}
    ${q.type === 'multi' ? '<p class="pts">Отметьте все подходящие варианты</p>' : '<p class="pts">Введите ответ</p>'}
    ${inp}
    <div class="endrow"><button class="btn primary" id="nextQ">${last ? 'Завершить' : 'Следующий вопрос'}</button></div>
  </div><p class="note">На каждый вопрос своё время, по его окончании вопрос сменится сам. Вернуться к прошлому вопросу нельзя.</p></section>`;
  main.oninput = main.onchange = e => {
    const el = e.target; if (!el.dataset || el.dataset.q == null) return;
    const k = +el.dataset.q;
    if (el.type === 'checkbox') exam.answers[k] = [...main.querySelectorAll('input[type=checkbox][data-q="' + k + '"]:checked')].map(x => +x.value);
    else exam.answers[k] = el.value;
    save(); updProgress();
  };
  document.getElementById('nextQ').onclick = () => {
    exam.qi++; exam.qStart = Date.now(); save();
    if (exam.qi >= qs.length) finish(false); else { renderSlide(); tick(); }
  };
  const f = main.querySelector('.ans'); if (f) f.focus();
  updProgress(); window.scrollTo(0, 0);
}

/* ---------- экзамен: ОПД ---------- */
function treeHtml(nodes) {
  const root = { c: {} };
  nodes.forEach(n => { let cur = root; n.path.split('/').forEach(x => { cur.c[x] = cur.c[x] || { c: {}, n: null }; cur = cur.c[x]; }); cur.n = n; });
  const lines = [];
  const go = (node, pre) => { const ks = Object.keys(node.c).sort(); ks.forEach((k, i) => { const ch = node.c[k], last = i === ks.length - 1; lines.push([pre + (last ? '└── ' : '├── ') + k, ch.n && ch.n.type === 'd']); go(ch, pre + (last ? '    ' : '│   ')); }); };
  lines.push(['lab0', true]); go(root.c.lab0, '');
  const w = Math.max(...lines.map(l => l[0].length)) + 3;
  return lines.map(([t, d]) => esc(t.padEnd(w)) + `<span class="${d ? 'kd' : 'kf'}">${d ? 'каталог' : 'файл'}</span>`).join('\n');
}
function fileTextHtml(text) {
  return `<div class="file-text" translate="no">${esc(text)}</div><small class="hint">${text.includes('\n') ? 'Несколько строк' : 'Одна строка'} (${text.split('\n').length})</small>`;
}
function renderOpd() {
  const d = getData(), a = exam.answers;
  shell = new SHELL.Shell(exam.sh);
  const nodes = d.nodes.filter(n => n.path !== 'lab0');
  const content = nodes.filter(n => n.type === 'f').map(n => `<tr><td class="path">${esc(n.path)}</td><td class="content">${fileTextHtml(n.content)}</td></tr>`).join('');
  const perms = nodes.map(n => `<tr><td class="path">${esc(n.path)} <span class="${n.type === 'd' ? 'kd' : 'kf'}">${n.type === 'd' ? 'каталог' : 'файл'}</span></td><td>${esc(GEN.permText(n))}</td></tr>`).join('');
  main.innerHTML = `<section class="band exam opd">
  <div class="opd-grid">
    <div class="sheet task">
      <h2>Задание 1</h2>
      <p>В домашнем каталоге создайте приведённое ниже дерево каталогов и файлов (справа от каждого имени указано, каталог это или файл), запишите в файлы указанное содержимое и установите права доступа.</p>
      <h3>1) Дерево каталогов</h3>
      <pre class="tree">${treeHtml(d.nodes)}</pre>
      <h3>2) Содержимое файлов</h3>
      <div class="scroll"><table class="tbl spec"><thead><tr><th>Файл</th><th>Содержимое</th></tr></thead><tbody>${content}</tbody></table></div>
      <h3>3) Права доступа</h3>
      <div class="scroll"><table class="tbl spec"><thead><tr><th>Объект</th><th>Права</th></tr></thead><tbody>${perms}</tbody></table></div>
      <p class="hint">Длинная строка может переноситься на экране. Число строк указано под содержимым. Для настоящего перевода строки используйте <code>echo -e "строка1\\nстрока2" &gt; файл</code></p>
    </div>
    <div class="termwrap">
      <div class="term-title">student@helios: ~</div>
      <div class="term" id="term"><div class="term-out" id="tout"></div>
      <div class="term-line"><span class="ps1" id="ps1"></span><input id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Команда терминала"></div></div>
      <div class="term-tools"><span class="muted">help — список команд, ↑↓ — история</span><button class="link" id="resetFs">Сбросить файловую систему</button></div>
    </div>
  </div>
  <div class="sheet task t2">
    <h2>Задание 2</h2>
    <p>Процессор 16-разрядный, числа представлены в дополнительном коде. Переведите числа <b>A = ${d.A}</b> и <b>B = ${d.B}</b> в шестнадцатеричную систему счисления, выполните сложение <b>A + B</b> и определите значения флагов <b>C</b> (перенос) и <b>V</b> (переполнение).</p>
    <div class="fields">
      ${[['a', 'A (16)'], ['b', 'B (16)'], ['s', 'A + B (16)']].map(([k, l]) => `<label class="fld"><span>${l}</span><input class="hexin" data-k="${k}" value="${esc(a[k] || '')}" maxlength="8" placeholder="0000" autocomplete="off" spellcheck="false"></label>`).join('')}
      ${['C', 'V'].map(k => `<label class="fld"><span>${k}</span><select data-k="${k}"><option value="">—</option><option value="0" ${a[k] === '0' ? 'selected' : ''}>0</option><option value="1" ${a[k] === '1' ? 'selected' : ''}>1</option></select></label>`).join('')}
    </div>
  </div>
  <div class="endrow"><button class="btn primary" id="finish2">Завершить попытку</button></div>
  </section>`;
  main.oninput = main.onchange = e => { const k = e.target.dataset && e.target.dataset.k; if (!k) return; exam.answers[k] = e.target.value; save(); updProgress(); };
  document.getElementById('finish2').onclick = confirmFinish;
  document.getElementById('resetFs').onclick = () => ask('<p>Удалить всё, что создано в терминале, и начать задание 1 заново? Таймер не сбрасывается.</p>', [{ label: 'Сбросить', cls: 'danger', fn: () => { exam.sh = SHELL.newState(); exam.term = []; save(); renderOpd(); } }, { label: 'Отмена' }]);
  setupTerm(); updProgress();
}

let histIdx = -1;
function setupTerm() {
  const out = document.getElementById('tout'), inp = document.getElementById('tin'), ps1 = document.getElementById('ps1');
  const prompt = () => 'student@helios:' + exam.sh.cwd.replace(SHELL.HOME, '~') + '$';
  const draw = () => {
    out.innerHTML = exam.term.map(l => '<div class="tl ' + l.k + '">' + (l.k === 'cmd' ? '<span class="ps1">' + esc(l.p) + '</span> ' : '') + esc(l.t) + '</div>').join('');
    ps1.textContent = prompt();
    const box = document.getElementById('term'); box.scrollTop = box.scrollHeight;
  };
  const runLine = line => {
    exam.term.push({ k: 'cmd', p: prompt(), t: line });
    if (line.trim()) {
      const res = shell.run(line);
      res.forEach(r => { if (r.k === 'clear') exam.term = []; else exam.term.push(r); });
    }
    if (exam.term.length > 400) exam.term = exam.term.slice(-400);
  };
  const cmds = () => exam.term.filter(l => l.k === 'cmd' && l.t.trim()).map(l => l.t);
  inp.onkeydown = e => {
    if (e.key === 'Enter') { e.preventDefault(); runLine(inp.value); inp.value = ''; histIdx = -1; save(); draw(); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const h = cmds(); if (!h.length) return; e.preventDefault();
      histIdx = e.key === 'ArrowUp' ? (histIdx < 0 ? h.length - 1 : Math.max(0, histIdx - 1)) : (histIdx < 0 ? -1 : histIdx + 1);
      if (histIdx >= h.length) histIdx = -1;
      inp.value = histIdx < 0 ? '' : h[histIdx];
    } else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); exam.term = []; save(); draw(); }
  };
  inp.onpaste = e => {
    const t = (e.clipboardData || window.clipboardData).getData('text');
    if (!t || !/\n/.test(t)) return;
    e.preventDefault();
    const lines = (inp.value + t).replace(/\r/g, '').split('\n');
    const lastPart = lines.pop();
    lines.forEach(runLine); inp.value = lastPart; save(); draw();
  };
  document.getElementById('term').onclick = () => { if (!window.getSelection().toString()) inp.focus(); };
  if (!exam.term.length) exam.term.push({ k: 'out', t: 'Вы в домашнем каталоге. Список доступных команд: help' });
  draw();
}

/* ---------- экзамен: ОПД РК2 ---------- */
function traceTable(v, mode) { // mode: 'exam' | 'review'
  const a = exam.answers, t = a.t || {}, shown = a.shown || {};
  const head = '<tr><th>Адрес</th><th>Команда/данные</th>' + BCOMP.COLS.map(c => '<th>' + c + '</th>').join('') + (mode === 'exam' && exam.train ? '<th></th><th></th>' : '') + '</tr>';
  const body = BCOMP.listing(v).map(r => {
    if (r.data) return `<tr class="data"><td>${r.addr}</td><td>${r.text}</td>${BCOMP.COLS.map(() => '<td></td>').join('')}${mode === 'exam' && exam.train ? '<td></td><td></td>' : ''}</tr>`;
    const i = r.i, exp = v.rows[i];
    const cells = BCOMP.COLS.map(c => {
      const val = t[i + c] || '';
      if (mode === 'exam') return `<td><input class="tc" ${shown[i] ? 'readonly' : ''} data-r="${i}" data-c="${c}" value="${esc(val)}" maxlength="4" autocomplete="off" spellcheck="false" aria-label="${c}, ${r.addr}"></td>`;
      const ok = !shown[i] && BCOMP.checkCell(c, val, exp[c]);
      return ok ? `<td class="cok">${esc(exp[c])}</td>` : `<td class="cbad"><s>${esc(val || '—')}</s><b>${esc(exp[c])}</b></td>`;
    }).join('');
    const btns = mode === 'exam' && exam.train ? shown[i] ? '<td colspan="2">Подсказка</td>' : `<td><button class="mini" data-check="${i}">Проверить</button></td><td><button class="mini" data-show="${i}">Показать</button></td>` : '';
    return `<tr class="cmd${shown[i] ? ' shown' : ''}" id="row${i}"><td>${r.addr}</td><td class="mn">${esc(r.text)}</td>${cells}${btns}</tr>`;
  }).join('');
  const tools = mode === 'exam' && exam.train ? `
    <button id="checkTrace" class="btn" type="button">Проверить всё</button>
    <output id="traceStats" aria-live="polite"></output>
    <small>Строки, открытые кнопкой «Показать», не дают баллов.</small>` : '';
  return `<div class="tracePanel"><div class="scroll"><table class="trace" aria-label="Трассировка БЭВМ">${head}${body}</table></div>${tools}</div>`;
}
function adaptedStart(v) {
  const t=v.source, H=MC.hx;
  return `<p class="hint">Учебная адаптация. Исходная команда ${esc(t.mnem)} (${t.code}) по адресу ${H(t.ip,3)}. MEM[${H(t.watch,3)}] = ${H(t.value,4)}. Остальные незаданные ячейки равны 0000.</p>
    ${v.relocated ? '<p>После исходной команды находятся данные. Исходный IP = '+H(t.ip,3)+'. Запустите программу с адреса 740. Для той же операции с тем же операндом указатель скопирован в MEM[73F] = '+H(t.value,4)+', смещение изменено на FE.</p>' : ''}
    <div class="scroll"><table class="trace"><tr>${BCOMP.COLS.map(c=>'<th>'+c+'</th>').join('')}</tr>
    <tr>${[H(v.start,3),H(t.cr,4),H(t.ar,3),H(t.dr,4),H(t.sp,3),H(t.br,4),H(t.ac,4),MC.nzvc(t.ps)].map(x=>'<td style="padding:0 10px">'+x+'</td>').join('')}</tr></table></div>`;
}
function renderOpd2() {
  const v = getData(), a = exam.answers;
  a.t = a.t || {}; a.shown = a.shown || {};
  main.innerHTML = `<section class="band exam opd2">
  <div class="sheet task">
    <h2>Задание 1</h2>
    <p>В памяти БЭВМ находятся программа и данные. Программа запускается с адреса, отмеченного знаком «+». ${v.source ? '' : 'Перед запуском AC = 0000, SP = 000, NZVC = 0100.'} Заполните таблицу трассировки: значения регистров <b>после выполнения</b> каждой команды.</p>
    <p class="hint">IP, AR, SP — три шестнадцатеричные цифры, CR, DR, BR, AC — четыре. NZVC — четыре бита, например <code>1001</code> (можно и в виде <code>N--C</code>).</p>
    ${v.source ? adaptedStart(v) : ''}
    ${traceTable(v, 'exam')}
  </div>
  <div class="sheet task t2">
    <h2>Задание 2</h2>
    <p>Какую формулу вычисляет программа? A — ячейка ${BCOMP.hx(v.aA, 3)}, B — ячейка ${BCOMP.hx(v.aB, 3)}, результат C записывается в ячейку ${BCOMP.hx(v.aC, 3)}.</p>
    <label for="formula">Введите формулу для C</label>
    <input id="formula" class="ans" maxlength="120" spellcheck="false" autocomplete="off" placeholder="Например, C = 2*A - B + 1" value="${typeof a.f === 'string' ? esc(a.f) : ''}">
    <details ${typeof a.f === 'number' ? 'open' : ''}><summary>Или выбрать из вариантов ответа</summary>
    <div class="opts">${v.options.list.map((o, j) => `<label class="opt"><input type="radio" name="f" data-f="${j}" ${a.f === j ? 'checked' : ''}><span>${esc(o)}</span></label>`).join('')}</div></details>
  </div>
  <div class="endrow"><button class="btn primary" id="finish2">Завершить попытку</button></div>
  </section>`;
  main.oninput = main.onchange = e => {
    const el = e.target;
    if (el.id === 'formula') {
      a.f = el.value.trim() ? el.value : null;
      main.querySelectorAll('[data-f]').forEach(x=>x.checked=false);
    } else if (el.dataset.f != null) { a.f = +el.dataset.f; document.getElementById('formula').value = ''; }
    else if (el.dataset.r != null) { el.value = el.value.toUpperCase(); a.t[el.dataset.r + el.dataset.c] = el.value; el.classList.remove('ok', 'bad'); }
    else return;
    save(); updProgress();
  };
  main.onkeydown = e => {
    const el = e.target; if (el.dataset.r == null) return;
    const i = +el.dataset.r, k = BCOMP.COLS.indexOf(el.dataset.c);
    let ni = i, nk = k;
    if (e.key === 'Enter' || (e.key === 'ArrowRight' && el.selectionStart === el.value.length)) nk++;
    else if (e.key === 'ArrowLeft' && el.selectionStart === 0) nk--;
    else if (e.key === 'ArrowDown') ni++; else if (e.key === 'ArrowUp') ni--; else return;
    if (nk >= BCOMP.COLS.length) { nk = 0; ni++; } if (nk < 0) { nk = BCOMP.COLS.length - 1; ni--; }
    const nx = main.querySelector(`input[data-r="${ni}"][data-c="${BCOMP.COLS[nk]}"]`);
    if (nx) { e.preventDefault(); nx.focus(); nx.select(); }
  };
  const stats = main.querySelector('#traceStats');
  if (stats) {
    const checked = a.checked || (a.checked = {});
    const refresh = () => {
      let correct = 0, total = 0;
      for (const input of main.querySelectorAll('input.tc')) {
        const {r,c} = input.dataset;
        const active = checked[r] && !a.shown[r];
        const ok = active && BCOMP.checkCell(c, input.value, v.rows[r][c]);
        input.classList.toggle('ok', !!ok);
        input.classList.toggle('bad', !!active && !ok);
        if (active) total++;
        if (ok) correct++;
      }
      stats.textContent = 'Верно ячеек: ' + correct + ' / ' + total + ' (' + (total ? 100*correct/total : 0).toFixed(2) + '%) · Проверок: ' + (a.checks || 0);
    };
    refresh();
    const edit = main.oninput;
    main.oninput = main.onchange = e => {
      edit(e);
      if (e.target.dataset.r != null && checked[e.target.dataset.r]) {
        delete checked[e.target.dataset.r]; refresh(); save();
      }
    };
    main.onclick = e => {
      // Browser translation can wrap the button label in nested elements.
      const button = e.target.closest('.tracePanel button');
      if (!button) return;
      const {show, check} = button.dataset;
      if (show != null) {
        const row = button.closest('tr');
        for (const input of row.querySelectorAll('input.tc')) {
          const col = input.dataset.c;
          input.value = a.t[show + col] = v.rows[show][col];
          input.readOnly = true;
        }
        row.classList.add('shown');
        row.deleteCell(-1);
        const label = row.cells[row.cells.length - 1];
        label.colSpan = 2;
        label.textContent = 'Подсказка';
        a.shown[show] = true;
        save(); refresh(); updProgress(); return;
      }
      if (check != null) checked[check] = true;
      else if (button.id === 'checkTrace') v.rows.forEach((_,i)=>checked[i]=true);
      else return;
      a.checks = (a.checks || 0) + 1;
      refresh(); save();
    };
  } else main.onclick = null;
  document.getElementById('finish2').onclick = confirmFinish;
  updProgress();
}
// Parse linear expressions as [A coefficient, B coefficient, constant].
function matchesFormula(input, expected) {
  const s = input.toUpperCase().replace(/А/g,'A').replace(/В/g,'B').replace(/С/g,'C')
    .replace(/\s/g,'').replace(/^C=/,'').replace(/[×·]/g,'*').replace(/−/g,'-')
    .replace(/(\d)(?=[AB(])/g,'$1*');
  if (!s || s.length > 200) return false;
  let i = 0;
  function atom() {
    if (s[i] === '-') { i++; return atom().map(x=>-x); }
    if (s[i] === '(') { i++; const v=sum(); if(s[i++]!==')') throw Error(); return v; }
    if (s[i] === 'A') { i++; return [1,0,0]; }
    if (s[i] === 'B') { i++; return [0,1,0]; }
    const n = /^\d{1,8}/.exec(s.slice(i));
    if (!n) throw Error();
    i+=n[0].length; return [0,0,+n[0]];
  }
  function term() {
    let v=atom();
    while (s[i]==='*') {
      i++; let w=atom();
      if (w[0] || w[1]) [v,w]=[w,v];
      if (w[0] || w[1]) throw Error();
      v=v.map(x=>x*w[2]);
      if (!v.every(Number.isSafeInteger)) throw Error();
    }
    return v;
  }
  function sum() {
    let v=term();
    while (s[i]==='+' || s[i]==='-') {
      const sign=s[i++]==='+' ? 1 : -1, w=term();
      v=v.map((x,k)=>x+sign*w[k]);
      if (!v.every(Number.isSafeInteger)) throw Error();
    }
    return v;
  }
  try {
    const [a,b,c]=sum();
    return i===s.length && a===expected.a && b===expected.b && c===expected.c;
  } catch { return false; }
}
function gradeOpd2() {
  const v = getData(), a = exam.answers, t = a.t || {}, shown = a.shown || {};
  let ok = 0, tot = 0;
  v.rows.forEach((r, i) => BCOMP.COLS.forEach(c => { tot++; if (!shown[i] && BCOMP.checkCell(c, t[i + c], r[c])) ok++; }));
  const t1 = ok / tot, t2 = (typeof a.f === "string" ? matchesFormula(a.f,v.lin) : a.f === v.options.correct) ? 1 : 0;
  return { ok, tot, t1, t2, total: 0.8 * t1 + 0.2 * t2 };
}

const MCH = { mp: 'MP до', mem: '', mr: 'MR', ip: 'IP', cr: 'CR', ar: 'AR', dr: 'DR', sp: 'SP', br: 'BR', ac: 'AC', nzvc: 'NZVC', mp2: 'MP после' };
function mcTable(v, mode) {
  const a = exam.answers, m = a.m || {}, shown = a.shown || {}, tr = mode === 'exam' && exam.train;
  const head = '<tr><th>№</th>' + MC.COLS.map(c => '<th>' + (c === 'mem' ? 'MEM ' + MC.hx(v.watch, 3) : MCH[c]) + '</th>').join('') + (tr ? '<th></th><th></th><th></th>' : '') + (mode === 'review' ? '<th>Микрокоманда</th>' : '') + '</tr>';
  const body = v.rows.map((exp, i) => {
    const cells = MC.COLS.map(c => {
      const val = m[i + '|' + c] || '';
      if (mode === 'exam') return `<td><input class="tc${c === 'mr' ? ' w10' : c.startsWith('mp') ? ' w2' : ''}" ${shown[i] ? 'readonly' : ''} data-i="${i}" data-c="${c}" value="${esc(val)}" maxlength="${MC.WID[c]}" autocomplete="off" spellcheck="false" aria-label="${MCH[c] || 'Ячейка'}, строка ${i + 1}"></td>`;
      if (shown[i]) return '<td title="Подсказка · без баллов">' + esc(exp[c]) + '</td>';
      const ok = MC.norm(c, val) === exp[c];
      return ok ? `<td class="cok">${esc(exp[c])}</td>` : `<td class="cbad"><s>${esc(val || '—')}</s><b>${esc(exp[c])}</b></td>`;
    }).join('');
    const btns = tr && shown[i] ? '<td colspan="3">Подсказка · без баллов</td>' : tr ? `<td><button class="mini" data-copy="${i}" title="Скопировать регистры из строки выше">↓</button></td><td><button class="mini" data-check="${i}">Проверить</button></td><td><button class="mini" data-show="${i}">Показать</button></td>` : '';
    const d = mode === 'review' ? `<td class="mn">${esc((MC.LB[parseInt(exp.mp, 16)] ? MC.LB[parseInt(exp.mp, 16)] + ': ' : '') + exp.desc)}</td>` : '';
    return `<tr class="cmd${shown[i] ? ' shown' : ''}"><td>${i + 1}${shown[i] && mode === 'review' ? ' · подсказка' : ''}</td>${cells}${btns}${d}</tr>`;
  }).join('');
  const H = MC.hx;
  const initial = ['—', H(v.value ?? v.ip,4), '0000000000', H(v.ip,3), H(v.cr,4), H(v.ar,3), H(v.dr,4), H(v.sp,3), H(v.br,4), H(v.ac,4), MC.nzvc(v.ps), '01'];
  return '<div class="scroll microScroll"><table class="trace mct"><thead>' + head + '</thead><tbody><tr class="data"><td>Старт</td>' +
    initial.map(x=>'<td>'+x+'</td>').join('') + '</tr>' + body + '</tbody></table></div>';
}
function mcListing() {
  return '<details class="mclist"><summary>Микропрограмма БЭВМ</summary><div class="scroll"><table class="trace"><tr><th>Адрес</th><th>МК</th><th>Метка</th><th>Действие</th></tr>' +
    MC.W.map((w, i) => `<tr><td>${MC.hx(i, 2)}</td><td style="padding:0 8px">${w}</td><td style="padding:0 8px">${esc(MC.LB[i])}</td><td class="mn">${esc(MC.D[i])}</td></tr>`).join('') + '</table></div></details>';
}
function renderOpd4() {
  const v = getData(), a = exam.answers;
  a.m = a.m || {}; a.shown = a.shown || {};
  main.innerHTML = `<section class="band exam opd2">
  <div class="sheet task">
    <h2>Трассировка · ${esc(exam.label)}</h2>
    <p>По адресу ${MC.hx(v.ip, 3)} находится команда <b>${esc(v.mnem)}</b> (код <code>${v.code}</code>), в ячейке ${MC.hx(v.watch, 3)} записано <code>${MC.hx(v.value ?? v.ip, 4)}</code>. Остальные ячейки памяти содержат 0000. Начальное состояние указано в строке «Старт».</p>
    ${v.special ? '<p class="hint">Вариант 2: в исходном тренажёре путь к ASR отличается от стандартного листинга. После 07 идут 7D, 7E и 89.</p>' : ''}
    <p>Выполните команду по тактам (по одной микрокоманде) до останова. Для каждой микрокоманды укажите: адрес микрокоманды (МП), содержимое ячейки ${MC.hx(v.watch, 3)}, MR и значения регистров <b>после выполнения</b> микрокоманды, адрес следующей микрокоманды.</p>
    <p class="hint">МП — две шестнадцатеричные цифры, MR — десять, IP, AR, SP — три, остальные регистры — четыре. NZVC — четыре бита, например <code>0101</code>. Строк в таблице столько же, сколько микрокоманд будет выполнено.</p>
    ${exam.train ? '<p class="hint">↓ переносит значения из предыдущей строки в пустые поля. В первой строке используйте ↓ для копирования из «Старт». После «Показать» строка не приносит баллов.</p>' : ''}
    ${mcListing()}
    <div class="c-start"><button class="btn" id="checkMicro">Проверить всё</button><span role="status" id="microScore"></span></div>
    ${mcTable(v, 'exam')}
  </div>
  <div class="endrow"><button class="btn primary" id="finish2">Завершить попытку</button></div>
  </section>`;
  const score = document.getElementById('microScore');
  function report() {
    const g = gradeOpd4();
    const hints = Object.keys(a.shown).length;
    score.textContent = 'Зачтено ячеек: ' + g.ok + ' из ' + g.tot + ' (' + pct(g.total) + ') · Проверок: ' + (a.checks || 0) +
      (hints ? ' · Строк с подсказкой: ' + hints + ' (без баллов)' : '');
  }
  if (a.checks) report();
  document.getElementById('checkMicro').onclick = () => {
    a.checks = (a.checks || 0) + 1;
    main.querySelectorAll('input[data-i]').forEach(el => {
      const {i,c} = el.dataset;
      if (a.shown[i]) return;
      const ok = MC.norm(c, el.value) === v.rows[i][c];
      el.classList.toggle('ok', ok); el.classList.toggle('bad', !ok);
    });
    report(); save();
  };
  main.oninput = main.onchange = e => {
    const el = e.target; if (el.dataset.i == null) return;
    score.textContent = ''; el.value = el.value.toUpperCase(); a.m[el.dataset.i + '|' + el.dataset.c] = el.value; el.classList.remove('ok', 'bad');
    save(); updProgress();
  };
  main.onkeydown = e => {
    const el = e.target; if (el.dataset.i == null) return;
    const i = +el.dataset.i, k = MC.COLS.indexOf(el.dataset.c);
    let ni = i, nk = k;
    if (e.key === 'Enter' || (e.key === 'ArrowRight' && el.selectionStart === el.value.length)) nk++;
    else if (e.key === 'ArrowLeft' && el.selectionStart === 0) nk--;
    else if (e.key === 'ArrowDown') ni++; else if (e.key === 'ArrowUp') ni--; else return;
    if (nk >= MC.COLS.length) { nk = 0; ni++; } if (nk < 0) { nk = MC.COLS.length - 1; ni--; }
    const nx = main.querySelector(`input[data-i="${ni}"][data-c="${MC.COLS[nk]}"]`);
    if (nx) { e.preventDefault(); nx.focus(); nx.select(); }
  };
  main.onclick = e => {
    const ds = e.target.dataset || {}, c = ds.check ?? ds.show ?? ds.copy;
    if (c == null) return;
    const i = +c, exp = v.rows[i];
    if (ds.copy != null || ds.show != null) {
      const reveal = ds.show != null;
      const row = e.target.closest('tr');
      const initial = main.querySelector('.mct tr.data').cells;
      row.querySelectorAll('input').forEach(input => {
        const col = input.dataset.c, key = i + '|' + col;
        if (!reveal && (input.value || col === 'mr' || col === 'mp2')) return;
        const source = col === 'mp' ? 'mp2' : col;
        const old = i ? a.m[(i-1) + '|' + source] : initial[MC.COLS.indexOf(source)+1].textContent;
        input.value = a.m[key] = reveal ? exp[col] : old || '';
        input.classList.remove('ok','bad');
        if (reveal) input.readOnly = true;
      });
      if (reveal) {
        a.shown[i] = true;
        row.classList.add('shown');
        row.querySelectorAll('button').forEach(btn => btn.closest('td').remove());
        const hint = row.insertCell();
        hint.colSpan = 3;
        hint.textContent = 'Подсказка · без баллов';
      }
      score.textContent = '';
      save(); updProgress(); return;
    }
    MC.COLS.forEach(col => { const inp = main.querySelector(`input[${shown[i] ? 'readonly' : ''} data-i="${i}"][data-c="${col}"]`); const ok = MC.norm(col, a.m[i + '|' + col]) === exp[col]; inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok); });
  };
  document.getElementById('finish2').onclick = confirmFinish;
  updProgress();
}
function gradeOpd4() {
  const v = getData(), a = exam.answers, m = a.m || {}, shown = a.shown || {};
  let ok = 0, tot = 0;
  v.rows.forEach((r, i) => MC.COLS.forEach(c => { tot++; if (!shown[i] && MC.norm(c, m[i + '|' + c]) === r[c]) ok++; }));
  return { ok, tot, total: ok / tot };
}

/* ---------- РК3: редактор ассемблера ---------- */
let vm = null, vmProg = null;
function renderOpd3() {
  const t = getData(), a = exam.answers;
  if (a.code == null) a.code = '';
  main.innerHTML = `<section class="band exam opd3">
  <div class="sheet task">
    <h2>Задание 1</h2>
    <pre class="tasktext">${esc(t.text)}</pre>
    <p class="hint">Программа проверяется на нескольких наборах данных: перед запуском в память по адресу ${'0x' + t.base.toString(16)} записывается проверочный массив (ваши тестовые данные в этой области будут заменены), затем программа запускается с метки START (если её нет — с первого слова программы) и должна остановиться командой HLT.</p>
    <div class="asmbtns"><button class="btn primary" id="aComp">Компилировать</button><button class="btn primary" id="aRun">Пуск</button><button class="btn primary" id="aCont">Продолжение</button><button class="btn primary" disabled>Стоп</button><button class="btn primary" id="aStep">Шаг вперед</button></div>
    <div class="asmmsg" id="aMsg" hidden></div>
    <div class="asmgrid">
      <div class="editor"><div class="gut" id="aGut"></div><div class="edwrap"><div class="hl" id="aHl" hidden></div><textarea id="aSrc" spellcheck="false" autocomplete="off" wrap="off" aria-label="Код программы">${esc(a.code)}</textarea></div></div>
      <div class="memside"><div class="regs" id="aRegs"></div><div class="memwrap" id="aMem"></div></div>
    </div>
  </div>
  <div class="endrow"><button class="btn primary" id="finish2">Завершить попытку</button></div>
  </section>`;
  const src = document.getElementById('aSrc'), gut = document.getElementById('aGut'), hl = document.getElementById('aHl'), msg = document.getElementById('aMsg');
  const lh = () => parseFloat(getComputedStyle(src).lineHeight) || 20;
  const gutter = () => { const n = src.value.split('\n').length; gut.innerHTML = Array.from({ length: Math.max(n, 30) }, (_, i) => `<div id="gl${i + 1}">${i + 1}</div>`).join(''); gut.scrollTop = src.scrollTop; };
  const say = (text, kind) => { msg.hidden = !text; msg.textContent = text || ''; msg.className = 'asmmsg ' + (kind || ''); };
  const showLine = () => {
    gut.querySelectorAll('.cur').forEach(x => x.classList.remove('cur'));
    const ln = vm && vmProg ? vmProg.lines.get(vm.IP) : null;
    if (!ln) { hl.hidden = true; return; }
    hl.hidden = false; hl.style.top = ((ln - 1) * lh() + 6 - src.scrollTop) + 'px'; hl.style.height = lh() + 'px';
    const g = document.getElementById('gl' + ln); if (g) g.classList.add('cur');
    const y = (ln - 1) * lh(); if (y < src.scrollTop || y > src.scrollTop + src.clientHeight - 2 * lh()) { src.scrollTop = Math.max(0, y - src.clientHeight / 3); gut.scrollTop = src.scrollTop; hl.style.top = ((ln - 1) * lh() + 6 - src.scrollTop) + 'px'; }
  };
  const regs = () => {
    const H = RK3.H, s = vm || { IP: 0, AC: 0, PS: 0, CR: 0, AR: 0, DR: 0, SP: 0, BR: 0 };
    document.getElementById('aRegs').innerHTML = `<span><b>IP:</b> ${H(s.IP, 3)}</span><span><b>AC:</b> ${H(s.AC, 4)}</span><span><b>NZVC:</b> ${MC.nzvc(s.PS)}</span><span class="muted">CR ${H(s.CR, 4)} · AR ${H(s.AR, 3)} · DR ${H(s.DR, 4)} · SP ${H(s.SP, 3)} · BR ${H(s.BR, 4)}</span>`;
  };
  const memView = scroll => {
    const box = document.getElementById('aMem'), H = RK3.H, m = vm ? vm.mem : new Array(2048).fill(0);
    let html = '<table class="mem"><tr><th></th>' + Array.from({ length: 16 }, (_, i) => '<th>' + H(i, 3).toLowerCase() + '</th>').join('') + '</tr>';
    for (let r = 0; r < 128; r++) {
      html += '<tr><th>' + H(r * 16, 3).toLowerCase() + '</th>';
      for (let c = 0; c < 16; c++) { const ad = r * 16 + c, v = m[ad]; const cls = vm && ad === vm.IP ? 'ip' : vm && ad === vm.AR ? 'ar' : v ? 'nz' : ''; html += `<td class="${cls}">${H(v, 4).toLowerCase()}</td>`; }
      html += '</tr>';
    }
    box.innerHTML = html + '</table>';
    if (scroll && vm) { const rowH = box.querySelector('td').offsetHeight || 22, target = Math.floor((vm.IP) / 16); box.scrollTop = Math.max(0, (target - 3) * rowH); }
  };
  const compile = () => {
    try { vmProg = ASM.assemble(src.value); vm = ASM.machine(vmProg); say('Программа загружена в память, IP = ' + RK3.H(vm.IP, 3) + '. Ответ сохранён.', 'ok'); }
    catch (e) { if (!(e instanceof ASM.AsmError)) throw e; vm = null; vmProg = null; say('Ошибка компиляции. ' + e.message, 'err'); }
    regs(); memView(true); showLine(); return !!vm;
  };
  const go = fresh => {
    if (!vm) { if (!compile()) return; }
    else if (fresh) { const ip = vmProg.start & 0x7FF, keep = vm.mem; vm = ASM.machine(null); vm.mem = keep; vm.IP = ip; }
    if (vm.halted) { vm.halted = false; }
    let n = 0; const LIM = 10000;
    while (n < LIM && ASM.stepCmd(vm)) n++;
    say(vm.halted ? 'Программа остановлена (выполнено команд: ' + vm.cmds + ').' : 'Выполнено ' + LIM + ' команд, программа не дошла до HLT и была прервана. Можно продолжить кнопкой «Продолжение».', vm.halted ? 'ok' : 'warn');
    regs(); memView(true); showLine();
  };
  document.getElementById('aComp').onclick = compile;
  document.getElementById('aRun').onclick = () => go(true);
  document.getElementById('aCont').onclick = () => go(false);
  document.getElementById('aStep').onclick = () => { if (!vm && !compile()) return; vm.halted = false; ASM.stepCmd(vm); if (vm.halted) say('Программа остановлена (выполнено команд: ' + vm.cmds + ').', 'ok'); regs(); memView(true); showLine(); };
  src.oninput = () => { a.code = src.value; gutter(); save(); updProgress(); };
  src.onscroll = () => { gut.scrollTop = src.scrollTop; showLine(); };
  src.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); const p = src.selectionStart; src.setRangeText('    ', p, src.selectionEnd, 'end'); src.oninput(); } };
  vm = null; vmProg = null;
  gutter(); regs(); memView(false);
  document.getElementById('finish2').onclick = confirmFinish;
  updProgress();
}
let opd3Cache = null;
function gradeOpd3() {
  const key = exam.seed + '|' + (exam.answers.code || '');
  if (!opd3Cache || opd3Cache.key !== key) opd3Cache = { key, r: RK3.check(getData(), exam.answers.code || '') };
  const r = opd3Cache.r; return Object.assign({ total: r.passed / getData().tests.length }, r);
}

function renderExam() {
  main.onclick = main.onkeydown = null;
  if (exam.finishedAt) return renderResult();
  renderBar();
  if (exam.course === 'prog' || exam.course === 'prog3' || (exam.course === 'prog2' && !exam.train)) renderProg(); else if (exam.course === 'prog2') renderSlide(); else if (exam.course === 'opd2') renderOpd2(); else if (['opd4','micro2'].includes(exam.course)) renderOpd4(); else if (exam.course === 'opd3') renderOpd3(); else renderOpd();
  window.scrollTo(0, 0);
}

/* ---------- сдача и результаты ---------- */
function gradeOpd() {
  const d = getData(), a = exam.answers, sh = new SHELL.Shell(exam.sh);
  const items = GEN.gradeTree(p => sh.lookup(p), d.nodes);
  const t1 = items.filter(i => i.ok).length / items.length;
  const f = GEN.flagsOf(d.A, d.B);
  const fx = [['a', 'A₁₆', f.a], ['b', 'B₁₆', f.b], ['s', '(A + B)₁₆', f.s]].map(([k, l, exp]) => { const v = GEN.parseHex(a[k]); return { l, exp, got: a[k] || '', ok: v != null && v === parseInt(exp, 16) }; })
    .concat(['C', 'V'].map(k => ({ l: k, exp: String(f[k]), got: a[k] || '', ok: a[k] === String(f[k]) })));
  const t2 = fx.filter(x => x.ok).length / fx.length;
  return { items, t1, fx, t2, total: 0.6 * t1 + 0.4 * t2, f };
}
function gradeProg() {
  const qs = getData();
  const per = qs.map((q, i) => GEN.gradeProgQ(q, exam.answers[i]));
  const score = per.reduce((s, g, i) => s + g * qs[i].pts, 0), max = qs.reduce((s, q) => s + q.pts, 0);
  return { per, score, max };
}
function finish(timeout) {
  if (!exam || exam.finishedAt) return;
  stopTimer();
  if (exam.guard) { stopGuard(); modal.hidden = true; }
  exam.finishedAt = Math.min(Date.now(), exam.startedAt + exam.dur); exam.timeout = !!timeout; save();
  let score;
  if (exam.course === 'prog') { const g = gradeProg(); score = g.score.toFixed(2) + ' / ' + g.max.toFixed(2); }
  else if (exam.course === 'prog2' || exam.course === 'prog3') { const qs = getData(), tot = qs.reduce((t, q) => t + q.pts, 0); score = qs.reduce((t, q, i) => t + QL(exam.course).grade(q, exam.answers[i]) * q.pts, 0).toFixed(2) + ' / ' + tot.toFixed(2); }
  else score = pct((exam.course === 'opd2' ? gradeOpd2() : ['opd4','micro2'].includes(exam.course) ? gradeOpd4() : exam.course === 'opd3' ? gradeOpd3() : gradeOpd()).total);
  const hist = store.get('krt.hist', []); hist.push({ course: exam.course, label: exam.label, score, when: exam.finishedAt, timeout: exam.timeout });
  store.set('krt.hist', hist.slice(-50));
  renderResult();
}
function resultHead(big, sub) {
  const used = exam.finishedAt - exam.startedAt;
  return `<div class="res-head"><div><p class="muted">${esc(COURSES[exam.course].title)}. ${esc(COURSES[exam.course].name)}, ${esc(exam.label.toLowerCase())}</p>
   <p class="score">${big}</p><p>${sub}</p>
   ${exam.guard ? activityReport() : ''}
   <p class="muted">Затрачено времени: ${fmtTime(used)} из ${fmtTime(exam.dur)}${exam.timeout ? '. Время вышло, ответы сданы автоматически' : ''}</p></div>
   <div class="res-btns"><button class="btn primary" id="again">Новая попытка</button><button class="btn" id="home">На главную</button></div></div>`;
}
function renderResult() {
  main.onclick = main.onkeydown = main.oninput = main.onchange = null;
  stopTimer(); bar.hidden = true; document.body.className = '';
  let html = '';
  if (exam.course === 'prog') {
    const qs = getData(), g = gradeProg(), a = exam.answers;
    const nOk = g.per.filter(x => x === 1).length, nPart = g.per.filter(x => x > 0 && x < 1).length;
    html = resultHead(g.score.toFixed(2) + '<small> из ' + g.max.toFixed(2) + '</small>', 'Верно: <b>' + nOk + '</b>, частично: <b>' + nPart + '</b>, неверно или без ответа: <b>' + (qs.length - nOk - nPart) + '</b> (' + pct(g.score / g.max) + ')') +
      '<div class="sheet"><ol class="qlist review">' + qs.map((q, i) => {
        const gr = g.per[i], cls = gr === 1 ? 'ok' : gr > 0 ? 'part' : 'bad', x = a[i];
        let body = '';
        if (q.type === 'text') body = `<p>Ваш ответ: <code class="ua">${x ? esc(x) : '—'}</code></p>${gr === 1 ? '' : `<p>Правильный ответ: <code class="ra">${esc(q.answer)}</code></p>`}`;
        else if (q.type === 'single') body = '<ul class="olist">' + q.opts.map((o, j) => `<li class="${j === q.correctIdx ? 'right' : ''} ${x === j ? 'chosen' : ''}">${esc(o)}${x === j ? ' <span class="mk">ваш выбор</span>' : ''}</li>`).join('') + '</ul>';
        else body = '<ul class="olist">' + q.opts.map((o, j) => `<li class="${q.correct[j] ? 'right' : ''} ${(x || []).includes(j) ? 'chosen' : ''}">${esc(o)}${(x || []).includes(j) ? ' <span class="mk">отмечено</span>' : ''}${q.notes[j] && !q.correct[j] ? '<br><span class="muted">' + esc(q.notes[j]) + '</span>' : ''}</li>`).join('') + '</ul>';
        return `<li class="q ${cls}"><h3><span class="qn">${i + 1}.</span> ${esc(q.prompt)}</h3>
          ${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}${q.call ? `<p class="call">${esc(q.call)}</p>` : ''}<p class="pts got">Полученные баллы за вопрос ${(gr * q.pts).toFixed(2)}/${q.pts.toFixed(2)}</p>${body}
          ${q.explain ? `<p class="explain">${esc(q.explain)}</p>` : ''}</li>`;
      }).join('') + '</ol></div>';
  } else if (exam.course === 'prog2' || exam.course === 'prog3') {
    const qs = getData(), a = exam.answers, per = qs.map((q, i) => QL(exam.course).grade(q, a[i])), sum = per.reduce((t, x, i) => t + x * qs[i].pts, 0), tot = qs.reduce((t, q) => t + q.pts, 0);
    const nOk = per.filter(x => x === 1).length, nPart = per.filter(x => x > 0 && x < 1).length;
    html = resultHead(sum.toFixed(2) + '<small> из ' + tot.toFixed(2) + '</small>', 'Верно: <b>' + nOk + '</b>, частично: <b>' + nPart + '</b>, неверно или без ответа: <b>' + (qs.length - nOk - nPart) + '</b> (' + pct(sum / tot) + ')') +
      '<div class="sheet"><ol class="qlist review">' + qs.map((q, i) => {
        const x = a[i], g = per[i];
        const acc = q.accept || [q.answer];
        const body = q.type === 'text'
          ? `<p>Ваш ответ: <code class="ua">${x ? esc(x) : '—'}</code></p><p>${acc.length > 1 ? 'Правильные ответы' : 'Правильный ответ'}: ${acc.map(t => '<code class="ra">' + esc(t) + '</code>').join(' или ')}</p>`
          : q.type === 'single' ? '<ul class="olist">' + q.opts.map((o, j) => `<li class="${j === q.correctIdx ? 'right' : ''} ${x === j ? 'chosen' : ''}">${esc(o)}${x === j ? ' <span class="mk">ваш выбор</span>' : ''}</li>`).join('') + '</ul>'
          : q.type === 'cats' ? '<ul class="olist">' + q.items.map((it, k) => { const u = (x || {})[k]; return `<li class="${u === q.correct[k] ? 'right' : 'chosen'}">${esc(it)} → <b>${esc(q.correct[k])}</b>${u && u !== q.correct[k] ? ' <span class="mk">у вас: ' + esc(u) + '</span>' : !u ? ' <span class="mk">не распределено</span>' : ''}</li>`; }).join('') + '</ul>'
          : '<ul class="olist">' + q.opts.map((o, j) => `<li class="${q.correct[j] ? 'right' : ''} ${(x || []).includes(j) ? 'chosen' : ''}">${esc(o)}${(x || []).includes(j) ? ' <span class="mk">отмечено</span>' : ''}</li>`).join('') + '</ul>';
        return `<li class="q ${g === 1 ? 'ok' : g > 0 ? 'part' : 'bad'}"><h3><span class="qn">${i + 1}.</span> ${esc(q.prompt)}</h3>
          ${q.pre ? `<pre class="code">${esc(q.pre)}</pre>` : ''}${q.code ? `<pre class="code">${esc(q.code)}</pre>` : ''}<p class="pts got">Полученные баллы за вопрос ${(g * q.pts).toFixed(2)}/${q.pts.toFixed(2)}</p>${body}
          <p class="explain">${esc(q.explain)}</p></li>`;
      }).join('') + '</ol></div>';
  } else if (exam.course === 'opd3') {
    const t = getData(), g = gradeOpd3(), H = RK3.H;
    const hexs = (ts, words) => RK3.pairs(words);
    html = resultHead(pct(g.total), g.error ? 'Программа не компилируется: ' + esc(g.error) : 'Пройдено тестов: <b>' + g.passed + '</b> из ' + t.tests.length) +
      `<div class="sheet task"><h2>Задание</h2><pre class="tasktext">${esc(t.text)}</pre>
       ${t.tests.map((ts, k) => { const r = g.tests[k]; const exp = ts.expect.map(x => x[1]);
         return `<div class="tcase ${r && r.ok ? 'ok' : 'bad'}"><h3>Тест ${k + 1}: ${r ? (r.ok ? 'пройден' : r.halted ? 'неверный результат' : 'программа не остановилась за ' + RK3.LIMIT + ' команд') : 'не выполнялся'}</h3>
         <p class="muted">Массив (десятичные значения): ${ts.vals.join(', ')}</p>
         <div class="scroll"><table class="trace tres"><tr><th>Адрес</th><th>Ожидалось</th><th>Получено</th></tr>${hexs(ts, exp).map((x, i) => { const got = r ? RK3.pairs(r.got)[i] : '—'; return `<tr><td>${H(0x400 + 2 * i, 3)}</td><td>${x}</td><td class="${got === x ? 'cok' : 'cbad'}">${got}</td></tr>`; }).join('')}</table></div>
         <p class="hint">32-битные значения записаны как «старшее слово, младшее слово».${r ? ' Выполнено команд: ' + r.cmds + '.' : ''}</p></div>`; }).join('')}
       <h3>Ваш код</h3><pre class="code">${esc(exam.answers.code || '(пусто)')}</pre>
       <details class="mclist"><summary>Пример решения</summary><pre class="code">${esc(t.solution)}</pre></details></div>`;
  } else if (['opd4','micro2'].includes(exam.course)) {
    const v = getData(), g = gradeOpd4(), nShown = Object.keys(exam.answers.shown || {}).length;
    html = resultHead(pct(g.total), 'Верно заполнено ячеек: <b>' + g.ok + '</b> из ' + g.tot + (nShown ? '<br><span class="muted">Строк, открытых кнопкой «Показать»: ' + nShown + ' (они не засчитываются)</span>' : '')) +
      `<div class="sheet task"><h2>${esc(v.mnem)} (${v.code})</h2><p class="muted">Зелёным — верно; красным — ваше значение зачёркнуто, рядом правильное. В последнем столбце — что делает микрокоманда.</p>${mcTable(v, 'review')}</div>`;
  } else if (exam.course === 'opd2') {
    const v = getData(), g = gradeOpd2(), a = exam.answers, nShown = Object.keys(a.shown || {}).length;
    html = resultHead(pct(g.total), 'Задание 1: <b>' + pct(g.t1) + '</b> (' + g.ok + ' из ' + g.tot + ' ячеек), задание 2: <b>' + (g.t2 ? 'верно' : 'неверно') + '</b>' + (nShown ? '<br><span class="muted">Строк, открытых кнопкой «Показать»: ' + nShown + ' (они не засчитываются)</span>' : '')) +
      `<div class="sheet task"><h2>Задание 1</h2><p class="muted">Зелёным — верно; красным — ваше значение зачёркнуто, рядом правильное.</p>${v.source ? adaptedStart(v) : ''}${traceTable(v, 'review')}
       <h3>Разбор по командам</h3><ol class="expl">${v.prog.map((p, i) => '<li>' + esc(BCOMP.explain(v, i)) + '</li>').join('')}</ol></div>
       <div class="sheet task"><h2>Задание 2</h2>
       ${typeof a.f === 'string' ? '<p>Ваш ответ: ' + esc(a.f) + '</p>' : ''}
       <ul class="olist">${v.options.list.map((o, j) => `<li class="${j === v.options.correct ? 'right' : ''} ${a.f === j ? 'chosen' : ''}">${esc(o)}${a.f === j ? ' <span class="mk">ваш выбор</span>' : ''}</li>`).join('')}</ul>
       <p class="explain">Значение AC после каждой команды: ${v.prog.map((p, i) => v.forms[i] ? esc(p.mn + (p.arg != null ? ' ' + BCOMP.hx(p.arg, 3) : '') + ' → ' + v.forms[i]) : '').filter(Boolean).join('; ')}.</p></div>`;
  } else {
    const d = getData(), g = gradeOpd();
    const bad = g.items.filter(i => !i.ok);
    html = resultHead(pct(g.total), 'Задание 1: <b>' + pct(g.t1) + '</b> (' + (g.items.length - bad.length) + ' из ' + g.items.length + ' пунктов), задание 2: <b>' + pct(g.t2) + '</b>') +
      `<div class="sheet task"><h2>Задание 1</h2>
       <label class="chk"><input type="checkbox" id="onlyBad" checked> Показывать только ошибки</label>
       <div class="scroll"><table class="tbl stack check" id="chkTbl"><thead><tr><th>Путь</th><th>Проверка</th><th>Ожидалось</th><th>У вас</th><th></th></tr></thead><tbody>
       ${g.items.map(i => `<tr class="${i.ok ? 'ok' : 'bad'}"><td class="path">${esc(i.path)}</td><td>${esc(i.what)}</td><td>${i.what === 'Содержимое' ? fileTextHtml(i.exp) : esc(i.exp)}</td><td>${i.what === 'Содержимое' && i.got !== '—' && i.got !== '(пусто)' ? fileTextHtml(i.got) : esc(i.got)}</td><td>${i.ok ? '✓' : '✗'}</td></tr>`).join('')}
       </tbody></table></div>${bad.length ? '' : '<p class="okmsg">Дерево, содержимое и права полностью совпадают с заданием.</p>'}
       <h3>Возможное решение</h3><div class="copyrow"><button class="btn" id="copySol">Скопировать</button></div><pre class="code sol" id="sol" translate="no">${esc(GEN.refSolution(d.nodes))}</pre></div>
       <div class="sheet task"><h2>Задание 2: A = ${d.A}, B = ${d.B}</h2>
       <div class="scroll"><table class="tbl"><thead><tr><th>Поле</th><th>Ожидалось</th><th>У вас</th><th></th></tr></thead><tbody>
       ${g.fx.map(x => `<tr class="${x.ok ? 'ok' : 'bad'}"><td>${x.l}</td><td><code>${esc(x.exp)}</code></td><td><code>${esc(x.got || '—')}</code></td><td>${x.ok ? '✓' : '✗'}</td></tr>`).join('')}
       </tbody></table></div><h3>Разбор</h3><pre class="code">${esc(GEN.explainFlags(d.A, d.B))}</pre></div>`;
  }
  main.innerHTML = '<section class="band result' + (exam.course === 'opd' ? ' opd-res' : '') + '">' + html + '</section>';
  document.getElementById('home').onclick = () => { stopGuard(); const g = COURSES[exam.course].group + (semWorks(COURSES[exam.course].group)[1].includes(exam.course) ? '-2' : ''); exam = null; store.del('krt.exam'); location.hash = g; renderHome(); };
  document.getElementById('again').onclick = () => startExam(exam.course, 'r', exam.train, exam.guard);
  const ob = document.getElementById('onlyBad');
  if (ob) { const tb = document.getElementById('chkTbl'); const f = () => tb.classList.toggle('only-bad', ob.checked); ob.onchange = f; f(); }
  const cs = document.getElementById('copySol');
  if (cs) cs.onclick = () => { try { navigator.clipboard.writeText(document.getElementById('sol').textContent).then(() => cs.textContent = 'Скопировано', () => cs.textContent = 'Не удалось — выделите вручную'); } catch (e) { cs.textContent = 'Не удалось — выделите вручную'; } };
  window.scrollTo(0, 0);
}

/* ---------- старт ---------- */
const don = document.getElementById('donate');
if (CFG.donateUrl) { don.href = CFG.donateUrl; don.textContent = CFG.donateText; don.hidden = false; }
document.getElementById('logo').onclick = e => { e.preventDefault(); if (exam && !exam.finishedAt) return; exam = null; store.del('krt.exam'); history.replaceState(null, '', location.pathname); renderHome(); };
window.addEventListener('hashchange', () => { if (!exam) renderHome(); });
if (exam && !exam.finishedAt && Date.now() >= exam.startedAt + exam.dur) finish(true);
else if (exam) renderExam();
else renderHome();
}
