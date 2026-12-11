const test = require('node:test');
const assert = require('node:assert/strict');
const { tambahNilai, hitungIpk } = require('../js/nilai.js');

test('TC-09 hitungIpk untuk A (3 SKS) dan B (2 SKS) bernilai 3.6', () => {
  let daftarNilai = [];
  daftarNilai = tambahNilai(daftarNilai, {
    nim: '202601001',
    mataKuliah: 'Basis Data',
    sks: 3,
    nilaiHuruf: 'A',
  });
  daftarNilai = tambahNilai(daftarNilai, {
    nim: '202601001',
    mataKuliah: 'Jaringan Komputer',
    sks: 2,
    nilaiHuruf: 'B',
  });

  assert.equal(hitungIpk(daftarNilai, '202601001'), 3.6);
});

test('TC-10 hitungIpk bernilai 0 jika belum ada nilai', () => {
  assert.equal(hitungIpk([], '202601001'), 0);

  const daftarNilai = tambahNilai([], {
    nim: '202601002',
    mataKuliah: 'Pemrograman Web',
    sks: 3,
    nilaiHuruf: 'A',
  });
  assert.equal(hitungIpk(daftarNilai, '202601001'), 0);
});

test('TC-11 tambahNilai menolak nilai huruf di luar A sampai E', () => {
  assert.throws(
    () =>
      tambahNilai([], {
        nim: '202601001',
        mataKuliah: 'Pemrograman Web',
        sks: 3,
        nilaiHuruf: 'F',
      }),
    Error
  );
  assert.throws(
    () =>
      tambahNilai([], {
        nim: '202601001',
        mataKuliah: 'Pemrograman Web',
        sks: 3,
        nilaiHuruf: 'AB',
      }),
    Error
  );
});
