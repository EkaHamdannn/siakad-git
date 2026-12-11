const test = require('node:test');
const assert = require('node:assert/strict');
const { tambahMahasiswa, hapusMahasiswa } = require('../js/mahasiswa.js');

test('TC-01 tambahMahasiswa menambah data valid tanpa mengubah array asli', () => {
  const daftarAwal = [{ nim: '202601001', nama: 'Ani', prodi: 'Sistem Informasi' }];
  const daftarBaru = tambahMahasiswa(daftarAwal, {
    nim: '202601002',
    nama: 'Budi',
    prodi: 'Teknik Informatika',
  });

  assert.equal(daftarAwal.length, 1);
  assert.equal(daftarBaru.length, 2);
  assert.deepEqual(daftarBaru[1], {
    nim: '202601002',
    nama: 'Budi',
    prodi: 'Teknik Informatika',
  });
});

test('TC-02 tambahMahasiswa menolak NIM, nama, atau prodi kosong', () => {
  assert.throws(
    () => tambahMahasiswa([], { nim: '', nama: 'Budi', prodi: 'Informatika' }),
    Error
  );
  assert.throws(
    () => tambahMahasiswa([], { nim: '202601001', nama: '   ', prodi: 'Informatika' }),
    Error
  );
  assert.throws(
    () => tambahMahasiswa([], { nim: '202601001', nama: 'Budi', prodi: '' }),
    Error
  );
});

test('TC-03 tambahMahasiswa menolak NIM yang sudah terdaftar', () => {
  const daftarAwal = [{ nim: '202601001', nama: 'Ani', prodi: 'Sistem Informasi' }];

  assert.throws(
    () =>
      tambahMahasiswa(daftarAwal, {
        nim: '202601001',
        nama: 'Budi',
        prodi: 'Teknik Informatika',
      }),
    Error
  );
});

test('TC-04 hapusMahasiswa hanya menghapus NIM yang dipilih dan data lain tetap ada', () => {
  const daftarAwal = [
    { nim: '202601001', nama: 'Ani', prodi: 'Sistem Informasi' },
    { nim: '202601002', nama: 'Budi', prodi: 'Teknik Informatika' },
  ];

  const hasil = hapusMahasiswa(daftarAwal, '202601001');

  assert.equal(daftarAwal.length, 2);
  assert.equal(hasil.length, 1);
  assert.deepEqual(hasil, [
    { nim: '202601002', nama: 'Budi', prodi: 'Teknik Informatika' },
  ]);
});
