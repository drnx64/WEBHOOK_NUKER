// ── UI Components ──

// ── Toasts ──
function toast(msg, type = 'info', duration = 3000) {
  const layer = $('toastLayer');
  const icons = {
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  };
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span class="toast-icon">${icons[type] || icons.info}</span><span class="toast-msg">${escapeHtml(msg)}</span>`;
  layer.appendChild(el);
  setTimeout(() => {
    el.style.animation = 'toast-out .25s ease forwards';
    setTimeout(() => el.remove(), 260);
  }, duration);
}

// ── URL Mode ──
let multiMode = false;

function setUrlMode(mode) {
  multiMode = mode === 'multi';
  $('singleUrlMode').style.display = multiMode ? 'none' : '';
  $('multiUrlMode').style.display = multiMode ? '' : 'none';
  $('singleToggle').classList.toggle('active', !multiMode);
  $('multiToggle').classList.toggle('active', multiMode);
  $('statusMode').textContent = multiMode ? 'MULTI' : 'SINGLE';
  toast(multiMode ? 'Multi-webhook mode' : 'Single webhook mode', 'info');
}

function getTargets() {
  if (multiMode) {
    return $('multiTarget').value.trim().split('\n').map(u => u.trim()).filter(u => u.startsWith('https://'));
  }
  const url = $('target').value.trim();
  return url ? [url] : [];
}

// ── History collapsible ──
function toggleHistory() {
  const body = $('historyBody');
  const head = document.querySelector('.history-head');
  body.classList.toggle('open');
  head.classList.toggle('open');
}

// ── Variables ──
function insertVariable(v) {
  const ta = $('body');
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  ta.value = ta.value.substring(0, start) + v + ta.value.substring(end);
  ta.focus();
  ta.selectionStart = ta.selectionEnd = start + v.length;
}

function resolveVariables(str) {
  const now = new Date();
  return str
    .replace(/\{\{timestamp\}\}/g, now.toISOString())
    .replace(/\{\{date\}\}/g, formatDate(now))
    .replace(/\{\{random\}\}/g, Math.random().toString(36).substring(2, 10))
    .replace(/\{\{uuid\}\}/g, 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    }))
    .replace(/\{\{user\}\}/g, ['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Ghost','Shadow','Neon','Viper'][Math.random() * 10 | 0]);
}

// ── Embed Builder ──
let embedFieldCount = 0;

function toggleEmbedBuilder() {
  const eb = $('embedBuilder');
  eb.style.display = eb.style.display === 'none' ? '' : 'none';
}

function addEmbedField() {
  const container = $('embedFields');
  const idx = embedFieldCount++;
  const row = document.createElement('div');
  row.className = 'eb-field-row';
  row.innerHTML = `
    <input type="text" class="ef-name" placeholder="Name" />
    <input type="text" class="ef-val" placeholder="Value" />
    <button class="eb-fld-del" onclick="this.parentElement.remove()">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>`;
  container.appendChild(row);
}

function generateEmbed() {
  const embed = {};
  const title = $('ebTitle').value.trim();
  const desc = $('ebDesc').value.trim();
  const color = $('ebColor').value.replace('#', '');
  const footer = $('ebFooter').value.trim();
  if (title) embed.title = title;
  if (desc) embed.description = desc;
  if (color) embed.color = parseInt(color, 16);
  if (footer) embed.footer = { text: footer };
  const fields = [];
  $$('#embedFields .eb-field-row').forEach(row => {
    const n = row.querySelector('.ef-name').value.trim();
    const v = row.querySelector('.ef-val').value.trim();
    if (n && v) fields.push({ name: n, value: v, inline: true });
  });
  if (fields.length) embed.fields = fields;
  if (Object.keys(embed).length === 0) { toast('Fill in at least one field', 'warning'); return; }
  try {
    const existing = JSON.parse($('body').value || '{}');
    if (!existing.embeds) existing.embeds = [];
    existing.embeds.push(embed);
    $('body').value = JSON.stringify(existing, null, 2);
    toast('Embed generated', 'success');
    $('embedBuilder').style.display = 'none';
  } catch { toast('Invalid JSON in payload', 'error'); }
}

function clearEmbed() {
  $('ebTitle').value = '';
  $('ebDesc').value = '';
  $('ebColor').value = '#5865f2';
  $('ebFooter').value = '';
  $('embedFields').innerHTML = '';
  embedFieldCount = 0;
}

// ── Scheduled Start ──
let scheduledTimer = null;

function toggleScheduled() {
  $('scheduledDelay').disabled = !$('scheduledToggle').checked;
}

// ── Custom Presets ──
function getCustomPresets() {
  return JSON.parse(localStorage.getItem('customPresets') || '[]');
}

function saveCustomPresets(presets) {
  localStorage.setItem('customPresets', JSON.stringify(presets));
  refreshPresetDropdown();
}

function refreshPresetDropdown() {
  const sel = $('packetType');
  const current = sel.value;
  sel.querySelectorAll('[data-custom]').forEach(o => o.remove());
  const custom = getCustomPresets();
  custom.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.name;
    opt.textContent = `📌 ${p.name}`;
    opt.dataset.custom = '1';
    sel.appendChild(opt);
  });
  if (Array.from(sel.options).some(o => o.value === current)) sel.value = current;
  else sel.value = '';
}

function loadPacket() {
  const p = $('packetType').value;
  if (PRESETS[p]) {
    const preset = PRESETS[p];
    const payload = {};
    if (preset.content) payload.content = preset.content;
    if (preset.embeds) payload.embeds = preset.embeds;
    $('body').value = JSON.stringify(payload, null, 2);
    return;
  }
  const custom = getCustomPresets().find(c => c.name === p);
  if (custom) {
    $('body').value = custom.body;
  }
}

function loadPresetPacket(presetKey) {
  $('packetType').value = presetKey;
  loadPacket();
  $('quickPresetPanel').style.display = 'none';
}

function openPresetManager() {
  renderPresetList();
  $('presetModal').classList.add('open');
  $('presetNameInput').value = '';
  $('presetBodyInput').value = '';
}

function closePresetManager() {
  $('presetModal').classList.remove('open');
}

function renderPresetList() {
  const list = $('presetList');
  const presets = getCustomPresets();
  if (!presets.length) {
    list.innerHTML = '<div style="font-family:var(--mono);font-size:.55rem;color:var(--text-muted);padding:8px;text-align:center">No custom presets yet.</div>';
    return;
  }
  list.innerHTML = presets.map((p, i) => `
    <div class="preset-item">
      <span class="pname">${escapeHtml(p.name)}</span>
      <button class="pedit" onclick="loadPresetToEdit(${i})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:11px;height:11px"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </button>
      <button class="pdel" onclick="deletePreset(${i})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:11px;height:11px"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  `).join('');
}

function savePreset() {
  const name = $('presetNameInput').value.trim();
  const body = $('presetBodyInput').value.trim();
  if (!name || !body) { toast('Name and body required', 'warning'); return; }
  const presets = getCustomPresets();
  const existing = presets.findIndex(p => p.name === name);
  if (existing >= 0) presets[existing] = { name, body };
  else presets.push({ name, body });
  saveCustomPresets(presets);
  $('presetNameInput').value = '';
  $('presetBodyInput').value = '';
  renderPresetList();
  toast(`Preset "${name}" saved`, 'success');
}

function deletePreset(idx) {
  const presets = getCustomPresets();
  const name = presets[idx].name;
  presets.splice(idx, 1);
  saveCustomPresets(presets);
  renderPresetList();
  toast(`Preset "${name}" deleted`, 'warning');
}

function loadPresetToEdit(idx) {
  const presets = getCustomPresets();
  $('presetNameInput').value = presets[idx].name;
  $('presetBodyInput').value = presets[idx].body;
}

// ── Quick Preset Browser ──
function toggleQuickPresets() {
  const panel = $('quickPresetPanel');
  panel.style.display = panel.style.display === 'none' ? '' : 'none';
  if (panel.style.display !== 'none') renderQuickPresets();
}

function renderQuickPresets() {
  const container = $('quickPresetList');
  const grouped = getPresetsByCategory();
  let html = '';
  Object.entries(grouped).forEach(([cat, presets]) => {
    if (!presets.length) return;
    html += `<div class="quick-cat">${escapeHtml(cat)}</div>`;
    presets.forEach(({ key, label }) => {
      html += `<div class="quick-preset-item" onclick="loadPresetPacket('${key}')">
        <span>${escapeHtml(label)}</span>
        <span class="pr-badge">RICH</span>
      </div>`;
    });
  });
  container.innerHTML = html || '<div style="padding:8px;text-align:center;font-size:.55rem;color:var(--text-muted)">No presets</div>';
}

// ── Delete Modal ──
function openModal() {
  const targets = getTargets();
  $('modalUrl').textContent = targets[0] || 'No target set';
  $('deleteModal').classList.add('open');
}

function closeModal() {
  $('deleteModal').classList.remove('open');
}

async function confirmDelete() {
  closeModal();
  sysLog('Initiating permanent deletion...', 'info');
  const ok = await dispatch('DELETE');
  if (ok) {
    sysLog('WEBHOOK DELETED — Bridge burned successfully', 'success');
    setHealth('offline');
    toast('Webhook deleted', 'success');
  }
}

// ── Response Viewer ──
function showResponse(data) {
  const viewer = $('responseViewer');
  const str = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
  viewer.textContent = str;
  viewer.classList.add('open');
}

function hideResponse() {
  $('responseViewer').classList.remove('open');
  $('responseViewer').textContent = '';
}
