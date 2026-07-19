// ── Message Dispatch & Spam Logic ──
let spamSession = null;
let burstRemaining = 0;

function resolvePayload() {
  return resolveVariables($('body').value);
}

async function dispatch(method) {
  const targets = getTargets();
  if (!targets.length) {
    sysLog('Missing URL — Cannot send without a target', 'error');
    toast('No target URL', 'error');
    return false;
  }

  const msg = resolvePayload();
  let allOk = true;

  for (const url of targets) {
    stats.sent++;
    updateStats();

    try {
      const r = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: method !== 'GET' && method !== 'DELETE' ? msg : null,
      });

      if (r.ok || r.status === 204) {
        stats.ok++;
        consecutiveFails = 0;
        backoffMultiplier = 1;
        const suffix = targets.length > 1 ? ` [${url.slice(0, 45)}...]` : '';
        sysLog(`Message delivered — Discord accepted (${r.status})${suffix}`, 'success');
        updateStats();
        try {
          const j = await r.clone().json().catch(() => null);
          showResponse(j || { status: r.status, ok: true });
        } catch { showResponse({ status: r.status, ok: true }); }
      } else if (r.status === 429) {
        stats.fail++; consecutiveFails++; allOk = false;
        const suffix = targets.length > 1 ? ` [${url.slice(0, 45)}...]` : '';
        sysLog(`Rate Limited — Discord blocking (429)${suffix}`, 'warning');
        updateStats();
        showResponse({ status: 429, error: 'Rate Limited', retryAfter: r.headers.get('Retry-After') });
      } else if (r.status === 404) {
        stats.fail++; consecutiveFails++; allOk = false;
        const suffix = targets.length > 1 ? ` [${url.slice(0, 45)}...]` : '';
        sysLog(`Webhook DEAD — Invalid or deleted (404)${suffix}`, 'error');
        updateStats();
      } else {
        stats.fail++; consecutiveFails++; allOk = false;
        const suffix = targets.length > 1 ? ` [${url.slice(0, 45)}...]` : '';
        sysLog(`Delivery failed — Error ${r.status}${suffix}`, 'error');
        updateStats();
        showResponse({ status: r.status, error: 'Unexpected response' });
      }
    } catch (e) {
      stats.fail++; consecutiveFails++; allOk = false;
      sysLog(`Network Error — Could not reach Discord (${e.message})`, 'error');
      updateStats();
    }
  }
  return allOk;
}

// ── Spam Logic ──
function toggleSpam() {
  if (spamSession) { haltSpam(); return; }

  const targets = getTargets();
  if (!targets.length) { toast('Enter a webhook URL first', 'warning'); return; }

  // Burst
  const burst = parseInt($('burstCount').value) || 0;
  burstRemaining = burst;

  // Scheduled
  if ($('scheduledToggle').checked) {
    const delaySec = parseInt($('scheduledDelay').value) || 10;
    toast(`Spam starts in ${delaySec}s`, 'info');
    sysLog(`Scheduled spam — Starting in ${delaySec}s`, 'info');
    scheduledTimer = setTimeout(() => startSpam(), delaySec * 1000);
    return;
  }
  startSpam();
}

function startSpam() {
  const ms = Math.max(50, parseInt($('latency').value) || 1000);
  const threads = clamp(parseInt($('threadCount').value) || 1, 1, 20);

  resetStats();
  sysLog(`Spam started — Delay: ${ms}ms, Threads: ${threads}${burstRemaining ? ', Burst: ' + burstRemaining : ''}`, 'info');
  toast('Spam started', 'success');

  const btn = $('spamBtn');
  btn.classList.add('live');
  btn.innerHTML = `${ICONS.zap} Pause Spam`;

  let active = true;
  spamSession = { active };

  const tick = async () => {
    if (!spamSession.active) return;
    const currentDelay = Math.min(Math.round(ms * backoffMultiplier), 30000);

    const promises = [];
    for (let t = 0; t < threads; t++) {
      if (burstRemaining > 0 && stats.sent >= burstRemaining) {
        haltSpam();
        toast('Burst complete', 'success');
        return;
      }
      promises.push(dispatch('POST'));
    }
    await Promise.all(promises);

    if (consecutiveFails >= 5) {
      sysLog('Auto-stopped — Webhook dead or heavily rate limited', 'error');
      toast('Auto-stopped — too many failures', 'error');
      haltSpam();
      return;
    }

    // Auto-backoff
    if (consecutiveFails > 0 && stats.fail > stats.ok)
      backoffMultiplier = Math.min(backoffMultiplier * 1.5, 10);
    else if (backoffMultiplier > 1)
      backoffMultiplier = Math.max(1, backoffMultiplier * 0.9);

    if (spamSession.active)
      spamSession._timer = setTimeout(tick, currentDelay);
  };

  spamSession._timer = setTimeout(tick, ms);
  spamSession.threads = threads;
}

function haltSpam() {
  clearTimeout(scheduledTimer);
  if (spamSession && spamSession._timer) clearTimeout(spamSession._timer);
  if (spamSession) spamSession.active = false;
  spamSession = null;

  const btn = $('spamBtn');
  btn.classList.remove('live');
  btn.innerHTML = `${ICONS.zap} Start Spam`;
  sysLog(`Spam stopped — Processed ${stats.sent} total requests`, 'info');
  if (stats.sent > 0) toast(`Spam stopped — ${stats.sent} requests`, 'info');
}
