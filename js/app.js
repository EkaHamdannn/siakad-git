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

function escapeHtml(teks) {
  return String(teks ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function tampilkanPesan(elemen, teks, tipe) {
  if (!elemen) return;
  elemen.textContent = teks;
  elemen.className = `message message--${tipe}`;
  elemen.hidden = false;
}

function renderTabelMahasiswa(tbody, elemenJumlah) {
  if (!tbody) return;
  const daftar = ambilDaftarMahasiswa();

  if (elemenJumlah) {
    elemenJumlah.textContent = `${daftar.length} data`;
  }

  if (daftar.length === 0) {
    tbody.innerHTML = '<tr class="empty-row"><td colspan="7">Belum ada data mahasiswa.</td></tr>';
    return;
  }

  tbody.innerHTML = daftar
    .map(
      (mhs, index) => `<tr><td>${index + 1}</td><td>${escapeHtml(mhs.nim)}</td><td>${escapeHtml(mhs.nama)}</td><td>${escapeHtml(mhs.prodi ?? mhs.programStudi ?? '')}</td><td>${typeof hitungTotalSks === 'function' ? hitungTotalSks(JSON.parse(localStorage.getItem('siakad_krs') || '[]'), mhs.nim) : 0}</td><td>${typeof hitungIpk === 'function' ? hitungIpk(JSON.parse(localStorage.getItem('siakad_nilai') || '[]'), mhs.nim).toFixed(2) : '0.00'}</td><td><button type="button" class="btn-hapus" data-nim="${escapeHtml(mhs.nim)}">Hapus</button></td></tr>`
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form-mahasiswa');
  const inputNim = document.getElementById('nim');
  const inputNama = document.getElementById('nama');
  const inputProdi = document.getElementById('prodi');
  const elemenPesan = document.getElementById('pesan');
  const tbodyMahasiswa = document.getElementById('tabel-mahasiswa');
  const elemenJumlah = document.getElementById('jumlah-mahasiswa');

  renderTabelMahasiswa(tbodyMahasiswa, elemenJumlah);

  if (tbodyMahasiswa) {
    tbodyMahasiswa.addEventListener('click', (event) => {
      const tombolHapus = event.target.closest('.btn-hapus');
      if (!tombolHapus) return;

      const nim = tombolHapus.dataset.nim;
      if (!window.confirm(`Apakah Anda yakin ingin menghapus mahasiswa dengan NIM ${nim}?`)) {
        return;
      }

      try {
        const daftarSaatIni = ambilDaftarMahasiswa();
        const daftarBaru = hapusMahasiswa(daftarSaatIni, nim);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(daftarBaru));
        renderTabelMahasiswa(tbodyMahasiswa, elemenJumlah);
        tampilkanPesan(elemenPesan, 'Data mahasiswa berhasil dihapus.', 'success');
      } catch (error) {
        tampilkanPesan(elemenPesan, error.message, 'error');
      }
    });
  }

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
      renderTabelMahasiswa(tbodyMahasiswa, elemenJumlah);
      tampilkanPesan(elemenPesan, 'Data mahasiswa berhasil disimpan.', 'success');
    } catch (error) {
      tampilkanPesan(elemenPesan, error.message, 'error');
    }
  });
});
