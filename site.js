(function(){
  var $=function(id){return document.getElementById(id)};
  var IK={
    absen:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    jadwal:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    gaji:'<rect x="3" y="6" width="18" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 9.5v5M17.5 9.5v5"/>',
    rekrut:'<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.900 1.900 6.500 5.500M18 6v6M15 9h6"/>',
    info:'<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.5"/><path d="M8 17c.7-1.8 2.200-2.700 4-2.700s3.300.900 4 2.700"/>',
    umum:'<path d="M4 10v4h3l6 4V6l-6 4H4ZM16.5 9.5a3.500 3.500 0 0 1 0 5M19 7a7 7 0 0 1 0 10"/>',
    sanksi:'<path d="M12 3.5l8.5 15h-17l8.500-15Z"/><path d="M12 10v4M12 16.800v.2"/>',
    klien:'<path d="M3.5 20V9l6-4v15M9.5 20V11l11-3v12M3 20h18"/>',
    tugas:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.5l2.8 2.8L16 9.800"/>',
    rekap:'<path d="M4 20V4M4 20h16M8.5 16v-4M13 16V8M17.5 16v-6"/>'
  };
  IK.uang='<path d="M4 7.5h14.5A1.5 1.5 0 0 1 20 9v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 18V7.500Zm0 0L15.500 4v3.500"/><circle cx="16" cy="13.500" r="1.200"/>';
  IK.stok='<path d="M4 8l8-4 8 4v8.500l-8 4-8-4V8Z"/><path d="M4 8l8 4 8-4M12 12v8.500"/>';
  IK.nilai='<path d="M6 3.5h9l3.5 3.5v13.5H6Z"/><path d="M9 12h6M9 16h6M9 8h3"/>';
  IK.ortu='<circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.3"/><path d="M3 20c.5-3.4 2.9-5.2 6-5.2s5.5 1.8 6 5.2M15.5 15.2c2.6-.3 4.8 1.2 5.5 4.3"/>';
  IK.mutu='<circle cx="12" cy="9.5" r="5.5"/><path d="M8.5 14l-1.5 6.5 5-2.5 5 2.5-1.5-6.5"/>';
  IK.spp=IK.gaji; IK.terima=IK.rekrut; IK.pegawai=IK.info; IK.yayasan=IK.klien;
  function ikon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IK[k]+'</svg>'}
  var CEK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var WA='6287887177885';
  var DATA={
    perusahaan:{kode:'p',nama:'perusahaan',proto:'prototipe-perusahaan.html',modul:[
      ['absen','Absensi per lokasi','Foto dan lokasi, terlihat hari itu juga'],
      ['jadwal','Jadwal shift & cuti','Shift, cuti, izin sakit, koreksi absen'],
      ['gaji','Penggajian','Dari data absen yang sama, slip di HP'],
      ['rekrut','Rekrutmen','Dari permintaan sampai siap ditempatkan'],
      ['info','Info karyawan','Dokumen tiap orang dalam satu profil'],
      ['umum','Pengumuman','Tahu siapa yang sudah membaca'],
      ['sanksi','Rekap sanksi','Tercatat dari absen, masuk ke gaji'],
      ['klien','Portal klien','Klien melihat kehadiran di lokasinya']
    ]},
    umkm:{kode:'u',nama:'UMKM',proto:'prototipe-usaha-kecil.html',modul:[
      ['absen','Absen karyawan','Dari HP, dengan foto dan lokasi toko'],
      ['jadwal','Jadwal shift','Siapa jaga kapan, di cabang mana'],
      ['gaji','Gaji dan slip','Dari data absen, dengan lembur dan kasbon'],
      ['tugas','Tugas harian','Daftar tugas buka dan tutup toko'],
      ['rekap','Rekap penjualan','Per cabang, diisi dari catatan kasir'],
      ['uang','Uang keluar dan setoran','Laba rugi sederhana tiap cabang'],
      ['stok','Stok dan belanja','Yang menipis jadi daftar belanja'],
      ['info','Data karyawan','Kontak dan dokumen tiap orang'],
      ['umum','Pengumuman','Sampai ke semua karyawan, tidak tenggelam di grup']
    ]},
    sekolah:{kode:'s',nama:'sekolah',proto:'prototipe-sekolah.html',modul:[
      ['absen','Presensi kelas','Per pertemuan, rekap tersusun sendiri'],
      ['nilai','Nilai dan rapor','Diisi sekali, rapor tersusun sendiri'],
      ['jadwal','Jadwal pelajaran','Jadwal, jurnal mengajar, guru pengganti'],
      ['umum','Pengumuman','Tahu siapa yang sudah membaca'],
      ['spp','Keuangan SPP','Tagihan, tunggakan, dan anggaran per unit'],
      ['terima','Penerimaan murid baru','Dari formulir sampai daftar ulang'],
      ['pegawai','Kepegawaian dan gaji','Guru dan staf di semua unit'],
      ['yayasan','Yayasan lintas unit','Semua unit terlihat dalam satu layar'],
      ['ortu','Akun murid dan orang tua','Nilai, kehadiran, tagihan, dan izin dari HP'],
      ['mutu','Mutu dan akreditasi','Bukti terkumpul dari kegiatan harian']
    ]}
  };
  function perkiraan(jenis,pilih){
    if(jenis==='umkm')return 'Untuk UMKM, semua bagian sudah termasuk. Pilihan ini memberi tahu kami mana yang paling Anda butuhkan. Harganya kami tulis di penawaran setelah ngobrol pertama.';
    var paket='Esensial';
    if(jenis==='sekolah'){
      paket='Pondasi';
      if(pilih.some(function(k){return k==='spp'||k==='terima'||k==='pegawai'||k==='yayasan'}))paket='Tumbuh';
      if(pilih.some(function(k){return k==='ortu'||k==='mutu'}))paket='Lengkap';
      return 'Rakitan ini paling dekat dengan paket <b>'+paket+'</b>. Harganya kami tulis di penawaran setelah ngobrol pertama.';
    }
    if(pilih.some(function(k){return k==='gaji'||k==='rekrut'||k==='sanksi'}))paket='Profesional';
    if(pilih.indexOf('klien')>-1)paket='Korporat';
    return 'Rakitan ini paling dekat dengan paket <b>'+paket+'</b>. Harganya kami tulis di penawaran setelah ngobrol pertama.';
  }
  function gabung(a){ if(a.length<2)return a.join(''); return a.slice(0,-1).join(', ')+' dan '+a[a.length-1]; }

  /* ---------- meja rakit ---------- */
  var elM=$('modul');
  if(elM){
    var jenis=DATA[document.body.getAttribute('data-jenis')]?document.body.getAttribute('data-jenis'):'perusahaan', pilih=[];
    var elK=$('kisi'),elH=$('hitung'),elR=$('ringkas'),elKirim=$('kirim'),elLihat=$('lihat'),elKira=$('kira'),elSalin=$('salin'),
        elB=$('bilah'),elBT=$('bilahTeks'),elBA=$('bilahAksi'),tJenis=[].slice.call(document.querySelectorAll('.jenis button'));
    var KOSONG='<div class="kosong">Belum ada yang dipasang.<br> Pilih bagian di daftar untuk mulai merakit.</div>';
    function cari(k){return DATA[jenis].modul.filter(function(m){return m[0]===k})[0]}
    function daftar(){
      elM.innerHTML=DATA[jenis].modul.map(function(m){
        return '<button type="button" data-k="'+m[0]+'" aria-pressed="false"><span class="ik">'+ikon(m[0])+'</span><span><b>'+m[1]+'</b><small>'+m[2]+'</small></span><span class="tk">'+CEK+'</span></button>';
      }).join('');
      tJenis.forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-jenis')===jenis?'true':'false')});
    }
    function tautan(){ return location.href.split('#')[0]+(pilih.length?'#r='+DATA[jenis].kode+':'+pilih.join(','):''); }
    function perbarui(){
      var n=pilih.length, nm=pilih.map(function(k){return cari(k)[1]});
      elH.textContent=n+' bagian terpasang';
      elLihat.href=DATA[jenis].proto;
      try{ history.replaceState(null,'',tautan()); }catch(e){}
      if(!n){
        elR.textContent='Pilih minimal satu bagian, lalu kirim rakitan Anda.';
        elKira.hidden=true; elSalin.hidden=true;
        elKirim.setAttribute('aria-disabled','true'); elKirim.setAttribute('tabindex','-1'); elKirim.removeAttribute('href');
        if(elB){ elBT.textContent='Belum ada bagian terpasang'; elBA.textContent='Rakit'; elBA.href='#rakit'; elBA.removeAttribute('target'); }
        return;
      }
      var url='https://wa.me/'+WA+'?text='+encodeURIComponent('Halo Rakit Sistem, saya mau tanya portal untuk '+DATA[jenis].nama+' dengan bagian: '+gabung(nm)+'.');
      elR.innerHTML='Portal untuk <b>'+DATA[jenis].nama+'</b> dengan <b>'+n+' bagian</b>: '+gabung(nm)+'.';
      elKira.innerHTML=perkiraan(jenis,pilih); elKira.hidden=false; elSalin.hidden=false;
      elKirim.setAttribute('aria-disabled','false'); elKirim.removeAttribute('tabindex'); elKirim.href=url;
      if(elB){ elBT.innerHTML='<b>'+n+' bagian</b> terpasang'; elBA.textContent='Kirim'; elBA.href=url; elBA.target='_blank'; elBA.rel='noopener'; }
    }
    function pasang(k){
      var m=cari(k), kos=elK.querySelector('.kosong'); if(kos)kos.remove();
      var d=document.createElement('div'); d.className='ubin'; d.setAttribute('data-k',k);
      d.innerHTML='<span class="ik">'+ikon(k)+'</span><b>'+m[1]+'</b><small>'+m[2]+'</small>';
      elK.appendChild(d);
      if(elK.scrollWidth>elK.clientWidth)elK.scrollTo({left:elK.scrollWidth,behavior:'smooth'});
    }
    function lepas(k){
      var d=elK.querySelector('.ubin[data-k="'+k+'"]'); if(!d)return;
      d.classList.add('lepas');
      setTimeout(function(){ d.remove(); if(!elK.querySelector('.ubin'))elK.innerHTML=KOSONG; },220);
    }
    function tekan(k,nyala){
      var b=elM.querySelector('button[data-k="'+k+'"]'); if(!b)return;
      b.setAttribute('aria-pressed',nyala?'true':'false');
      if(nyala){ if(pilih.indexOf(k)<0){pilih.push(k);pasang(k)} } else { pilih=pilih.filter(function(x){return x!==k}); lepas(k); }
    }
    elM.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b)return;
      tekan(b.getAttribute('data-k'),b.getAttribute('aria-pressed')!=='true'); perbarui();
    });
    tJenis.forEach(function(b){
      b.addEventListener('click',function(){
        if(b.getAttribute('data-jenis')===jenis)return;
        jenis=b.getAttribute('data-jenis'); pilih=[]; daftar(); elK.innerHTML=KOSONG; perbarui();
      });
    });
    elSalin.addEventListener('click',function(){
      var u=tautan(), ok=function(){ elSalin.textContent='Tautan tersalin'; setTimeout(function(){elSalin.textContent='Salin tautan rakitan ini'},2200); };
      var cadangan=function(){ var a=document.createElement('textarea'); a.value=u; a.setAttribute('readonly',''); a.style.position='fixed'; a.style.opacity='0'; document.body.appendChild(a); a.select(); try{document.execCommand('copy');ok()}catch(e){ elSalin.textContent='Salin dari kolom alamat di atas'; } a.remove(); };
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,cadangan); else cadangan();
    });
    /* buka dari tautan rakitan */
    var hm=location.hash.match(/^#r=([pus]):([a-z,]+)$/), dariTautan=false;
    if(hm){ jenis=hm[1]==='u'?'umkm':hm[1]==='s'?'sekolah':'perusahaan'; dariTautan=true; }
    daftar();
    if(hm)hm[2].split(',').forEach(function(k){ if(cari(k))tekan(k,true); });
    perbarui();
    if(dariTautan&&pilih.length)setTimeout(function(){ window.scrollTo({top:$('rakit').getBoundingClientRect().top+window.scrollY-60,behavior:'instant'}); },80);
  }

  /* ---------- gulir: nav, baut, tahap, bilah ---------- */
  var nav=$('nav'), baut=$('bautNav'), cincin=nav?nav.querySelector('.baut b'):null, tahap=$('tahap'), li=tahap?[].slice.call(tahap.children):[],
      rakit=$('rakit'), bilah=$('bilah'), tunggu=false;
  function gulir(){
    tunggu=false;
    var y=window.scrollY, maks=document.documentElement.scrollHeight-innerHeight, p=maks>0?Math.min(1,y/maks):0;
    if(nav)nav.classList.toggle('turun',y>24);
    if(baut){ baut.style.transform='rotate('+(p*720)+'deg)'; cincin.style.setProperty('--p',(p*100)+'%'); }
    if(tahap){
      var r=tahap.getBoundingClientRect();
      tahap.style.setProperty('--isi',Math.max(0,Math.min(1,(innerHeight*.62-r.top)/r.height)));
      li.forEach(function(x){ x.classList.toggle('kena',x.getBoundingClientRect().top+20<innerHeight*.62); });
    }
    if(bilah&&rakit)bilah.classList.toggle('muncul',rakit.getBoundingClientRect().top<innerHeight*.5);
  }
  addEventListener('scroll',function(){ if(!tunggu){tunggu=true;requestAnimationFrame(gulir)} },{passive:true});
  addEventListener('resize',gulir); gulir();

  /* ---------- menu di HP ---------- */
  var tm=$('bukaMenu');
  if(tm&&nav){
    var atur=function(b){ nav.classList.toggle('buka',b); tm.setAttribute('aria-expanded',b?'true':'false'); tm.setAttribute('aria-label',b?'Tutup menu':'Buka menu'); };
    tm.addEventListener('click',function(){ atur(tm.getAttribute('aria-expanded')!=='true'); });
    $('menuUtama').addEventListener('click',function(e){ if(e.target.closest('a'))atur(false); });
    document.addEventListener('click',function(e){ if(nav.classList.contains('buka')&&!nav.contains(e.target))atur(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('buka')){atur(false);tm.focus();} });
    addEventListener('resize',function(){ if(innerWidth>1000)atur(false); });
    addEventListener('pageshow',function(){ atur(false); });
  }

  /* ---------- muncul saat digulir ---------- */
  var mc=[].slice.call(document.querySelectorAll('.mc'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('tampak');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    mc.forEach(function(x){io.observe(x)});
  } else mc.forEach(function(x){x.classList.add('tampak')});
  document.documentElement.classList.add('siap');
})();
