/* ============================================================
   profesion-IA · flujo del test
   ============================================================ */
'use strict';

const PROFESSIONS = [...PROFESSIONS_A, ...PROFESSIONS_B];
const PROF_BY_ID = new Map(PROFESSIONS.map((p) => [p.id, p]));
const TOTAL_STEPS = 7;
const STEP_FIELDS = ['profession', 'm', 'p', 'd', 'routine', 'stage', 'anchor'];
const NUMBER_FIELDS = new Set(['m', 'p', 'd', 'routine']);

const els = {
  views: {
    landing: document.getElementById('view-landing'),
    test: document.getElementById('view-test'),
    result: document.getElementById('view-result')
  },
  startBtn: document.getElementById('startBtn'),
  testMain: document.getElementById('testMain'),
  stepCount: document.getElementById('stepCount'),
  progressBar: document.getElementById('progressBar'),
  backBtn: document.getElementById('backBtn'),
  nextBtn: document.getElementById('nextBtn'),
  footNote: document.getElementById('footNote'),
  resultContent: document.getElementById('resultContent'),
  toast: document.getElementById('toast')
};

function createInitialState() {
  return {
    view: 'landing',
    step: 0,
    profession: null,
    filterSource: null,
    profSearch: '',
    customName: '',
    answers: { m: null, p: null, d: null, routine: null, stage: null, anchor: null },
    result: null
  };
}

let state = createInitialState();
let toastTimer = null;

/* ---------- utilidades ---------- */
function pad2(n) {
  return String(n).padStart(2, '0');
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeText(value) {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function showToast(message) {
  if (!els.toast) return;
  window.clearTimeout(toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => els.toast.classList.remove('is-visible'), 2800);
}

/* ---------- navegación entre vistas ---------- */
function showView(name) {
  Object.entries(els.views).forEach(([key, el]) => {
    if (!el) return;
    const active = key === name;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
    el.classList.remove('is-entering');
    if (active) {
      // fuerza reinicio de la animación de entrada
      void el.offsetWidth;
      el.classList.add('is-entering');
    }
  });
  state.view = name;
  const skipLink = document.getElementById('skipLink');
  if (skipLink) {
    skipLink.href = name === 'test' ? '#testMain' : (name === 'result' ? '#resultContent' : '#mainContent');
  }
  window.scrollTo(0, 0);
}

function startTest() {
  sfx('start');
  state = createInitialState();
  showView('test');
  buildProgress();
  renderStep();
}

/* ---------- barra de progreso ---------- */
function buildProgress() {
  if (!els.progressBar) return;
  els.progressBar.innerHTML = Array.from({ length: TOTAL_STEPS }, () => '<span class="progress-seg"><i></i></span>').join('');
}

function updateProgress(stepIndex) {
  if (!els.progressBar) return;
  const segments = els.progressBar.children;
  for (let i = 0; i < segments.length; i++) {
    segments[i].classList.toggle('is-done', i < stepIndex);
    segments[i].classList.toggle('is-current', i === stepIndex);
  }
  els.progressBar.setAttribute('aria-valuenow', String(stepIndex + 1));
  els.progressBar.setAttribute('aria-valuetext', `Paso ${stepIndex + 1} de ${TOTAL_STEPS}`);
  if (els.stepCount) els.stepCount.textContent = `${pad2(stepIndex + 1)} / ${pad2(TOTAL_STEPS)}`;
}

/* ---------- validación ---------- */
function isStepValid(stepIndex) {
  const field = STEP_FIELDS[stepIndex];
  if (field === 'profession') {
    return Boolean(state.profession && state.profession.name);
  }
  return state.answers[field] !== null && state.answers[field] !== undefined;
}

function updateNextState() {
  if (!els.nextBtn) return;
  els.nextBtn.disabled = !isStepValid(state.step);
}

/* ---------- paso 1: profesión ---------- */
function matchesProfession(prof, tokens) {
  if (!tokens.length) return true;
  const group = GROUPS.find((g) => g.id === prof.group);
  const haystack = normalizeText([prof.name, ...(prof.aliases || []), group ? group.label : ''].join(' '));
  return tokens.every((token) => haystack.includes(token));
}

function renderProfListHtml() {
  const tokens = normalizeText(state.profSearch).split(' ').filter(Boolean);
  const selectedId = state.profession && !state.profession.custom ? state.profession.id : null;
  let html = '';
  let count = 0;

  GROUPS.forEach((group) => {
    const items = PROFESSIONS.filter((p) => p.group === group.id && matchesProfession(p, tokens));
    if (!items.length) return;
    html += `<div class="prof-group-label">${escapeHtml(group.label)}</div>`;
    items.forEach((p) => {
      const on = p.id === selectedId;
      html += `<button type="button" class="prof-item${on ? ' is-selected' : ''}" data-prof-id="${p.id}" aria-pressed="${on ? 'true' : 'false'}"><span class="pi-name">${escapeHtml(p.name)}</span><span class="pi-mark" aria-hidden="true">${on ? '✓' : '+'}</span></button>`;
      count += 1;
    });
  });

  if (!count) {
    const q = escapeHtml(state.profSearch.trim() || 'esa palabra');
    html = `<p class="prof-empty">No encontramos <strong>«${q}»</strong>. Escríbela abajo en «Mi profesión no está en la lista».</p>`;
  }
  return html;
}

function setCustomProfession(rawValue) {
  state.customName = rawValue;
  const cleaned = rawValue.replace(/\s+/g, ' ').trim();
  if (cleaned.length >= 2) {
    state.profession = { id: 'custom', custom: true, name: cleaned, group: 'custom' };
  } else {
    state.profession = null;
  }
  updateNextState();
}

function clearProfListSelection() {
  if (!els.testMain) return;
  els.testMain.querySelectorAll('.prof-item').forEach((btn) => {
    btn.classList.remove('is-selected');
    btn.setAttribute('aria-pressed', 'false');
    const mark = btn.querySelector('.pi-mark');
    if (mark) mark.textContent = '+';
  });
}

function wireProfessionStep() {
  const search = document.getElementById('profSearch');
  const list = document.getElementById('profList');
  const customBox = document.getElementById('profCustom');
  const customToggle = document.getElementById('profCustomToggle');
  const customInput = document.getElementById('profCustomInput');
  if (!search || !list || !customBox || !customToggle || !customInput) return;

  const refreshList = () => {
    list.innerHTML = renderProfListHtml();
    list.scrollTop = 0;
  };

  list.innerHTML = renderProfListHtml();

  // Si volvemos a este paso con una profesión elegida, llévala a la vista.
  const selectedEl = list.querySelector('.prof-item.is-selected');
  if (selectedEl) {
    list.scrollTop = Math.max(0, selectedEl.offsetTop - list.clientHeight / 2 + selectedEl.offsetHeight / 2);
  }

  search.addEventListener('input', () => {
    state.profSearch = search.value;
    refreshList();
  });
  search.addEventListener('search', () => {
    state.profSearch = search.value;
    refreshList();
  });

  list.addEventListener('click', (event) => {
    const btn = event.target.closest('.prof-item');
    if (!btn) return;
    const prof = PROF_BY_ID.get(btn.dataset.profId);
    if (!prof) return;

    state.profession = prof;
    list.querySelectorAll('.prof-item').forEach((item) => {
      const on = item === btn;
      item.classList.toggle('is-selected', on);
      item.setAttribute('aria-pressed', on ? 'true' : 'false');
      const mark = item.querySelector('.pi-mark');
      if (mark) mark.textContent = on ? '✓' : '+';
    });
    customBox.classList.remove('is-active');
    customToggle.setAttribute('aria-expanded', 'false');
    updateNextState();
    sfx('select');
  });

  customToggle.addEventListener('click', () => {
    customBox.classList.add('is-active');
    customToggle.setAttribute('aria-expanded', 'true');
    clearProfListSelection();
    setCustomProfession(customInput.value);
    customInput.focus();
    sfx('select');
  });

  customInput.addEventListener('input', () => {
    customBox.classList.add('is-active');
    customToggle.setAttribute('aria-expanded', 'true');
    clearProfListSelection();
    setCustomProfession(customInput.value);
  });
}

/* ---------- pasos 2 a 7: opciones ---------- */
function renderChoiceStep(stepIndex, meta) {
  const field = STEP_FIELDS[stepIndex];
  const options = OPTIONS[field];
  const isCatalogFilter = stepIndex >= 1 && stepIndex <= 3 && state.profession && !state.profession.custom;
  const suggestedValue = isCatalogFilter ? state.profession[field] : null;

  // Si es un filtro de una profesión del catálogo, partimos de su lectura sugerida.
  if (suggestedValue !== null && state.answers[field] === null) {
    state.answers[field] = suggestedValue;
  }

  const selected = state.answers[field];
  const isNumeric = NUMBER_FIELDS.has(field);
  const note = suggestedValue !== null
    ? `<p class="suggest-note">Partimos con una lectura sugerida para <strong>${escapeHtml(state.profession.name)}</strong>. Si tu día a día es distinto, cámbiala.</p>`
    : '';

  const optionsHtml = options.map((opt) => {
    const on = selected === opt.value;
    const tag = suggestedValue !== null && suggestedValue === opt.value ? '<span class="option-tag">Sugerido</span>' : '';
    return `
      <label class="option${on ? ' is-selected' : ''}">
        <input type="radio" name="${field}" value="${escapeHtml(String(opt.value))}" data-numeric="${isNumeric ? '1' : '0'}"${on ? ' checked' : ''}>
        <span class="option-mark" aria-hidden="true"></span>
        <span class="option-copy">
          <span class="option-title">${escapeHtml(opt.title)}</span>
          <span class="option-desc">${escapeHtml(opt.desc)}</span>
        </span>
        ${tag}
      </label>`;
  }).join('');

  return `
    <form class="step-form" id="stepForm" novalidate>
      <p class="step-kicker">${escapeHtml(meta.kicker)}</p>
      <h2 id="questionTitle" class="step-title">${escapeHtml(meta.title)}</h2>
      <p class="step-help">${escapeHtml(meta.help)}</p>
      ${note}
      <div class="options" role="radiogroup" aria-labelledby="questionTitle">
        ${optionsHtml}
      </div>
    </form>`;

  // La escucha de cambios se conecta en renderStep(), después de insertar el HTML.
}

function wireChoiceStep() {
  const form = document.getElementById('stepForm');
  if (!form) return;
  form.addEventListener('submit', (event) => event.preventDefault());
  form.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="radio"]');
    if (!input) return;
    const field = input.name;
    const value = input.dataset.numeric === '1' ? Number(input.value) : input.value;
    state.answers[field] = value;
    form.querySelectorAll('.option').forEach((label) => {
      label.classList.toggle('is-selected', label.contains(input));
    });
    updateNextState();
    sfx('select');
  });
}

/* ---------- render de cada paso ---------- */
function renderStep() {
  const index = state.step;
  const meta = STEP_META[index];
  if (!els.testMain || !meta) return;

  updateProgress(index);
  els.backBtn.disabled = index === 0;

  const nextLabel = index === TOTAL_STEPS - 1
    ? 'Ver mi resultado <span aria-hidden="true">→</span>'
    : 'Continuar <span aria-hidden="true">→</span>';
  els.nextBtn.innerHTML = nextLabel;
  if (els.footNote) {
    els.footNote.textContent = index === 0
      ? 'Tus respuestas quedan en tu dispositivo.'
      : 'Puedes volver atrás cuando quieras.';
  }

  if (index === 0) {
    const customActive = Boolean(state.profession && state.profession.custom);
    els.testMain.innerHTML = `
      <div class="step-form">
        <p class="step-kicker">${escapeHtml(meta.kicker)}</p>
        <h2 id="questionTitle" class="step-title">${escapeHtml(meta.title)}</h2>
        <p class="step-help">${escapeHtml(meta.help)}</p>
        <div class="prof-search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
          <input id="profSearch" class="prof-search" type="search" placeholder="Busca tu profesión u oficio..." aria-label="Buscar profesión u oficio" autocomplete="off" autocapitalize="off" spellcheck="false" value="${escapeHtml(state.profSearch)}">
        </div>
        <div class="prof-list" id="profList" role="group" aria-label="Profesiones disponibles"></div>
        <div class="prof-custom${customActive ? ' is-active' : ''}" id="profCustom">
          <button type="button" class="prof-custom-toggle" id="profCustomToggle" aria-expanded="${customActive ? 'true' : 'false'}" aria-controls="profCustomInput">
            <span class="radio-dot" aria-hidden="true"></span>
            <span class="prof-custom-copy">
              <strong>Mi profesión no está en la lista</strong>
              <span>Escríbela y la evaluamos con tus propias respuestas.</span>
            </span>
          </button>
          <input type="text" id="profCustomInput" class="prof-custom-input" maxlength="70" placeholder="Ej.: técnica en refrigeración, docente de música..." aria-label="Escribe tu profesión u oficio" autocomplete="off" value="${escapeHtml(state.customName)}">
        </div>
      </div>`;
    wireProfessionStep();
  } else {
    els.testMain.innerHTML = renderChoiceStep(index, meta);
    wireChoiceStep();
  }

  updateNextState();

  // Animación de entrada del paso + foco accesible en el contenido.
  els.testMain.classList.remove('step-in');
  void els.testMain.offsetWidth;
  els.testMain.classList.add('step-in');
  window.scrollTo(0, 0);
  els.testMain.focus({ preventScroll: true });
}

/* ---------- avanzar / retroceder ---------- */
function handleNext() {
  if (!isStepValid(state.step)) return;

  if (state.step === 0) {
    // Si cambió la profesión, reiniciamos los filtros para partir de la nueva lectura sugerida.
    const sourceKey = state.profession.custom ? 'custom' : state.profession.id;
    if (state.filterSource !== sourceKey) {
      state.answers.m = null;
      state.answers.p = null;
      state.answers.d = null;
      state.filterSource = sourceKey;
    }
    state.step = 1;
    sfx('next');
    renderStep();
    return;
  }

  if (state.step < TOTAL_STEPS - 1) {
    state.step += 1;
    sfx('next');
    renderStep();
    return;
  }

  finishTest();
}

function handleBack() {
  if (state.step === 0) return;
  sfx('back');
  state.step -= 1;
  renderStep();
}

function finishTest() {
  const result = computeResult();
  state.result = result;
  showView('result');
  renderResult(result);
  if (els.resultContent) els.resultContent.focus({ preventScroll: true });
}
