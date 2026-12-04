// IDENTITAS PERUSAHAAN — daftar logo yang dikelola owner.
//
// Cara mengelola (tanpa mengubah layout):
//  - Menambah logo   : tambahkan objek baru di `logos` dan letakkan file-nya di assets/img/.
//  - Mengganti logo  : ubah nilai `file` (dan `width`/`height` sesuai ukuran file baru).
//  - Menghapus logo  : hapus objeknya dari `logos`, atau set `visible: false` untuk menyembunyikan sementara.
//  - Mengubah urutan : ubah `order` (angka lebih kecil tampil lebih dulu).
//  - Mengubah nama   : ubah `name` (dipakai sebagai teks alternatif gambar).
//  - Menyeimbangkan  : `scale` memperbesar/memperkecil satu logo secara visual (1 = ukuran standar).
//
// Untuk WordPress nanti: array `logos` dapat dipetakan ke repeater (mis. ACF) atau opsi tema
// tanpa mengubah markup. Proyek statis ini tidak memakai backend atau database.

export const IDENTITY = {
  title: { id: 'Identitas Perusahaan', en: 'Company Identity' },
  subtitle: { id: 'Logo PT Karya Sukses Polikemasindo', en: 'Logo of PT Karya Sukses Polikemasindo' },
  logos: [
    {
      key: 'tenis-meja',
      file: 'logo-tenis-meja-ksp.png',
      width: 1349,
      height: 1166,
      order: 1,
      visible: true,
      scale: 1,
      name: { id: 'Kantong Plastik Cap Tenis Meja', en: 'Kantong Plastik Cap Tenis Meja' },
    },
    {
      key: 'ksp',
      file: 'logo-ksp-footer.png',
      width: 500,
      height: 500,
      order: 2,
      visible: true,
      scale: 1.12,
      name: { id: 'PT Karya Sukses Polikemasindo', en: 'PT Karya Sukses Polikemasindo' },
    },
  ],
};
