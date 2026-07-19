// ── Webhook History (localStorage) ──

function dbPush(url) {
  if (!url || !url.startsWith('https://')) return;
  let db = JSON.parse(localStorage.getItem('webhookDB') || '[]');
  db = db.filter(u => u !== url);
  db.unshift(url);
  if (db.length > 100) db = db.slice(0, 100);
  localStorage.setItem('webhookDB', JSON.stringify(db));
  refreshDB();
}

function dbRemove(url, e) {
  if (e) { e.stopPropagation(); }
  let db = JSON.parse(localStorage.getItem('webhookDB') || '[]');
  db = db.filter(u => u !== url);
  localStorage.setItem('webhookDB', JSON.stringify(db));
  refreshDB();
}

function refreshDB() {
  const list = $('webhookHistory');
  const empty = $('historyEmpty');
  let db = JSON.parse(localStorage.getItem('webhookDB') || '[]');
  list.querySelectorAll('.history-item').forEach(c => c.remove());
  empty.style.display = db.length ? 'none' : '';
  const searchVal = ($('historySearch')?.value || '').toLowerCase();
  db.forEach(url => {
    const item = document.createElement('div');
    item.className = 'history-item';
    if (searchVal && !url.toLowerCase().includes(searchVal)) item.classList.add('hidden');
    item.innerHTML = `
      <span class="h-dot"></span>
      <span class="h-url">${escapeHtml(url)}</span>
      <button class="h-del" onclick="event.stopPropagation(); dbRemove('${escapeHtml(url)}', event)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>`;
    item.onclick = () => {
      $('target').value = url;
      onUrlChange(url);
    };
    list.insertBefore(item, empty);
  });
  const cnt = document.getElementById('historyCount');
  if (cnt) cnt.textContent = db.length;
}

function clearHistory() {
  localStorage.removeItem('webhookDB');
  refreshDB();
  sysLog('Local webhook database wiped', 'warning');
  toast('Database wiped', 'warning');
}

function filterHistory(q) {
  $$('.history-item').forEach(c => {
    const url = c.querySelector('.h-url')?.textContent.toLowerCase() || '';
    c.classList.toggle('hidden', !url.includes(q.toLowerCase()));
  });
}

function importWebhooks() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.txt,.csv';
  input.onchange = async (e) => {
    const text = await e.target.files[0].text();
    const urls = text.split('\n').map(u => u.trim()).filter(u => u.startsWith('https://discord.com/api/webhooks/'));
    if (!urls.length) { toast('No valid webhook URLs found', 'error'); return; }
    let db = JSON.parse(localStorage.getItem('webhookDB') || '[]');
    urls.forEach(u => { db = db.filter(x => x !== u); db.unshift(u); });
    if (db.length > 100) db = db.slice(0, 100);
    localStorage.setItem('webhookDB', JSON.stringify(db));
    refreshDB();
    toast(`Imported ${urls.length} webhook(s)`, 'success');
  };
  input.click();
}

function exportWebhooks() {
  const db = JSON.parse(localStorage.getItem('webhookDB') || '[]');
  if (!db.length) { toast('No webhooks to export', 'warning'); return; }
  const blob = new Blob([db.join('\n')], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `webhooks_${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
  toast(`Exported ${db.length} webhook(s)`, 'success');
}
