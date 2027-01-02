function ambilCart(){
  try{
    const c=JSON.parse(localStorage.getItem('aerthorn_cart')||'[]');
    return Array.isArray(c)?c.filter(i=>i&&i.nama).map(i=>({...i,qty:+i.qty||1,harga:+i.harga||0,ukuran:i.ukuran||'-'})):[];
  }catch(e){return [];}
}
let cart=ambilCart();

function simpanCart(){
  localStorage.setItem('aerthorn_cart',JSON.stringify(cart));
  updateBag();
}

function updateBag(){
  cart=ambilCart();
  const total=cart.reduce((sum,item)=>sum+(+item.qty||1),0);
  document.querySelectorAll('#cart-count,.cart-badge').forEach(e=>{
    e.innerText=total;
    if(e.classList.contains('cart-badge'))e.style.display=total>0?'flex':'none';
  });
}

function pilihUkuran(btn){
  const grup=btn.parentElement.querySelectorAll('.size-btn');
  grup.forEach(b=>b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addToBag(btn,nama,harga){
  let ukuran='-',img='';
  if(btn){
    const kartu=btn.closest('.product-card');
    if(kartu){
      const tombolUkuran=kartu.querySelectorAll('.size-btn');
      if(tombolUkuran.length>0){
        const dipilih=kartu.querySelector('.size-btn.selected');
        if(!dipilih){alert('Pilih ukuran dulu untuk '+nama);return;}
        ukuran=dipilih.innerText.trim();
      }
      const gambar=kartu.querySelector('img');
      if(gambar)img=gambar.getAttribute('src')||'';
      if(!harga){
        const el=kartu.querySelector('.price');
        if(el)harga=parseInt(el.innerText.replace(/[^0-9]/g,''))||0;
      }
    }
  }
  cart=ambilCart();
  if(typeof ambilProduk==='function'){
    const prod=ambilProduk().find(p=>p.nama===nama);
    if(prod){
      if(!harga)harga=prod.harga;
      if(!img)img=prod.gambar||'';
      const limited=(typeof PRODUK_LIMITED!=='undefined')&&PRODUK_LIMITED.includes(prod.slug);
      if(limited&&(typeof DROP_TUTUP!=='undefined')&&new Date(DROP_TUTUP)<=new Date()){
        alert('LIMITED DROP CLOSED');return;
      }
      const batas=limited?((typeof KUOTA_PO!=='undefined')?KUOTA_PO:100):((prod.stokUkuran||{})[ukuran]||0);
      const sudah=cart.filter(i=>i.nama===nama&&(limited||i.ukuran===ukuran)).reduce((s,i)=>s+(+i.qty||1),0);
      if(sudah>=batas){alert((limited?'Kuota PO tinggal ':'Stok tinggal ')+batas);return;}
    }
  }
  const ada=cart.find(item=>item.nama===nama&&item.ukuran===ukuran);
  if(ada){ada.qty=(+ada.qty||1)+1;}
  else{cart.push({nama:nama,ukuran:ukuran,harga:+harga||0,qty:1,img:img});}
  simpanCart();
  alert(nama+(ukuran!=='-'?' ukuran '+ukuran:'')+' masuk BAG!');
}

document.addEventListener('DOMContentLoaded',updateBag);

function toggleSearch(){
  const b=document.getElementById('searchBar');
  if(!b)return;
  b.style.display=b.style.display==='block'?'none':'block';
  if(b.style.display==='block'){
    const inp=document.getElementById('searchInput');
    if(inp)inp.focus();
  }
}
function doSearch(){
  const inp=document.getElementById('searchInput');
  const q=inp?inp.value.trim():'';
  if(q)location.href='shop.html?q='+encodeURIComponent(q);
}
