// ── Webhook Probing ──
let autoScanTimer = null;

async function runScan() {
  const targets = getTargets();
  const url = targets[0];
  if (!url || !url.startsWith('https://discord.com/api/webhooks/')) {
    setHealth('unknown');
    sysLog('Invalid Discord URL — Enter a real webhook link', 'error');
    return false;
  }

  setHealth('checking');
  $('scanBtn').disabled = true;
  sysLog(`Probing webhook — ${url}`, 'info');

  const t0 = performance.now();
  try {
    const r = await fetch(url, { method: 'GET', signal: AbortSignal.timeout(6000) });
    const ms = Math.round(performance.now() - t0);
    const s = r.status;

    if (r.ok) {
      setHealth('online', ms, s);
      sysLog(`Webhook is LIVE — Response received in ${ms}ms`, 'success');
      toast('Webhook is LIVE', 'success');
    } else if (s === 404) {
      setHealth('offline');
      sysLog('Webhook is DEAD — Deleted or invalid (404)', 'error');
      toast('Webhook is DEAD (404)', 'error');
    } else if (s === 401) {
      setHealth('offline');
      sysLog('Unauthorized — Invalid token or removed (401)', 'error');
      toast('Webhook unauthorized (401)', 'error');
    } else if (s === 429) {
      setHealth('checking');
      sysLog('Rate Limited — Discord blocking momentarily (429)', 'warning');
    } else {
      setHealth('unknown');
      sysLog(`Discord returned status ${s}`, 'warning');
    }
  } catch (e) {
    setHealth('offline');
    sysLog(`Connection Failed — ${e.message}`, 'error');
    toast('Connection failed', 'error');
  }

  $('scanBtn').disabled = false;
  scheduleAutoScan();
  return true;
}

function setHealth(state, ms) {
  const pill = $('healthPill');
  const text = $('healthText');
  const lat = $('healthLatency');
  pill.className = 'health-pill ' + (state === 'unknown' ? '' : state);
  const labels = { online: 'ONLINE', offline: 'OFFLINE', checking: 'PROBING.', unknown: 'NO WEBHOOK' };
  text.textContent = labels[state] || 'UNKNOWN';
  lat.textContent = ms !== undefined ? `· ${ms}ms` : '';
}

function scheduleAutoScan() {
  clearTimeout(autoScanTimer);
  const targets = getTargets();
  if (targets.length && targets[0].startsWith('https://'))
    autoScanTimer = setTimeout(runScan, 30000);
}

function onUrlChange(val) {
  dbPush(val);
  clearTimeout(autoScanTimer);
  clearTimeout(window._scanDebounce);
  setHealth('unknown');
  if (val.startsWith('https://'))
    window._scanDebounce = setTimeout(runScan, 1400);
}
