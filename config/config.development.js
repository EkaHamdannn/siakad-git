(function (root) {
  root.SIAKAD_CONFIGS = root.SIAKAD_CONFIGS || {};
  root.SIAKAD_CONFIGS.development = {
    env: 'development',
    appName: 'SIAKAD',
    debug: true,
    showEnvBadge: true,
    apiBaseUrl: 'http://localhost/siakad-git',
    logLevel: 'debug',
  };
})(typeof window !== 'undefined' ? window : globalThis);

if (typeof module !== 'undefined') {
  module.exports = globalThis.SIAKAD_CONFIGS.development;
}
