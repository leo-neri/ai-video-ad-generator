/**
 * Non-linear "living" progress bar — eases toward a cap without lying at 100%.
 */
(function (global) {
  function LivingProgress(barEl, targetCap) {
    this.bar = barEl;
    this.cap = targetCap != null ? targetCap : 92;
    this.value = 4;
    this._handle = null;
  }

  LivingProgress.prototype.tick = function () {
    var self = this;
    if (!this.bar) return;
    var room = this.cap - this.value;
    if (room <= 0.15) return;
    var jitter = Math.random() * 1.1;
    var ease = room * (0.035 + Math.random() * 0.04);
    this.value = Math.min(this.cap, this.value + jitter + ease);
    this.bar.style.width = this.value.toFixed(2) + '%';
    this._handle = requestAnimationFrame(function () {
      self.tick();
    });
  };

  LivingProgress.prototype.stop = function (fillToFull) {
    if (this._handle) {
      cancelAnimationFrame(this._handle);
      this._handle = null;
    }
    if (this.bar && fillToFull) {
      this.bar.style.width = '100%';
    }
  };

  global.LivingProgress = LivingProgress;
})(window);
