const STORAGE_KEY = 'siakad_mahasiswa';

function ambilDaftarMahasiswa() {
  try {
    const tersimpan = localStorage.getItem(STORAGE_KEY);
    if (!tersimpan) {
      return [];
    }
    const parsed = JSON.parse(tersimpan);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function tampilkanPesan(elemen, teks, tipe) {
  if (!elemen) return;
  elemen.textContent = teks;
  elemen.className = `message message--${tipe}`;
  elemen.hidden = false;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-mahasiswa');
  const inputNim = document.getElementById('nim');
  const inputNama = document.getElementById('nama');
  const inputProdi = document.getElementById('prodi');
  const elemenPesan = document.getElementById('pesan');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const daftarSaatIni = ambilDaftarMahasiswa();
    const dataBaru = {
      nim: inputNim.value,
      nama: inputNama.value,
      prodi: inputProdi.value,
    };

    try {
      const daftarBaru = tambahMahasiswa(daftarSaatIni, dataBaru);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarBaru));
      form.reset();
      inputNim.focus();
      tampilkanPesan(elemenPesan, 'Data mahasiswa berhasil disimpan.', 'success');
    } catch (error) {
      tampilkanPesan(elemenPesan, error.message, 'error');
    }
  });
});
