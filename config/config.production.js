(function (root) {
  root.SIAKAD_CONFIGS = root.SIAKAD_CONFIGS || {};
  root.SIAKAD_CONFIGS.production = {
    env: 'production',
    appName: 'SIAKAD',
    debug: false,
    showEnvBadge: false,
    apiBaseUrl: 'https://siakad.example.ac.id',
    logLevel: 'error',
  };
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof module !== 'undefined') {
  module.exports = globalThis.SIAKAD_CONFIGS.production;
}
