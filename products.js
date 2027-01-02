const DROP_TUTUP='2026-01-07T23:59:59+07:00';
const KUOTA_PO=100;
const PRODUK_LIMITED=['men','women'];
const PRODUK_AWAL=[
 {id:'p1',slug:'men',nama:'ANTLER SHELL MEN',koleksi:'MEN COLLECTION',harga:1199000,stokUkuran:{S:2,M:3,L:3,XL:1,XXL:1},gambar:'jaket-pria.jpeg',deskripsi:'Shell jacket tahan angin dan hujan untuk pendakian.'},
 {id:'p2',slug:'women',nama:'ANTLER SHELL WOMEN',koleksi:'WOMEN COLLECTION',harga:1199000,stokUkuran:{S:2,M:3,L:3,XL:1,XXL:1},gambar:'jaket-wanita.jpeg',deskripsi:'Shell jacket ringan dengan potongan khusus perempuan.'},
 {id:'p3',slug:'pants',nama:'AERTHORN PANTS',koleksi:'ESSENTIAL COLLECTION',harga:499000,stokUkuran:{S:2,M:3,L:3,XL:1,XXL:1},gambar:'celana.jpeg',deskripsi:'Celana outdoor ringan, bebas bergerak di segala medan.'}
];
function ambilProduk(){
 const data=localStorage.getItem('aerthorn_products');
 if(!data)return PRODUK_AWAL.map(p=>({...p,stokUkuran:{...p.stokUkuran}}));
 return JSON.parse(data).map(p=>{
  const bawaan=PRODUK_AWAL.find(x=>x.id===p.id)||{};
  const su=p.stokUkuran||bawaan.stokUkuran||{};
  return {...bawaan,...p,stokUkuran:su};
 });
}
function simpanProduk(daftar){
 const lama=ambilProduk();
 localStorage.setItem('aerthorn_products',JSON.stringify(daftar));
 if(typeof PW==='undefined'||!PW)return;
 const kirim=(fn,body)=>fetch('https://pdcyudpmlzbfujslonxs.supabase.co/rest/v1/rpc/'+fn,{
  method:'POST',
  headers:{'apikey':'sb_publishable_eCaJxdgrFfyDmWZUhlm-Pg_mSOH6rqb','Authorization':'Bearer sb_publishable_eCaJxdgrFfyDmWZUhlm-Pg_mSOH6rqb','Content-Type':'application/json'},
  body:JSON.stringify(body)
 });
 daftar.forEach(p=>kirim('admin_simpan_produk',{p_password:PW,p_produk:p}));
 lama.filter(o=>!daftar.find(p=>p.id===o.id))
     .forEach(o=>kirim('admin_hapus_produk',{p_password:PW,p_id:o.id}));
}
function formatRupiah(angka){
 return 'Rp '+Number(angka).toLocaleString('id-ID');
}
(function(){
 fetch('https://pdcyudpmlzbfujslonxs.supabase.co/rest/v1/rpc/ambil_produk',{
  method:'POST',
  headers:{'apikey':'sb_publishable_eCaJxdgrFfyDmWZUhlm-Pg_mSOH6rqb','Authorization':'Bearer sb_publishable_eCaJxdgrFfyDmWZUhlm-Pg_mSOH6rqb','Content-Type':'application/json'},
  body:'{}'
 }).then(r=>r.json()).then(data=>{
  if(!Array.isArray(data)||!data.length)return;
  const lama=localStorage.getItem('aerthorn_products');
  const baru=JSON.stringify(data);
  if(lama!==baru){
   localStorage.setItem('aerthorn_products',baru);
   if(!sessionStorage.getItem('produk_dimuat')){
    sessionStorage.setItem('produk_dimuat','1');
    location.reload();
   }
  }
 }).catch(()=>{});
})();
