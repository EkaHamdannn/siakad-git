const DAFTAR_MATA_KULIAH = [
  { kode: 'IF101', nama: 'Algoritma & Pemrograman', sks: 4 },
  { kode: 'IF102', nama: 'Struktur Data', sks: 4 },
  { kode: 'IF103', nama: 'Basis Data', sks: 3 },
  { kode: 'IF104', nama: 'Pemrograman Web', sks: 3 },
  { kode: 'IF105', nama: 'Jaringan Komputer', sks: 3 },
  { kode: 'IF106', nama: 'Rekayasa Perangkat Lunak', sks: 3 },
  { kode: 'IF107', nama: 'Sistem Operasi', sks: 3 },
  { kode: 'IF108', nama: 'Kecerdasan Buatan', sks: 3 },
];

const BATAS_MAKSIMAL_SKS = 24;

/**
 * Menghitung total SKS yang diambil oleh mahasiswa berdasarkan NIM.
 * @param {Array<Object>} daftarKrs
 * @param {string} nim
 * @returns {number}
 */
function hitungTotalSks(daftarKrs, nim) {
  if (!Array.isArray(daftarKrs)) {
    throw new Error('Daftar KRS harus berupa array.');
  }

  const targetNim = String(nim ?? '').trim();
  if (!targetNim) {
    return 0;
  }

  return daftarKrs.reduce((total, item) => {
    if (String(item?.nim ?? '').trim() !== targetNim) {
      return total;
    }

    if (typeof item?.sks === 'number' && !Number.isNaN(item.sks)) {
      return total + item.sks;
    }

    const kode = String(item?.kodeMk ?? item?.kode ?? '').trim();
    const mk = DAFTAR_MATA_KULIAH.find((m) => m.kode === kode);
    return total + (mk ? mk.sks : 0);
  }, 0);
}

/**
 * Menambahkan mata kuliah ke daftar KRS tanpa memutasi array asal.
 * Menolak mata kuliah duplikat untuk NIM yang sama atau jika total SKS > 24.
 * @param {Array<Object>} daftarKrs
 * @param {string} nim
 * @param {string} kodeMk
 * @returns {Array<Object>}
 */
function tambahKrs(daftarKrs, nim, kodeMk) {
  if (!Array.isArray(daftarKrs)) {
    throw new Error('Daftar KRS harus berupa array.');
  }

  const nimBersih = String(nim ?? '').trim();
  const kodeBersih = String(kodeMk ?? '').trim();

  if (!nimBersih) {
    throw new Error('Mahasiswa harus dipilih.');
  }

  if (!kodeBersih) {
    throw new Error('Mata kuliah harus dipilih.');
  }

  const mataKuliah = DAFTAR_MATA_KULIAH.find((mk) => mk.kode === kodeBersih);
  if (!mataKuliah) {
    throw new Error('Mata kuliah tidak ditemukan.');
  }

  const sudahDiambil = daftarKrs.some(
    (item) =>
      String(item?.nim ?? '').trim() === nimBersih &&
      String(item?.kodeMk ?? item?.kode ?? '').trim() === kodeBersih
  );

  if (sudahDiambil) {
    throw new Error(`Mata kuliah ${mataKuliah.nama} sudah diambil oleh NIM ${nimBersih}.`);
  }

  const totalSaatIni = hitungTotalSks(daftarKrs, nimBersih);
  if (totalSaatIni + mataKuliah.sks > BATAS_MAKSIMAL_SKS) {
    throw new Error(
      `Total SKS melebihi batas maksimal ${BATAS_MAKSIMAL_SKS} SKS (saat ini ${totalSaatIni} SKS).`
    );
  }

  const entriBaru = {
    nim: nimBersih,
    kodeMk: mataKuliah.kode,
    namaMk: mataKuliah.nama,
    sks: mataKuliah.sks,
  };

  return [...daftarKrs, entriBaru];
}

if (typeof module !== 'undefined') module.exports = { DAFTAR_MATA_KULIAH, tambahKrs, hitungTotalSks };
