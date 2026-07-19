// ── Stats Tracking ──
let stats = { sent: 0, ok: 0, fail: 0 };
let consecutiveFails = 0;
let backoffMultiplier = 1;

function updateStats() {
  $('statSent').textContent = stats.sent;
  $('statOk').textContent = stats.ok;
  $('statFail').textContent = stats.fail;
  const pct = stats.sent > 0 ? Math.round((stats.ok / stats.sent) * 100) : null;
  $('statRate').textContent = pct !== null ? pct + '%' : '—';
  const bar = $('progBar');
  bar.style.width = (pct ?? 0) + '%';
  bar.className = 'prog-bar' + (pct !== null && pct < 70 ? ' hot' : '');
}

function resetStats() {
  stats = { sent: 0, ok: 0, fail: 0 };
  consecutiveFails = 0;
  backoffMultiplier = 1;
  updateStats();
}
