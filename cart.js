let cart = JSON.parse(localStorage.getItem('aerthorn_cart') || '[]');

function simpanCart(){
  localStorage.setItem('aerthorn_cart', JSON.stringify(cart));
  updateBag();
}

function updateBag(){
  cart = JSON.parse(localStorage.getItem('aerthorn_cart') || '[]');
  let total = cart.reduce((sum, item) => sum + item.qty, 0);
document.querySelectorAll('#cart-count').forEach(e=>{e.innerText=total;if(e.classList.contains('cart-badge'))e.style.display=total>0?'flex':'none';});}
function pilihUkuran(btn){
  let grup = btn.parentElement.querySelectorAll('.size-btn');
  grup.forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToBag(btn, nama, harga){
  let ukuran = '-';
  if(btn){
    let kartu = btn.closest('.product-card');
    if(kartu){
      let tombolUkuran = kartu.querySelectorAll('.size-btn');
      if(tombolUkuran.length > 0){
        let dipilih = kartu.querySelector('.size-btn.selected');
        if(!dipilih){ alert('Pilih ukuran dulu untuk ' + nama); return; }
        ukuran = dipilih.innerText;
      }
      if(!harga){
        let teksHarga = kartu.querySelector('.price').innerText;
        harga = parseInt(teksHarga.replace(/[^0-9]/g, ''));
      }
    }
  }
  let ada = cart.find(item => item.nama === nama && item.ukuran === ukuran);
  if(ada){ ada.qty++; }
  else { cart.push({ nama: nama, ukuran: ukuran, harga: harga, qty: 1 }); }
  simpanCart();
  alert(nama + (ukuran !== '-' ? ' ukuran ' + ukuran : '') + ' masuk BAG!');
}

document.addEventListener('DOMContentLoaded', updateBag);
function toggleSearch(){let b=document.getElementById('searchBar');b.style.display=b.style.display=='none'?'block':'none';if(b.style.display=='block')document.getElementById('searchInput').focus();}
function doSearch(){let q=document.getElementById('searchInput').value.trim();if(q)location.href='shop.html?q='+encodeURIComponent(q);}
function toggleLang(){var b=document.getElementById('langBtn');var toID=b.textContent.trim()=='EN';b.textContent=toID?'ID':'EN';var p=[['HOME','BERANDA'],['SHOP NOW','BELANJA SEKARANG'],['SHOP','BELANJA'],['ABOUT','TENTANG'],['EXCLUSIVE RELEASE','RILIS EKSKLUSIF'],['LIMITED EDITION','EDISI TERBATAS'],['LIMITED','TERBATAS'],['Only 100 pieces produced.','Hanya 100 pcs diproduksi.'],['Every piece carries its own unique identity.','Setiap pcs punya identitas uniknya sendiri.'],['Own a piece of the AERTHORN legacy.','Miliki bagian dari warisan AERTHORN.'],['DISCOVER THE COLLECTION','LIHAT KOLEKSINYA'],['NEW ARRIVALS','PRODUK BARU'],['BEST SELLERS','TERLARIS'],['Search products...','Cari produk...'],['ADD TO BAG','MASUKKAN KE TAS']];document.querySelectorAll('body *').forEach(function(e){e.childNodes.forEach(function(n){if(n.nodeType==3)p.forEach(function(x){n.textContent=n.textContent.split(toID?x[0]:x[1]).join(toID?x[1]:x[0]);});});if(e.placeholder)p.forEach(function(x){e.placeholder=e.placeholder.split(toID?x[0]:x[1]).join(toID?x[1]:x[0]);});});localStorage.setItem('lang',toID?'ID':'EN');}
