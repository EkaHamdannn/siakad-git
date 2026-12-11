(function (root) {
  root.SIAKAD_CONFIGS = root.SIAKAD_CONFIGS || {};
  root.SIAKAD_CONFIGS.testing = {
    env: 'testing',
    appName: 'SIAKAD',
    debug: true,
    showEnvBadge: true,
    apiBaseUrl: 'http://localhost/siakad-git',
    logLevel: 'info',
  };
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof module !== 'undefined') {
  module.exports = globalThis.SIAKAD_CONFIGS.testing;
}
