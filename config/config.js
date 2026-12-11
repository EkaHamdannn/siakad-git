(function (root) {
  const VALID_ENVS = ['development', 'testing', 'production'];
  const configs = root.SIAKAD_CONFIGS || {};

  function resolveEnvironment() {
    if (typeof window !== 'undefined' && window.location) {
      const params = new URLSearchParams(window.location.search || '');
      const envParam = String(params.get('env') || '').trim().toLowerCase();
      if (VALID_ENVS.includes(envParam)) {
        return envParam;
      }

      const hostname = window.location.hostname || '';
      if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return 'development';
      }
    }

    return 'production';
  }

  const env = resolveEnvironment();
  const APP_CONFIG = configs[env] || configs.production;

  if (typeof window !== 'undefined') {
    window.APP_CONFIG = APP_CONFIG;
  } else {
    root.APP_CONFIG = APP_CONFIG;
  }

  if (APP_CONFIG && APP_CONFIG.debug) {
    console.log('[SIAKAD] Lingkungan aktif:', env, APP_CONFIG);
  }

  function renderEnvBadge() {
    if (typeof document === 'undefined' || !APP_CONFIG || !APP_CONFIG.showEnvBadge) {
      return;
    }

    const badge = document.getElementById('env-badge');
    if (badge) {
      badge.textContent = String(APP_CONFIG.env || '').toUpperCase();
      badge.classList.add(`env-badge--${APP_CONFIG.env}`);
      badge.hidden = false;
      return;
    }

    const brand = document.querySelector('.brand');
    if (!brand) return;

    const el = document.createElement('span');
    el.id = 'env-badge';
    el.className = `env-badge env-badge--${APP_CONFIG.env}`;
    el.textContent = String(APP_CONFIG.env || '').toUpperCase();
    brand.appendChild(el);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', renderEnvBadge);
    } else {
      renderEnvBadge();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
