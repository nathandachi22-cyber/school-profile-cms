# RuangSekolah Content Studio

CMS sederhana untuk mengelola informasi website sekolah. Antarmuka berbahasa Indonesia dan dapat dijalankan tanpa backend.

## Fitur

- Dashboard ringkasan dengan tanggal aktual, jumlah berita, agenda, dan media.
- Editor identitas, kontak, tentang sekolah, visi, dan misi.
- Kata sambutan kepala sekolah, profil kepala sekolah, serta direktori guru yang dapat ditambah dan dihapus.
- Berita dan artikel dengan kategori serta status draf/terbit.
- Agenda sekolah dengan tanggal, lokasi, dan deskripsi kegiatan.
- Pengelolaan informasi PPDB dengan pratinjau pengumuman.
- Formulir pendaftaran calon siswa, daftar pendaftar, pencarian, dan status seleksi.
- Pengaturan identitas, kontak, dan status website.
- Pustaka media berisi tiga foto demo lokal, filter foto/dokumen, rekomendasi koleksi, unggah, dan hapus file.
- Panduan empat tahap pendaftaran PPDB dan pratinjau status website.
- Data menu disimpan pada `localStorage` browser.
- Tata letak responsif untuk desktop dan ponsel.
- Layar masuk pratinjau untuk alur demo lokal.

## Menjalankan

Pastikan Node.js 14 atau lebih baru dan npm tersedia. Dari folder proyek, jalankan:

```sh
npm install
npm run dev
```

Buka alamat yang dicetak Vite, biasanya `http://localhost:3000`. Konfigurasi Run/Debug VS Code juga mengarah ke port tersebut.

Untuk membuat build produksi dan melihat hasil build:

```sh
npm run build
npm run serve
```

## Catatan

Ini adalah prototipe sisi-klien. Form masuk tidak melakukan autentikasi sungguhan dan semua data, termasuk data pendaftar PPDB, tersimpan hanya di `localStorage` browser/perangkat yang sedang digunakan. Data tidak dikirim ke server dan tidak tersinkron ke perangkat lain; gunakan hanya data uji sampai backend dengan kontrol akses dan perlindungan data tersedia. Hapus data situs dari pengaturan browser untuk mengosongkan data demo. Belum ada API atau unggah server.