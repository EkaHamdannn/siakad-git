const test = require('node:test');
const assert = require('node:assert/strict');

if (typeof globalThis.window === 'undefined') {
  globalThis.window = {};
}

if (typeof globalThis.localStorage === 'undefined') {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => store.set(key, String(value)),
    removeItem: (key) => store.delete(key),
    clear: () => store.clear(),
  };
}

const krs = require('../js/krs.js');
const nilai = require('../js/nilai.js');
const { tambahMahasiswa, hapusMahasiswa } = require('../js/mahasiswa.js');

test('TC-12 require krs.js dan nilai.js terlebih dahulu lalu mahasiswa.js tetap berjalan normal', () => {
  assert.equal(typeof krs.tambahKrs, 'function');
  assert.equal(typeof nilai.hitungIpk, 'function');

  const daftar1 = tambahMahasiswa([], {
    nim: '202601001',
    nama: 'Ani',
    prodi: 'Sistem Informasi',
  });
  const daftar2 = tambahMahasiswa(daftar1, {
    nim: '202601002',
    nama: 'Budi',
    prodi: 'Teknik Informatika',
  });

  assert.equal(daftar2.length, 2);

  const daftarSetelahHapus = hapusMahasiswa(daftar2, '202601001');
  assert.equal(daftarSetelahHapus.length, 1);
  assert.deepEqual(daftarSetelahHapus, [
    { nim: '202601002', nama: 'Budi', prodi: 'Teknik Informatika' },
  ]);
});
