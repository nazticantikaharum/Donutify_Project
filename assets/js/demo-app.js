/* Donutify demo adapter: HTML/CSS/JavaScript + LocalStorage (tanpa PHP/MySQL). */
(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const money=n=>'Rp '+Number(n||0).toLocaleString('id-ID');
  const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
  const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
  const productsKey='donutify-demo-products', salesKey='donutify-demo-sales';
  const imageFiles=['1ebfc9ce3f42ca980046cbcc0c773959.png','4991970682e267599b88aa6603adea39.png','94a928c0a49e5ce337e2e4aa7f32dd4a.png','a1bda3abd01c9aa5e8373e193c53cc80.png','27987595a8ea80386f6105417445ee58.png','b9f77778850ad44dd784a8ed3108e50e.png','a284eaf0748390066817ef21c66b0744.png','6e1592af4ea7841fdab97c970190ffa5.png'];
  const seed=[
    ['Donat Cokelat',8000,'Donat',24],['Donat Strawberry',9000,'Donat',18],['Donat Tiramisu',10000,'Donat',15],['Donat Matcha',10000,'Donat',12],
    ['Donat Keju',9000,'Donat',20],['Donat Oreo',10000,'Donat',16],['Cookies Cokelat',12000,'Cookies',14],['Cookies Red Velvet',13000,'Cookies',10]
  ].map((x,i)=>({id:String(i+1),nama:x[0],harga:x[1],kategori:x[2],stok:x[3],gambar:imageFiles[i],aktif:true}));
  if(!localStorage.getItem(productsKey)) write(productsKey,seed);
  if(!localStorage.getItem(salesKey)) write(salesKey,[]);

  // Demo login accounts; intentionally local-only for competition demonstration.
  const loginForm=$('.login-form');
  if(loginForm){
    loginForm.addEventListener('submit',e=>{
      e.preventDefault(); const u=$('#username')?.value.trim().toLowerCase(); const pw=$('#password')?.value;
      const users=[{u:'admin',p:'admin123',name:'Admin Donutify',role:'admin'},{u:'kasir',p:'kasir123',name:'Kasir Donutify',role:'kasir'}];
      const user=users.find(x=>x.u===u&&x.p===pw);
      let msg=$('.login-error'); if(!user){if(!msg){msg=document.createElement('div');msg.className='login-error';loginForm.prepend(msg)}msg.textContent='Username atau password salah. Gunakan akun demo yang tersedia.';return}
      write('donutify-session',user); location.href=user.role==='admin'?'admin/dashboard.html':'kasir/dashboard.html';
    });
    const note=document.createElement('p');note.className='demo-credentials';note.style.cssText='margin-top:14px;font-size:12px;color:#8a6878;line-height:1.7';note.innerHTML='<b>Akun demonstrasi</b><br>Admin: admin / admin123<br>Kasir: kasir / kasir123';loginForm.after(note);
  }

  // Render product catalog in cashier POS using local JSON data.
  const grid=$('#daftarProduk');
  if(grid){
    const products=read(productsKey,seed).filter(p=>p.aktif);
    const categories=['Semua',...new Set(products.map(p=>p.kategori))];
    const filter=$('.pos-filter'); if(filter) filter.innerHTML=categories.map((c,i)=>`<button type="button" class="filter-btn ${i===0?'active':''}" data-filter="${c==='Semua'?'semua':c}">${c}</button>`).join('');
    const search=$('#cariProduk'); let active='semua';
    function render(){const q=(search?.value||'').toLowerCase();const list=products.filter(p=>(active==='semua'||p.kategori===active)&&p.nama.toLowerCase().includes(q));grid.innerHTML=list.map(p=>`<div class="pos-product-card" data-id="${p.id}" data-nama="${p.nama}" data-harga="${p.harga}" data-stok="${p.stok}" data-gambar="${p.gambar}" data-kategori="${p.kategori}"><div class="pos-product-image"><img src="../assets/images/produk/${p.gambar}" alt="${p.nama}" onerror="this.style.display='none'"><span style="display:none">🍩</span></div><div class="pos-product-info"><small>${p.kategori}</small><h4 class="pos-product-name" title="${p.nama}">${p.nama}</h4><strong>${money(p.harga)}</strong><p class="pos-product-stock">Stok: ${p.stok}</p><button type="button" class="btn-add-cart" onclick="tambahKeranjang(this)" ${p.stok<1?'disabled':''}>+ Tambah</button></div></div>`).join('');const empty=$('#produkKosong');if(empty)empty.hidden=list.length>0;}
    filter?.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;active=b.dataset.filter;filter.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render()});search?.addEventListener('input',render);render();
  }

  // Complete transaction locally instead of submitting to the former PHP endpoint.
  window.simpanDemoTransaksi=function(){
    const items=window.keranjang?Object.values(window.keranjang):[]; if(!items.length){alert('Keranjang masih kosong.');return}
    const method=$('#metodePembayaran')?.value||'tunai'; const total=items.reduce((a,x)=>a+x.harga*x.jumlah,0);const paid=Number($('#uangBayarForm')?.value||total);
    if(method==='tunai'&&paid<total){alert('Uang pembayaran masih kurang.');return}
    const sales=read(salesKey,[]);const invoice='DNF-'+Date.now().toString().slice(-8);const session=read('donutify-session',{name:'Kasir Demo',role:'kasir'});
    const sale={invoice,date:new Date().toLocaleString('id-ID'),cashier:session.name,method,total,paid,change:Math.max(0,paid-total),items:items.map(x=>({...x}))};sales.unshift(sale);write(salesKey,sales);
    const stock=read(productsKey,seed);items.forEach(it=>{const p=stock.find(x=>x.id===it.id);if(p)p.stok=Math.max(0,p.stok-it.jumlah)});write(productsKey,stock);
    const overlay=$('#successOverlay');if(overlay){overlay.style.display='flex';overlay.classList.add('show');const rows=overlay.querySelectorAll('.success-detail-row strong');if(rows.length>=5){rows[0].textContent=invoice;rows[1].textContent=sale.date;rows[2].textContent=sale.cashier;rows[3].textContent=method.toUpperCase();rows[4].textContent=money(total)}const msg=$('.success-message',overlay);if(msg)msg.innerHTML='Transaksi <strong>'+invoice+'</strong><br>berhasil disimpan di browser.';}
    const receipt=$('#receiptOverlay');if(receipt){const target=$('.history-receipt-box',receipt);if(target){const detail=document.createElement('div');detail.style.cssText='padding:12px 0;font-size:13px';detail.innerHTML=`<p>No. Invoice: ${invoice}</p><p>Tanggal: ${sale.date}</p><p>Kasir: ${sale.cashier}</p><p>Metode: ${method.toUpperCase()}</p>${items.map(x=>`<p>${x.nama} x ${x.jumlah} — ${money(x.harga*x.jumlah)}</p>`).join('')}<hr><b>Total: ${money(total)}</b><p>Bayar: ${money(paid)} | Kembali: ${money(sale.change)}</p>`;target.appendChild(detail)}}
    Object.keys(window.keranjang).forEach(k=>delete window.keranjang[k]);if(typeof window.tampilkanKeranjang==='function')window.tampilkanKeranjang();if(typeof window.renderUangCepat==='function')window.renderUangCepat();
  };
  // Populate basic user labels and ensure a fresh visit never shows an old success dialog.
  const session=read('donutify-session',null);if(session){document.querySelectorAll('.profile-info strong').forEach(x=>x.textContent=session.name);document.querySelectorAll('.profile-info small').forEach(x=>x.textContent=session.role==='admin'?'Administrator':'Kasir')}
  const success=$('#successOverlay');if(success){success.style.display='none';success.classList.remove('show')}
  // Theme persistence shared by all pages.
  if(localStorage.getItem('donutify-theme')==='dark')document.body.classList.add('dark-mode');
})();
