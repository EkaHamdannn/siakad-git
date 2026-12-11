const BOBOT_NILAI = {
  A: 4,
  B: 3,
  C: 2,
  D: 1,
  E: 0,
};

/**
 * Menambahkan data nilai mata kuliah ke daftar tanpa memutasi array asal.
 * @param {Array<Object>} daftarNilai
 * @param {{ nim?: string, mataKuliah?: string, sks?: number|string, nilaiHuruf?: string }} data
 * @returns {Array<Object>}
 */
function tambahNilai(daftarNilai, data) {
  if (!Array.isArray(daftarNilai)) {
    throw new Error('Daftar nilai harus berupa array.');
  }

  if (!data || typeof data !== 'object') {
    throw new Error('Data nilai tidak valid.');
  }

  const nim = String(data.nim ?? '').trim();
  const mataKuliah = String(data.mataKuliah ?? '').trim();
  const sks = Number(data.sks);
  const nilaiHuruf = String(data.nilaiHuruf ?? '').trim().toUpperCase();

  if (!nim) {
    throw new Error('Mahasiswa harus dipilih.');
  }

  if (!mataKuliah) {
    throw new Error('Mata kuliah tidak boleh kosong.');
  }

  if (!Number.isFinite(sks) || !Number.isInteger(sks) || sks <= 0) {
    throw new Error('SKS harus berupa bilangan bulat positif.');
  }

  if (!Object.prototype.hasOwnProperty.call(BOBOT_NILAI, nilaiHuruf)) {
    throw new Error('Nilai huruf harus berupa A, B, C, D, atau E.');
  }

  const entriBaru = {
    nim,
    mataKuliah,
    sks,
    nilaiHuruf,
  };

  return [...daftarNilai, entriBaru];
}

/**
 * Menghitung IPK mahasiswa berdasarkan NIM dengan pembulatan 2 desimal.
 * Mengembalikan 0 jika mahasiswa belum memiliki nilai.
 * @param {Array<Object>} daftarNilai
 * @param {string} nim
 * @returns {number}
 */
function hitungIpk(daftarNilai, nim) {
  if (!Array.isArray(daftarNilai)) {
    throw new Error('Daftar nilai harus berupa array.');
  }

  const targetNim = String(nim ?? '').trim();
  if (!targetNim) {
    return 0;
  }

  let totalSks = 0;
  let totalBobot = 0;

  for (const item of daftarNilai) {
    if (String(item?.nim ?? '').trim() !== targetNim) {
      continue;
    }

    const sks = Number(item?.sks);
    const huruf = String(item?.nilaiHuruf ?? '').trim().toUpperCase();
    const bobot = BOBOT_NILAI[huruf];

    if (!Number.isFinite(sks) || sks <= 0 || bobot === undefined) {
      continue;
    }

    totalSks += sks;
    totalBobot += sks * bobot;
  }

  if (totalSks === 0) {
    return 0;
  }

  return Math.round((totalBobot / totalSks + Number.EPSILON) * 100) / 100;
}

if (typeof module !== 'undefined') module.exports = { BOBOT_NILAI, tambahNilai, hitungIpk };
