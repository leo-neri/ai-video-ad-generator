/**
 * Poll job status and swap UI states (vanilla fetch, 3s interval).
 */
(function () {
  var cfg = window.HELLYEAH_JOB;
  if (!cfg || !cfg.statusUrl) return;

  var loading = document.getElementById('job-state-loading');
  var done = document.getElementById('job-state-done');
  var fail = document.getElementById('job-state-failed');
  var statusEl = document.getElementById('job-status-text');
  var barFill = document.getElementById('job-progress-fill');
  var messages = [
    'Criando o roteiro…',
    'Renderizando cenas…',
    'Quase lá…',
    'Polindo o cut…',
  ];

  var msgIndex = 0;
  var msgTimer = null;
  var lp = null;

  function startMotion() {
    if (!window.LivingProgress || !barFill) return;
    lp = new window.LivingProgress(barFill, 92);
    lp.tick();
    msgTimer = window.setInterval(function () {
      msgIndex = (msgIndex + 1) % messages.length;
      if (statusEl) statusEl.textContent = messages[msgIndex];
    }, 3500);
  }

  function stopMotion(fillFull) {
    if (msgTimer) {
      window.clearInterval(msgTimer);
      msgTimer = null;
    }
    if (lp) {
      lp.stop(!!fillFull);
      lp = null;
    }
  }

  function showLoading() {
    if (loading) loading.classList.remove('hidden');
    if (done) done.classList.add('hidden');
    if (fail) fail.classList.add('hidden');
  }

  function showDone(data) {
    stopMotion(true);
    if (loading) loading.classList.add('hidden');
    if (fail) fail.classList.add('hidden');
    if (done) done.classList.remove('hidden');
    var vid = document.getElementById('job-video');
    var dl = document.getElementById('job-download');
    if (data && data.output_url && vid) {
      vid.src = data.output_url;
      vid.classList.remove('hidden');
    }
    if (data && data.output_url && dl) {
      dl.href = data.output_url;
      dl.classList.remove('opacity-40', 'pointer-events-none');
    }
  }

  function showFailed(data) {
    stopMotion(false);
    if (loading) loading.classList.add('hidden');
    if (done) done.classList.add('hidden');
    if (fail) fail.classList.remove('hidden');
    var err = document.getElementById('job-error-text');
    if (err && data && data.error_message) err.textContent = data.error_message;
  }

  function applyState(data) {
    if (!data) return;
    var s = data.status;
    if (s === 'PENDING' || s === 'PROCESSING') {
      showLoading();
      return;
    }
    if (s === 'DONE') {
      showDone(data);
      return;
    }
    if (s === 'FAILED') {
      showFailed(data);
    }
  }

  function poll() {
    fetch(cfg.statusUrl, { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        applyState(data);
        if (data.status === 'DONE' || data.status === 'FAILED') return;
        window.setTimeout(poll, cfg.pollMs || 3000);
      })
      .catch(function () {
        window.setTimeout(poll, cfg.pollMs || 3000);
      });
  }

  applyState({
    status: cfg.initialStatus,
    output_url: cfg.outputUrl,
    error_message: cfg.errorMessage,
  });

  if (cfg.initialStatus === 'PENDING' || cfg.initialStatus === 'PROCESSING') {
    startMotion();
    poll();
  }
})();
