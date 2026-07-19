// ── Activity Log ──
let currentFilter = 'all';

const LEVEL_META = {
  info: { label: 'INFO', cls: 'll-info' },
  success: { label: 'SENT', cls: 'll-success' },
  warning: { label: 'LIMIT', cls: 'll-warning' },
  error: { label: 'DEAD', cls: 'll-error' },
};

function sysLog(msg, level = 'info') {
  const tel = $('telemetry');
  const ts = formatTimestamp(new Date());
  const meta = LEVEL_META[level] || LEVEL_META.info;
  const row = document.createElement('div');
  row.className = `log-entry ${meta.cls} new`;
  row.dataset.level = level;
  row.innerHTML = `
    <span class="le-ts">${ts}</span>
    <span class="le-lv">${meta.label}</span>
    <span class="le-msg">${escapeHtml(msg)}</span>`;
  if (currentFilter !== 'all' && level !== currentFilter) row.classList.add('hidden');
  tel.appendChild(row);
  tel.scrollTop = tel.scrollHeight;
  setTimeout(() => row.classList.remove('new'), 800);
}

function setFilter(f, btn) {
  currentFilter = f;
  $$('.log-filter').forEach(b => (b.className = 'log-filter'));
  const map = { all: 'active-all', success: 'active-ok', warning: 'active-warn', error: 'active-err' };
  btn.classList.add('log-filter', map[f] || 'active-all');
  $$('.log-entry').forEach(row => {
    row.classList.toggle('hidden', f !== 'all' && row.dataset.level !== f);
  });
}

function clearLog() {
  $('telemetry').innerHTML = '';
}

function exportLog() {
  const entries = $$('#telemetry .log-entry');
  if (!entries.length) { toast('Nothing to export', 'warning'); return; }
  let text = 'Time\tLevel\tMessage\n';
  entries.forEach(e => {
    const ts = e.querySelector('.le-ts')?.textContent || '';
    const lv = e.querySelector('.le-lv')?.textContent || '';
    const msg = e.querySelector('.le-msg')?.textContent || '';
    text += `${ts}\t${lv}\t${msg}\n`;
  });
  const blob = new Blob([text], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `log_${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Log exported', 'success');
}
