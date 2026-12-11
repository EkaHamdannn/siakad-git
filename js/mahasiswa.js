/**
 * Menambahkan data mahasiswa baru ke daftar tanpa memutasi array asal.
 * @param {Array<Object>} daftar
 * @param {{ nim?: string, nama?: string, prodi?: string, programStudi?: string }} data
 * @returns {Array<Object>}
 */
function tambahMahasiswa(daftar, data) {
  if (!Array.isArray(daftar)) {
    throw new Error('Daftar mahasiswa harus berupa array.');
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Data mahasiswa tidak valid.');
  }

  const nim = String(data.nim ?? '').trim();
  const nama = String(data.nama ?? '').trim();
  const usesProgramStudi = 'programStudi' in data && !('prodi' in data);
  const prodi = String(data.prodi ?? data.programStudi ?? '').trim();

  if (!nim) {
    throw new Error('NIM tidak boleh kosong.');
  }

  if (!nama) {
    throw new Error('Nama tidak boleh kosong.');
  }

  if (!prodi) {
    throw new Error('Program studi tidak boleh kosong.');
  }

  const sudahTerdaftar = daftar.some((mhs) => String(mhs?.nim ?? '').trim() === nim);
  if (sudahTerdaftar) {
    throw new Error('NIM sudah terdaftar');
  }

  const mahasiswaBaru = usesProgramStudi
    ? { nim, nama, programStudi: prodi }
    : { nim, nama, prodi };

  return [...daftar, mahasiswaBaru];
}

/**
 * Menghapus data mahasiswa berdasarkan NIM tanpa memutasi array asal.
 * @param {Array<Object>} daftar
 * @param {string} nim
 * @returns {Array<Object>}
 */
function hapusMahasiswa(daftar, nim) {
  if (!Array.isArray(daftar)) {
    throw new Error('Daftar mahasiswa harus berupa array.');
  }

  const targetNim = String(nim ?? '').trim();
  return daftar.filter((mhs) => String(mhs?.nim ?? '').trim() !== targetNim);
}

if (typeof module !== 'undefined') module.exports = { tambahMahasiswa, hapusMahasiswa };
