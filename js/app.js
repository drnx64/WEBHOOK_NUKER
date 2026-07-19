// ── Application Entry ──

// ── Keyboard Shortcuts ──
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    if ($('presetModal')?.classList.contains('open')) return;
    if ($('deleteModal')?.classList.contains('open')) return;
    e.preventDefault();
    dispatch('POST');
  }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 's' || e.key === 'S')) {
    e.preventDefault();
    toggleSpam();
  }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'r' || e.key === 'R')) {
    e.preventDefault();
    runScan();
  }
  if (e.key === 'Escape') {
    if ($('deleteModal')?.classList.contains('open')) closeModal();
    if ($('presetModal')?.classList.contains('open')) closePresetManager();
  }
});

// ── Close modals on overlay click ──
['deleteModal', 'presetModal'].forEach(id => {
  const el = $(id);
  if (el) el.addEventListener('click', function(e) {
    if (e.target === this) {
      if (id === 'deleteModal') closeModal();
      if (id === 'presetModal') closePresetManager();
    }
  });
});

// ── Populate preset dropdown ──
function populatePresetDropdown() {
  const sel = $('packetType');
  sel.innerHTML = '<option value="">— Custom Body —</option>';
  const grouped = getPresetsByCategory();
  Object.entries(grouped).forEach(([cat, presets]) => {
    if (!presets.length) return;
    const group = document.createElement('optgroup');
    group.label = cat;
    presets.forEach(({ key, label }) => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = label;
      group.appendChild(opt);
    });
    sel.appendChild(group);
  });
  refreshPresetDropdown();
}

// ── Status bar update ──
function updateStatusBar() {
  const targets = getTargets();
  $('statusTargets').textContent = targets.length ? `${targets.length} target(s)` : 'No target';
}

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  populatePresetDropdown();
  refreshDB();
  updateStatusBar();
  sysLog('Discord Webhook Suite v4 loaded', 'info');
  toast('Webhook Manager v4 ready', 'info', 2000);

  $('target').addEventListener('input', updateStatusBar);
  $('multiTarget').addEventListener('input', updateStatusBar);
});
