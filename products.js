const DROP_TUTUP='2026-01-07T23:59:59+07:00';
const KUOTA_PO=100;const PRODUK_LIMITED=['men','women','pants'];const PRODUK_AWAL = [
  { id: 'p1', slug: 'men', nama: ' ANTLER SHELL MEN', koleksi: 'MEN COLLECTION', harga: 1199000, stokUkuran: {S:2, M:3, L:3, XL:1, XXL:1}, gambar: 'jaket-pria.jpeg', deskripsi: 'Shell jacket tahan angin dan hujan untuk pendakian.' },
  { id: 'p2', slug: 'women', nama: 'ANTLER SHELL WOMEN', koleksi: 'WOMEN COLLECTION', harga: 1199000, stokUkuran: {S:2, M:3, L:3, XL:1, XXL:1}, gambar: 'jaket-wanita.jpeg', deskripsi: 'Shell jacket ringan dengan potongan khusus perempuan.' },
  { id: 'p3', slug: 'pants', nama: 'AERTHORN PANTS', koleksi: 'ESSENTIAL COLLECTION', harga: 499000, stokUkuran: {S:2, M:3, L:3, XL:1, XXL:1}, gambar: 'celana.jpeg', deskripsi: 'Celana outdoor ringan, bebas bergerak di segala medan.' }
];

function ambilProduk() {
  const data = localStorage.getItem('aerthorn_products');
  if (!data) {
    localStorage.setItem('aerthorn_products', JSON.stringify(PRODUK_AWAL));
    return PRODUK_AWAL.map(p => ({...p, po:PRODUK_LIMITED.includes(p.slug),stok:PRODUK_LIMITED.includes(p.slug)?KUOTA_PO:p.stokUkuran.S + p.stokUkuran.M + p.stokUkuran.L + p.stokUkuran.XL + p.stokUkuran.XXL}));  }
   return JSON.parse(data).map(p => {
    const bawaan = PRODUK_AWAL.find(x => x.id === p.id) || {};
    const su = p.stokUkuran || bawaan.stokUkuran || {S:0, M:0, L:0, XL:0, XXL:0};
    return { ...bawaan, ...p, stokUkuran: su, po:PRODUK_LIMITED.includes(p.slug||bawaan.slug),stok:PRODUK_LIMITED.includes(p.slug||bawaan.slug)?KUOTA_PO:su.S + su.M + su.L + su.XL + (su.XXL || 0), slug: p.slug || bawaan.slug || p.id, deskripsi: p.deskripsi || bawaan.deskripsi || '' };
  });
}

function simpanProduk(daftar) {
  localStorage.setItem('aerthorn_products', JSON.stringify(daftar));
}

function formatRupiah(angka) {
  return 'Rp ' + Number(angka).toLocaleString('id-ID');
}
