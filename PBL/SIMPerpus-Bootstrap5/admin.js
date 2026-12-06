// Data Dummy Awal
let books = [
  { id: 1, judul: "Clean Code", penulis: "Robert C. Martin", kategori: "Teknologi", stok: 5 },
  { id: 2, judul: "Algoritma & Pemrograman C", penulis: "Rinaldi Munir", kategori: "Teknologi", stok: 8 },
  { id: 3, judul: "Filosofi Teras", penulis: "Henry Manampiring", kategori: "Fiksi", stok: 0 },
  { id: 4, judul: "Atomic Habits", penulis: "James Clear", kategori: "Bisnis", stok: 4 },
  { id: 5, judul: "Sejarah Dunia yang Disembunyikan", penulis: "Jonathan Black", kategori: "Sejarah", stok: 2 }
];

let members = [
  { kode: "ANG-001", nama: "Ahmad Fauzan", email: "fauzan@student.pens.ac.id", telp: "081234567890", tgl: "2026-08-12" },
  { kode: "ANG-002", nama: "Siti Nurhaliza", email: "siti.nur@student.pens.ac.id", telp: "085712345678", tgl: "2026-08-15" },
  { kode: "ANG-003", nama: "Budi Santoso", email: "budi.s@student.pens.ac.id", telp: "082198765432", tgl: "2026-09-01" },
  { kode: "ANG-004", nama: "Dewi Lestari", email: "dewi.l@student.pens.ac.id", telp: "089611223344", tgl: "2026-09-10" }
];

let loans = [
  { id: 101, anggota: "Ahmad Fauzan", buku: "Clean Code", tglPinjam: "2026-11-18", tglKembali: "2026-11-25", status: "Dipinjam" },
  { id: 102, anggota: "Siti Nurhaliza", buku: "Atomic Habits", tglPinjam: "2026-11-10", tglKembali: "2026-11-17", status: "Terlambat" },
  { id: 103, anggota: "Budi Santoso", buku: "Algoritma & Pemrograman C", tglPinjam: "2026-11-05", tglKembali: "2026-11-12", status: "Dikembalikan" },
  { id: 104, anggota: "Dewi Lestari", buku: "Filosofi Teras", tglPinjam: "2026-11-12", tglKembali: "2026-11-19", status: "Terlambat" }
];

let fines = [
  { id: 1, anggota: "Siti Nurhaliza", buku: "Atomic Habits", hariTelat: 7, lunas: false },
  { id: 2, anggota: "Dewi Lestari", buku: "Filosofi Teras", hariTelat: 5, lunas: false },
  { id: 3, anggota: "Budi Santoso", buku: "Sejarah Dunia yang Disembunyikan", hariTelat: 2, lunas: true }
];

const TARIF_DENDA = 2000;
const formatRp = (n) => "Rp " + n.toLocaleString("id-ID");

// Inisialisasi Bootstrap Modal
const modalBuku = new bootstrap.Modal(document.getElementById("modalBuku"));
const modalAnggota = new bootstrap.Modal(document.getElementById("modalAnggota"));

// Navigasi SPA & Sidebar Mobile
const sidebar = document.getElementById("sidebar");
document.getElementById("openSidebar").onclick = () => sidebar.classList.add("show");
document.getElementById("closeSidebar").onclick = () => sidebar.classList.remove("show");

document.querySelectorAll(".nav-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".page-section").forEach((s) => s.classList.add("d-none"));

    btn.classList.add("active");
    document.getElementById(`section-${btn.dataset.target}`).classList.remove("d-none");
    document.getElementById("pageTitle").textContent = btn.textContent.trim();
    sidebar.classList.remove("show");
  });
});

// Badge Status Peminjaman
const statusBadge = (s) => {
  const map = { Dikembalikan: "success", Terlambat: "danger", Dipinjam: "warning" };
  return `<span class="badge bg-${map[s]}-subtle text-${map[s]}">${s}</span>`;
};

// 1. Dashboard
function renderDashboard() {
  document.getElementById("statTotalBuku").textContent = books.reduce((a, b) => a + Number(b.stok), 0);
  document.getElementById("statTotalAnggota").textContent = members.length;
  document.getElementById("statTotalPinjam").textContent = loans.length;
  const unpaid = fines.filter((f) => !f.lunas).reduce((a, f) => a + f.hariTelat * TARIF_DENDA, 0);
  document.getElementById("statDendaUnpaid").textContent = formatRp(unpaid);

  document.getElementById("dashboardRecentTable").innerHTML = loans.map((l) => `
    <tr>
      <td class="fw-semibold">${l.anggota}</td>
      <td>${l.buku}</td>
      <td>${l.tglPinjam}</td>
      <td>${l.tglKembali}</td>
      <td>${statusBadge(l.status)}</td>
    </tr>
  `).join("");
}

// 2. Manajemen Buku
function renderBooks(q = "") {
  const list = books.filter((b) => [b.judul, b.penulis, b.kategori].some((v) => v.toLowerCase().includes(q)));
  document.getElementById("tableBukuBody").innerHTML = list.map((b) => `
    <tr>
      <td class="fw-semibold">${b.judul}</td>
      <td>${b.penulis}</td>
      <td>${b.kategori}</td>
      <td>${b.stok}</td>
      <td>${b.stok > 0 ? '<span class="badge bg-success-subtle text-success">Tersedia</span>' : '<span class="badge bg-danger-subtle text-danger">Habis</span>'}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary me-1" onclick="editBuku(${b.id})"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger" onclick="hapusBuku(${b.id})"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("searchBuku").oninput = (e) => renderBooks(e.target.value.toLowerCase());
document.getElementById("btnTambahBuku").onclick = () => {
  document.getElementById("formBuku").reset();
  document.getElementById("bukuId").value = "";
  document.getElementById("modalBukuTitle").textContent = "Tambah Buku";
  modalBuku.show();
};

window.editBuku = (id) => {
  const b = books.find((x) => x.id === id);
  document.getElementById("bukuId").value = b.id;
  document.getElementById("bukuJudul").value = b.judul;
  document.getElementById("bukuPenulis").value = b.penulis;
  document.getElementById("bukuKategori").value = b.kategori;
  document.getElementById("bukuStok").value = b.stok;
  document.getElementById("modalBukuTitle").textContent = "Edit Buku";
  modalBuku.show();
};

window.hapusBuku = (id) => {
  if (confirm("Hapus buku ini?")) { books = books.filter((b) => b.id !== id); refreshAll(); }
};

document.getElementById("formBuku").onsubmit = (e) => {
  e.preventDefault();
  const id = document.getElementById("bukuId").value;
  const data = {
    judul: document.getElementById("bukuJudul").value,
    penulis: document.getElementById("bukuPenulis").value,
    kategori: document.getElementById("bukuKategori").value,
    stok: parseInt(document.getElementById("bukuStok").value, 10)
  };
  if (id) books[books.findIndex((b) => b.id == id)] = { id: Number(id), ...data };
  else books.push({ id: Date.now(), ...data });
  modalBuku.hide();
  refreshAll();
};

// 3. Manajemen Anggota
function renderMembers(q = "") {
  const list = members.filter((m) => m.nama.toLowerCase().includes(q) || m.kode.toLowerCase().includes(q));
  document.getElementById("tableAnggotaBody").innerHTML = list.map((m, i) => `
    <tr>
      <td class="fw-semibold">${m.kode}</td>
      <td>${m.nama}</td>
      <td>${m.email}</td>
      <td>${m.telp}</td>
      <td>${m.tgl}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary me-1" onclick="editAnggota(${i})"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-sm btn-outline-danger" onclick="hapusAnggota(${i})"><i class="bi bi-trash"></i></button>
      </td>
    </tr>
  `).join("");
}

document.getElementById("searchAnggota").oninput = (e) => renderMembers(e.target.value.toLowerCase());
document.getElementById("btnTambahAnggota").onclick = () => {
  document.getElementById("formAnggota").reset();
  document.getElementById("anggotaIndex").value = "";
  document.getElementById("anggotaKode").value = `ANG-${String(members.length + 1).padStart(3, "0")}`;
  document.getElementById("anggotaTgl").value = new Date().toISOString().split("T")[0];
  document.getElementById("modalAnggotaTitle").textContent = "Tambah Anggota";
  modalAnggota.show();
};

window.editAnggota = (i) => {
  const m = members[i];
  document.getElementById("anggotaIndex").value = i;
  document.getElementById("anggotaKode").value = m.kode;
  document.getElementById("anggotaNama").value = m.nama;
  document.getElementById("anggotaEmail").value = m.email;
  document.getElementById("anggotaTelp").value = m.telp;
  document.getElementById("anggotaTgl").value = m.tgl;
  document.getElementById("modalAnggotaTitle").textContent = "Edit Anggota";
  modalAnggota.show();
};

window.hapusAnggota = (i) => {
  if (confirm("Hapus anggota ini?")) { members.splice(i, 1); refreshAll(); }
};

document.getElementById("formAnggota").onsubmit = (e) => {
  e.preventDefault();
  const idx = document.getElementById("anggotaIndex").value;
  const data = {
    kode: document.getElementById("anggotaKode").value,
    nama: document.getElementById("anggotaNama").value,
    email: document.getElementById("anggotaEmail").value,
    telp: document.getElementById("anggotaTelp").value,
    tgl: document.getElementById("anggotaTgl").value
  };
  if (idx !== "") members[Number(idx)] = data;
  else members.push(data);
  modalAnggota.hide();
  refreshAll();
};

// 4. Laporan Pinjam
function renderLaporan() {
  const q = document.getElementById("searchLaporan").value.toLowerCase();
  const tgl = document.getElementById("filterTanggalPinjam").value;
  const st = document.getElementById("filterStatusPinjam").value;
  const list = loans.filter((l) =>
    (l.anggota.toLowerCase().includes(q) || l.buku.toLowerCase().includes(q)) &&
    (!tgl || l.tglPinjam === tgl) &&
    (st === "Semua" || l.status === st)
  );
  document.getElementById("tableLaporanBody").innerHTML = list.map((l) => `
    <tr>
      <td class="fw-semibold">${l.anggota}</td>
      <td>${l.buku}</td>
      <td>${l.tglPinjam}</td>
      <td>${l.tglKembali}</td>
      <td>${statusBadge(l.status)}</td>
    </tr>
  `).join("");
}

["searchLaporan", "filterTanggalPinjam", "filterStatusPinjam"].forEach((id) => {
  document.getElementById(id).addEventListener("input", renderLaporan);
});
document.getElementById("btnResetFilter").onclick = () => {
  document.getElementById("searchLaporan").value = "";
  document.getElementById("filterTanggalPinjam").value = "";
  document.getElementById("filterStatusPinjam").value = "Semua";
  renderLaporan();
};

// 5. Manajemen Denda
function renderDenda(q = "") {
  const list = fines.filter((f) => f.anggota.toLowerCase().includes(q) || f.buku.toLowerCase().includes(q));
  document.getElementById("tableDendaBody").innerHTML = list.map((f) => `
    <tr>
      <td class="fw-semibold">${f.anggota}</td>
      <td>${f.buku}</td>
      <td>${f.hariTelat} hari</td>
      <td class="fw-semibold">${formatRp(f.hariTelat * TARIF_DENDA)}</td>
      <td>${f.lunas ? '<span class="badge bg-success-subtle text-success">Sudah Dibayar</span>' : '<span class="badge bg-danger-subtle text-danger">Belum Dibayar</span>'}</td>
      <td>${!f.lunas ? `<button class="btn btn-navy btn-sm" onclick="bayarDenda(${f.id})">Catat Pembayaran</button>` : '<span class="text-muted small">Selesai</span>'}</td>
    </tr>
  `).join("");
}

document.getElementById("searchDenda").oninput = (e) => renderDenda(e.target.value.toLowerCase());
window.bayarDenda = (id) => {
  const f = fines.find((x) => x.id === id);
  if (f && confirm(`Konfirmasi pembayaran ${formatRp(f.hariTelat * TARIF_DENDA)}?`)) { f.lunas = true; refreshAll(); }
};

function refreshAll() {
  renderDashboard(); renderBooks(); renderMembers(); renderLaporan(); renderDenda();
}
refreshAll();
