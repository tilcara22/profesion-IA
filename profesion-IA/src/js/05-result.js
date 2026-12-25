/* ============================================================
   profesion-IA · resultado, compartir por WhatsApp e inicio
   ============================================================ */
'use strict';

const WA_ICON = '<svg class="wa-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24Zm4.52-6.16c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.16-.48-.29Z"/></svg>';

const LOCK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 82;

/* ---------- destino de WhatsApp ---------- */
const WA_COUNTRIES = [
  { code: 'AR', name: 'Argentina', dial: '54' },
  { code: 'BO', name: 'Bolivia', dial: '591' },
  { code: 'CL', name: 'Chile', dial: '56' },
  { code: 'CO', name: 'Colombia', dial: '57' },
  { code: 'CR', name: 'Costa Rica', dial: '506' },
  { code: 'CU', name: 'Cuba', dial: '53' },
  { code: 'EC', name: 'Ecuador', dial: '593' },
  { code: 'SV', name: 'El Salv.', dial: '503' },
  { code: 'ES', name: 'España', dial: '34' },
  { code: 'US', name: 'EE. UU.', dial: '1' },
  { code: 'GT', name: 'Guatemala', dial: '502' },
  { code: 'HN', name: 'Honduras', dial: '504' },
  { code: 'MX', name: 'México', dial: '52' },
  { code: 'NI', name: 'Nicaragua', dial: '505' },
  { code: 'PA', name: 'Panamá', dial: '507' },
  { code: 'PY', name: 'Paraguay', dial: '595' },
  { code: 'PE', name: 'Perú', dial: '51' },
  { code: 'DO', name: 'Rep. Dom.', dial: '1' },
  { code: 'UY', name: 'Uruguay', dial: '598' },
  { code: 'VE', name: 'Venezuela', dial: '58' }
];

const TZ_COUNTRY = {
  'America/Guayaquil': 'EC', 'Pacific/Galapagos': 'EC',
  'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Cancun': 'MX', 'America/Merida': 'MX',
  'America/Chihuahua': 'MX', 'America/Ciudad_Juarez': 'MX', 'America/Hermosillo': 'MX', 'America/Mazatlan': 'MX',
  'America/Tijuana': 'MX', 'America/Bahia_Banderas': 'MX',
  'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL', 'Pacific/Easter': 'CL', 'America/Punta_Arenas': 'CL',
  'America/Argentina/Buenos_Aires': 'AR', 'America/Argentina/Cordoba': 'AR', 'America/Argentina/Mendoza': 'AR',
  'America/Argentina/Rosario': 'AR', 'America/Argentina/Salta': 'AR', 'America/Argentina/Tucuman': 'AR',
  'America/Argentina/La_Rioja': 'AR', 'America/Argentina/San_Juan': 'AR', 'America/Argentina/Jujuy': 'AR',
  'America/Argentina/Ushuaia': 'AR', 'America/Argentina/San_Luis': 'AR', 'America/Argentina/Catamarca': 'AR',
  'America/Argentina/Rio_Gallegos': 'AR',
  'America/Caracas': 'VE', 'America/La_Paz': 'BO', 'America/Asuncion': 'PY', 'America/Montevideo': 'UY',
  'America/Panama': 'PA', 'America/Costa_Rica': 'CR', 'America/Guatemala': 'GT', 'America/El_Salvador': 'SV',
  'America/Tegucigalpa': 'HN', 'America/Managua': 'NI', 'America/Santo_Domingo': 'DO', 'America/Havana': 'CU',
  'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES', 'Africa/Ceuta': 'ES',
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US',
  'America/Phoenix': 'US', 'America/Anchorage': 'US', 'Pacific/Honolulu': 'US', 'America/Detroit': 'US',
  'America/Indiana/Indianapolis': 'US', 'America/Boise': 'US'
};

function detectCountry() {
  const langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
  for (let i = 0; i < langs.length; i++) {
    const m = /[-_]([A-Za-z]{2})$/.exec(langs[i] || '');
    if (m) {
      const region = m[1].toUpperCase();
      if (WA_COUNTRIES.some((c) => c.code === region)) return region;
    }
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_COUNTRY[tz]) return TZ_COUNTRY[tz];
  } catch (err) {
    // Sin zona horaria disponible.
  }
  return 'EC';
}

function resolveWhatsAppTarget(rawValue, countryCode) {
  const raw = String(rawValue || '').trim();
  if (!raw) return { state: 'empty' };
  const isOther = countryCode === 'otro';
  const country = WA_COUNTRIES.find((c) => c.code === countryCode);
  let digits = raw.replace(/\D/g, '');
  if (!digits) return { state: 'invalid' };

  const fullIntl = isOther || raw.startsWith('+') || raw.startsWith('00');
  if (fullIntl) {
    if (digits.startsWith('00')) digits = digits.slice(2);
  } else if (country) {
    const national = digits.replace(/^0+/, '');
    if (!national) return { state: 'invalid' };
    // Si la persona ya escribió el código de país (p. ej. 593…), no lo duplicamos.
    if (national.startsWith(country.dial) && national.length >= country.dial.length + 7) {
      digits = national;
    } else {
      digits = country.dial + national;
    }
  }

  if (!/^[1-9]\d{7,14}$/.test(digits)) return { state: 'invalid' };
  return { state: 'valid', digits };
}

function getZone(score, prof) {
  if (score >= 80) {
    return { key: prof && prof.split ? 'split' : 'strong', ...ZONES[prof && prof.split ? 'split' : 'strong'] };
  }
  if (score >= 60) return { key: 'mid', ...ZONES.mid };
  if (score >= 40) return { key: 'gray', ...ZONES.gray };
  return { key: 'high', ...ZONES.high };
}

function computeResult() {
  const a = state.answers;
  const prof = state.profession;
  const raw = ((a.m * WEIGHTS.m + a.p * WEIGHTS.p + a.d * WEIGHTS.d) / 3) * 100;
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const zone = getZone(score, prof);
  const level = a.routine;
  const exposure = EXPOSURE_LEVELS[level];
  const isCustom = Boolean(prof.custom);

  const result = {
    score,
    zone,
    level,
    exposure,
    isCustom,
    profName: prof.name,
    stage: a.stage,
    autoText: isCustom ? CUSTOM_AUTO[level] : prof.auto,
    stayText: isCustom ? ANCHOR_TEXT[a.anchor] : prof.stay,
    moveText: isCustom ? CUSTOM_MOVE : prof.move,
    matiz: isCustom ? '' : (prof.matiz || ''),
    plan: [STAGE_PLAN[a.stage], ANCHOR_PLAN[a.anchor], ROUTINE_PLAN[level]],
    trap: score >= 80 ? TRAP_COPY.high : TRAP_COPY.base,
    filterRows: FILTERS.map((f) => ({
      key: f.key,
      num: f.num,
      label: f.label,
      weightLabel: f.weightLabel,
      value: a[f.key],
      note: f.notes[a[f.key]]
    }))
  };
  result.shareText = buildShareText(result);
  return result;
}

/* ---------- compartir ---------- */
function getShareUrl() {
  if (!/^https?:$/i.test(window.location.protocol)) return '';
  const path = window.location.pathname.replace(/index\.html?$/i, '');
  return window.location.origin + path;
}

function buildWhatsAppHref(text) {
  return 'https://wa.me/?text=' + encodeURIComponent(text);
}

function buildShareText(res) {
  const lines = [];
  lines.push('*Mi resultado en profesion-IA*');
  lines.push('');
  lines.push(`🧭 Profesión: *${res.profName}*`);
  lines.push(`📍 Etapa: ${STAGE_LABELS[res.stage]}`);
  lines.push('');
  lines.push(`📊 *Resistencia: ${res.score}/100*`);
  lines.push(res.zone.label);
  lines.push('');
  lines.push('*Mis tres filtros*');
  res.filterRows.forEach((f) => {
    lines.push(`• ${f.label}: ${f.value}/3`);
  });
  lines.push('');
  lines.push(`🚪 *Puerta de entrada:* exposición ${res.exposure.label.toLowerCase()} (nivel ${res.level + 1} de 4)`);
  lines.push('');
  lines.push('*Lo que la IA ya puede morder:*');
  lines.push(res.autoText);
  lines.push('');
  lines.push('*Lo que se queda:*');
  lines.push(res.stayText);
  lines.push('');
  lines.push('*Mi próximo movimiento:*');
  lines.push(res.moveText);
  if (res.matiz) {
    lines.push('');
    lines.push(`⚠️ Ojo: ${res.matiz}`);
  }
  lines.push('');
  lines.push('_No es una predicción: es una radiografía para decidir mejor._');
  const url = getShareUrl();
  if (url) {
    lines.push('');
    lines.push(`Haz tu test: ${url}`);
  }
  return lines.join('\n');
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (err) {
    // Seguimos con el método clásico.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.contentEditable = 'true';
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    area.setSelectionRange(0, area.value.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch (err) {
    return false;
  }
}

/* ---------- render del resultado ---------- */
function renderResult(res) {
  if (!els.resultContent) return;

  const offset = (GAUGE_CIRCUMFERENCE * (1 - res.score / 100)).toFixed(2);
  const filterRowsHtml = res.filterRows.map((f) => {
    const segments = [0, 1, 2].map((j) => `<i${j < f.value ? ' class="on"' : ''}></i>`).join('');
    return `
      <li class="filter-row">
        <div class="filter-head">
          <span class="filter-name"><span class="filter-num">${f.num}</span>${escapeHtml(f.label)}</span>
          <span class="filter-score">${f.value}<span>/3</span></span>
        </div>
        <div class="seg-bar" aria-hidden="true">${segments}</div>
        <p class="filter-note">${escapeHtml(f.note)}</p>
      </li>`;
  }).join('');

  const entryMeter = [0, 1, 2, 3].map((j) => {
    const cls = j < res.level ? 'on is-soft' : (j === res.level ? 'on' : '');
    return `<i${cls ? ` class="${cls}"` : ''}></i>`;
  }).join('');

  const entryScale = EXPOSURE_LEVELS.map((lv, j) => {
    let cls = '';
    if (j < res.level) cls = 'is-on';
    if (j === res.level) cls = 'is-on is-active';
    return `<span${cls ? ` class="${cls}"` : ''}>${escapeHtml(lv.short)}</span>`;
  }).join('');

  const planHtml = res.plan.map((text, i) => `
    <li>
      <span class="plan-num" aria-hidden="true">${pad2(i + 1)}</span>
      <p>${escapeHtml(text)}</p>
    </li>`).join('');

  const matizHtml = res.matiz
    ? `<div class="score-matiz"><span>Matiz importante</span><p>${escapeHtml(res.matiz)}</p></div>`
    : '';

  const waHref = buildWhatsAppHref(res.shareText);

  els.resultContent.innerHTML = `
    <section class="result-head" aria-labelledby="resultTitle">
      <p class="eyebrow"><span class="eyebrow-line" aria-hidden="true"></span> Tu radiografía laboral</p>
      <div class="result-head-row">
        <h1 id="resultTitle">Tu profesión,<br>en tres filtros.</h1>
        <div class="result-profile">
          <span class="profile-label">Evaluamos</span>
          <strong>${escapeHtml(res.profName)}</strong>
          <span class="profile-meta">${escapeHtml(STAGE_LABELS[res.stage])}</span>
        </div>
      </div>
    </section>

    <div class="result-grid" style="--zone-bright:${res.zone.bright}">

      <article class="rcard rcard-score" aria-labelledby="scoreCardLabel">
        <div class="rcard-topline">
          <span class="rcard-label" id="scoreCardLabel">Resistencia de tu profesión</span>
          <span class="rcard-index">Índice 0–100</span>
        </div>
        <div class="score-body">
          <div class="gauge" role="img" aria-label="Resistencia de tu profesión: ${res.score} de 100">
            <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
              <circle class="gauge-track" cx="100" cy="100" r="82"></circle>
              <circle class="gauge-fill" cx="100" cy="100" r="82" style="--offset:${offset}px"></circle>
            </svg>
            <div class="gauge-center" aria-hidden="true">
              <span class="gauge-num" id="gaugeNum">${res.score}</span>
              <span class="gauge-max">/ 100</span>
            </div>
          </div>
          <div class="score-copy">
            <span class="zone-pill">${escapeHtml(res.zone.label)}</span>
            <p class="score-diagnosis">${escapeHtml(res.zone.diagnosis)}</p>
          </div>
        </div>
        ${matizHtml}
        <p class="score-foot">El índice no mide tu talento ni predice tu futuro: resume tus tres filtros.</p>
      </article>

      <article class="rcard rcard-filters" aria-labelledby="filtersCardLabel">
        <div class="rcard-topline">
          <span class="rcard-label" id="filtersCardLabel">Tus tres filtros</span>
          <span class="rcard-index">Cada uno vale hasta 3 pts</span>
        </div>
        <ul class="filter-list">${filterRowsHtml}</ul>
        <details class="method">
          <summary>¿Cómo se calcula?</summary>
          <p>Cada filtro vale hasta 3 puntos. El índice pondera <strong>Manos 35%</strong>, <strong>Pago en crisis 30%</strong> y <strong>Demanda futura 35%</strong>. La puerta de entrada se mide aparte, según cuánto de tu día es trabajo de información repetitivo. Las respuestas sugeridas por profesión son una lectura inicial editable, no datos oficiales. Esto no es una predicción individual ni una garantía de empleo.</p>
        </details>
      </article>

      <article class="rcard rcard-entry" aria-labelledby="entryCardLabel">
        <div class="rcard-topline">
          <span class="rcard-label" id="entryCardLabel">Tu puerta de entrada</span>
          <span class="rcard-index">Nivel ${res.level + 1} de 4</span>
        </div>
        <p class="entry-kicker">Nivel de exposición</p>
        <h2 class="entry-level">Exposición ${escapeHtml(res.exposure.label.toLowerCase())}</h2>
        <div class="entry-meter" role="img" aria-label="Exposición ${escapeHtml(res.exposure.label.toLowerCase())}: nivel ${res.level + 1} de 4">${entryMeter}</div>
        <div class="entry-scale" aria-hidden="true">${entryScale}</div>
        <p class="entry-insight"><strong>${escapeHtml(ENTRY_LEADS[res.stage])}</strong> ${escapeHtml(ENTRY_BODIES[res.level])}</p>
        <p class="entry-foot">Mide cuánto de tu día es información repetitiva, no tu talento ni el valor de tu profesión.</p>
      </article>

      <article class="rcard rcard-prof" aria-labelledby="profCardLabel">
        <div class="rcard-topline">
          <span class="rcard-label" id="profCardLabel">Tu profesión por dentro</span>
          <span class="rcard-index">${res.isCustom ? 'Según tus respuestas' : 'Lectura orientativa'}</span>
        </div>
        <div class="prof-blocks">
          <div class="prof-block prof-risk">
            <span class="block-tag">La IA ya puede morder</span>
            <p>${escapeHtml(res.autoText)}</p>
          </div>
          <div class="prof-block prof-stay">
            <span class="block-tag">Lo que se queda</span>
            <p>${escapeHtml(res.stayText)}</p>
          </div>
        </div>
        <div class="next-move">
          <span class="next-move-icon" aria-hidden="true">→</span>
          <div>
            <span class="block-tag">Tu próximo movimiento</span>
            <p>${escapeHtml(res.moveText)}</p>
          </div>
        </div>
      </article>

      <article class="rcard rcard-plan" aria-labelledby="planCardLabel">
        <div class="rcard-topline">
          <span class="rcard-label" id="planCardLabel">Tu plan de aquí en adelante</span>
          <span class="rcard-index">3 movimientos</span>
        </div>
        <ol class="plan-list">${planHtml}</ol>
      </article>

      <article class="rcard rcard-trap" aria-labelledby="trapCardLabel">
        <div class="trap-mark" aria-hidden="true">!</div>
        <div class="rcard-topline">
          <span class="rcard-label" id="trapCardLabel">La trampa de las carreras «seguras»</span>
        </div>
        <p><strong>${escapeHtml(res.trap.lead)}</strong></p>
        <p>${escapeHtml(res.trap.body)}</p>
      </article>

      <article class="rcard rcard-share" id="shareCard" aria-labelledby="shareTitle">
        <div class="share-copy">
          <span class="share-kicker">Guarda tu resultado</span>
          <h2 id="shareTitle">Llévatelo a tu propio WhatsApp.</h2>
          <p>Se abrirá WhatsApp con tu radiografía lista. Escribe tu número para ir directo a tu chat «Mensaje a ti mismo» o al número que prefieras; si lo dejas vacío, eliges el chat dentro de WhatsApp. Nada se envía automáticamente.</p>
        </div>
        <div class="share-actions">
          <div class="wa-target">
            <div class="wa-target-head">
              <label for="waPhone">¿A qué número quieres enviarlo?</label>
              <span class="wa-target-opt">Opcional</span>
            </div>
            <div class="wa-phone-row">
              <select id="waCountry" class="wa-country" aria-label="País del número"></select>
              <input id="waPhone" class="wa-phone" type="tel" inputmode="tel" autocomplete="tel-national" maxlength="22" placeholder="Número de WhatsApp" aria-describedby="waPhoneHint">
            </div>
            <p class="wa-phone-hint" id="waPhoneHint"></p>
          </div>
          <a class="btn btn-wa btn-lg" id="waShareBtn" href="${escapeHtml(waHref)}" target="_blank" rel="noopener">${WA_ICON}<span id="waShareLabel">Recibir mi resultado en mi WhatsApp</span></a>
          <div class="share-secondary">
            <button class="btn btn-outline-light" id="copyBtn" type="button">Copiar resumen</button>
            <button class="btn btn-outline-light" id="restartBtn" type="button">Volver a hacer el test</button>
          </div>
          <div class="share-fallback" id="shareFallback" hidden>
            <label for="shareFallbackText">No se pudo copiar solo. Selecciona el texto y elige «Copiar»:</label>
            <textarea id="shareFallbackText" readonly rows="5" spellcheck="false"></textarea>
          </div>
          <p class="share-privacy">${LOCK_ICON}<span>Solo tú ves este resultado. Si escribes un número, se usa solo en tu dispositivo para abrir ese chat: no se guarda ni se envía a ningún servidor.</span></p>
        </div>
      </article>

    </div>`;

  const waBtn = document.getElementById('waShareBtn');
  const waLabel = document.getElementById('waShareLabel');
  const waCountry = document.getElementById('waCountry');
  const waPhone = document.getElementById('waPhone');
  const waHint = document.getElementById('waPhoneHint');
  const copyBtn = document.getElementById('copyBtn');
  const restartBtn = document.getElementById('restartBtn');
  const gaugeFill = els.resultContent.querySelector('.gauge-fill');
  const gaugeNum = document.getElementById('gaugeNum');

  const waPickerHref = waHref;

  if (waBtn && waLabel && waCountry && waPhone && waHint) {
    const detected = detectCountry();
    waCountry.innerHTML = WA_COUNTRIES
      .map((c) => `<option value="${c.code}"${c.code === detected ? ' selected' : ''}>${escapeHtml(c.name)} +${c.dial}</option>`)
      .join('') + '<option value="otro">Otro país…</option>';
    waCountry.value = detected;

    const refreshWaTarget = () => {
      const countryCode = waCountry.value;
      const other = countryCode === 'otro';
      waPhone.placeholder = other ? 'Ej.: +55 11 91234 5678' : 'Número de WhatsApp';
      waPhone.setAttribute('autocomplete', other ? 'tel' : 'tel-national');
      const target = resolveWhatsAppTarget(waPhone.value, countryCode);

      if (target.state === 'empty') {
        waBtn.setAttribute('href', waPickerHref);
        waBtn.classList.remove('is-invalid');
        waBtn.removeAttribute('aria-disabled');
        waLabel.textContent = 'Recibir mi resultado en mi WhatsApp';
        waPhone.setAttribute('aria-invalid', 'false');
        waHint.classList.remove('is-error', 'is-ok');
        if (countryCode === 'AR') {
          waHint.textContent = 'En Argentina, escribe el número con el 9 después del código de área (ej.: 9 11 1234 5678). O déjalo vacío para elegir tu chat dentro de WhatsApp.';
        } else if (other) {
          waHint.textContent = 'Escribe el número completo con código de país. O déjalo vacío para elegir tu chat dentro de WhatsApp.';
        } else {
          waHint.textContent = 'Déjalo vacío para elegir tu propio chat dentro de WhatsApp.';
        }
        return;
      }

      if (target.state === 'valid') {
        waBtn.setAttribute('href', `https://wa.me/${target.digits}?text=${encodeURIComponent(res.shareText)}`);
        waBtn.classList.remove('is-invalid');
        waBtn.removeAttribute('aria-disabled');
        waLabel.textContent = `Enviar a +${target.digits}`;
        waPhone.setAttribute('aria-invalid', 'false');
        waHint.classList.remove('is-error');
        waHint.classList.add('is-ok');
        waHint.textContent = `Se abrirá el chat de WhatsApp de +${target.digits}; tú das enviar.`;
        return;
      }

      waBtn.setAttribute('href', '#');
      waBtn.classList.add('is-invalid');
      waBtn.setAttribute('aria-disabled', 'true');
      waLabel.textContent = 'Recibir mi resultado en mi WhatsApp';
      waPhone.setAttribute('aria-invalid', 'true');
      waHint.classList.remove('is-ok');
      waHint.classList.add('is-error');
      waHint.textContent = 'Revisa el número: deben quedar entre 8 y 15 dígitos en total (con código de país si es «Otro país»).';
    };

    waCountry.addEventListener('change', refreshWaTarget);
    waPhone.addEventListener('input', refreshWaTarget);
    refreshWaTarget();

    waBtn.addEventListener('click', (event) => {
      if (waBtn.classList.contains('is-invalid')) {
        event.preventDefault();
        refreshWaTarget();
        waPhone.focus();
        showToast('Revisa el número antes de continuar.');
        return;
      }
      sfx('next');
    });
  }

  if (copyBtn) {
    const fallback = document.getElementById('shareFallback');
    const fallbackText = document.getElementById('shareFallbackText');
    copyBtn.addEventListener('click', async () => {
      const ok = await copyText(res.shareText);
      if (ok) {
        if (fallback) fallback.hidden = true;
        sfx('copy');
        showToast('Resumen copiado. Pégalo en tu propio chat de WhatsApp.');
        return;
      }
      if (fallback && fallbackText) {
        fallbackText.value = res.shareText;
        fallback.hidden = false;
        fallbackText.focus();
        fallbackText.select();
        fallbackText.setSelectionRange(0, fallbackText.value.length);
        fallbackText.scrollTop = 0;
      }
      showToast('No se pudo copiar solo. Selecciona el texto y elige «Copiar».');
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener('click', startTest);
  }

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      if (gaugeFill) gaugeFill.classList.add('is-in');
    });
  });
  animateNumber(gaugeNum, res.score);
  sfx('result');
}

function animateNumber(el, target) {
  if (!el) return;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || target === 0) {
    el.textContent = String(target);
    return;
  }
  const duration = 900;
  const start = performance.now();
  el.textContent = '0';
  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(eased * target));
    if (progress < 1) window.requestAnimationFrame(tick);
  };
  window.requestAnimationFrame(tick);
}

/* ---------- inicio ---------- */
function initApp() {
  SoundEngine.init();
  initLandingBg();
  if (els.startBtn) els.startBtn.addEventListener('click', startTest);
  if (els.backBtn) els.backBtn.addEventListener('click', handleBack);
  if (els.nextBtn) els.nextBtn.addEventListener('click', handleNext);
  buildProgress();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
