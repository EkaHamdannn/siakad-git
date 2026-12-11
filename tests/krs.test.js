const test = require('node:test');
const assert = require('node:assert/strict');
const { DAFTAR_MATA_KULIAH, tambahKrs, hitungTotalSks } = require('../js/krs.js');

test('TC-05 tambahKrs menambah mata kuliah', () => {
  const krsAwal = [];
  const mkPertama = DAFTAR_MATA_KULIAH[0];
  const krsBaru = tambahKrs(krsAwal, '202601001', mkPertama.kode);

  assert.equal(krsAwal.length, 0);
  assert.equal(krsBaru.length, 1);
  assert.equal(krsBaru[0].nim, '202601001');
  assert.equal(krsBaru[0].kodeMk, mkPertama.kode);
});

test('TC-06 tambahKrs menolak mata kuliah yang sama untuk NIM yang sama', () => {
  const mkPertama = DAFTAR_MATA_KULIAH[0];
  const krsAwal = tambahKrs([], '202601001', mkPertama.kode);

  assert.throws(() => tambahKrs(krsAwal, '202601001', mkPertama.kode), Error);
});

test('TC-07 tambahKrs menolak jika total melebihi 24 SKS', () => {
  let daftarKrs = [];
  // IF101 (4) + IF102 (4) + IF103 (3) + IF104 (3) + IF105 (3) + IF106 (3) + IF107 (3) = 23 SKS
  const kodeDiambil = ['IF101', 'IF102', 'IF103', 'IF104', 'IF105', 'IF106', 'IF107'];
  for (const kode of kodeDiambil) {
    daftarKrs = tambahKrs(daftarKrs, '202601001', kode);
  }

  assert.equal(hitungTotalSks(daftarKrs, '202601001'), 23);
  // IF108 (3 SKS) -> 23 + 3 = 26 SKS (> 24 SKS) harus ditolak
  assert.throws(() => tambahKrs(daftarKrs, '202601001', 'IF108'), Error);
});

test('TC-08 hitungTotalSks menghitung per NIM', () => {
  let daftarKrs = [];
  daftarKrs = tambahKrs(daftarKrs, '202601001', 'IF101'); // 4 SKS
  daftarKrs = tambahKrs(daftarKrs, '202601001', 'IF103'); // 3 SKS
  daftarKrs = tambahKrs(daftarKrs, '202601002', 'IF102'); // 4 SKS

  assert.equal(hitungTotalSks(daftarKrs, '202601001'), 7);
  assert.equal(hitungTotalSks(daftarKrs, '202601002'), 4);
  assert.equal(hitungTotalSks(daftarKrs, '999999999'), 0);
});
