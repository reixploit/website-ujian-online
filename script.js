const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const akun={'murid@contoh.id':['murid123','murid','Murid Satu'],'murid2@contoh.id':['murid123','murid','Murid Dua'],'guru@contoh.id':['guru123','guru','Bapak/Ibu Guru'],'sekolah@contoh.id':['sekolah123','sekolah','Operator Sekolah'],'admin@contoh.id':['admin123','admin','Admin']};
let D={soal:[{id:1,q:'Hasil dari 25 × 4 adalah …',o:['90','100','110','125'],k:1},{id:2,q:'Pecahan yang senilai dengan 1/2 adalah …',o:['2/3','3/4','4/8','5/6'],k:2}],hasil:{}},tetap=true;
try{D=JSON.parse(localStorage.getItem('cbt2'))||D}catch(e){}
const simpan=()=>{try{localStorage.setItem('cbt2',JSON.stringify(D))}catch(e){tetap=false}};
let peran='murid',saya,i=0,jam;
D.materi=D.materi||[{j:'Pecahan senilai',t:'Kalikan pembilang dan penyebut dengan bilangan yang sama. Contoh: 1/2 = 2/4.',l:''}];D.peserta=D.peserta||{};D.jadwal=D.jadwal||{};
const sapa=(id,n,t)=>{const j=new Date().getHours();$('#'+id+' .sapa').innerHTML=`<h1>Selamat ${j<11?'pagi':j<15?'siang':j<18?'sore':'malam'}, ${esc(n)}!</h1><p>${t}</p>`};
const tampil=id=>{['portal','siswa','guru','kelola'].forEach(x=>$('#'+x).hidden=x!==id);scrollTo(0,0)};
document.querySelectorAll('.tab button').forEach(b=>b.onclick=()=>{
peran=b.dataset.p;document.querySelectorAll('.tab button').forEach(x=>x.classList.toggle('aktif',x===b));
$('#judul').textContent='Login '+peran;$('#contoh').textContent=`Akun contoh: ${peran}@contoh.id / ${peran}123`;$('#masuk .err').textContent=''});
$('#masuk').onsubmit=e=>{
e.preventDefault();const f=e.target,m=f.u.value.trim().toLowerCase(),a=akun[m]||D.peserta[m];
if(!a||a[1]!==peran||f.p.value!==a[0]){f.querySelector('.err').textContent=`Email atau kata sandi ${peran} salah.`;return}
f.reset();f.querySelector('.err').textContent='';
if(peran==='guru'){tampil('guru');sapa('guru',a[2],'Siapkan materi dan soal, lalu pantau murid-muridmu.');daftar();rekap();return}
if(peran!=='murid'){tampil('kelola');sapa('kelola',a[2],'Kelola peserta, jadwal, dan hasil try out.');$('#jadwal').hidden=peran!=='admin';document.querySelectorAll('[data-j]').forEach(x=>x.value=D.jadwal[x.dataset.j]||'');rekap();return}
saya=m;i=0;tampil('siswa');$('#status').textContent='';sapa('siswa',a[2],'Sesi '+(a[3]||1)+'. Baca soal dengan teliti. Kamu pasti bisa!');
gambar();clearInterval(jam);jam=setInterval(detik,1000);detik()};
$('#mulai').onclick=()=>{const a=akun[saya]||D.peserta[saya],n=a[3]||1,m=D.jadwal['m'+n],z=D.jadwal['s'+n],now=Date.now();
if(m&&now<Date.parse(m)||z&&now>Date.parse(z)){$('#status').textContent='Sesi '+n+' belum dibuka atau sudah ditutup.';return}
document.documentElement.requestFullscreen?.().catch(()=>{});
D.hasil[saya]={nama:a[2],jawab:{},batas:Math.min(now+600000,z?Date.parse(z):Infinity),nilai:null};simpan();$('#status').textContent='';gambar();detik()};
function detik(){const h=D.hasil[saya];if(!h){$('#waktu').textContent='';return}if(h.blokir){$('#waktu').textContent='Diblokir';return}if(h.nilai!==null){clearInterval(jam);$('#waktu').textContent='Selesai';return}
const s=Math.max(0,Math.ceil((h.batas-Date.now())/1000));$('#waktu').textContent='Sisa '+String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0');if(!s)akhiri()}
function gambar(){const h=D.hasil[saya],n=D.soal.length,aktif=!!h&&h.nilai===null&&!h.blokir&&n>0;
$('#mulai').hidden=!!h||!n;$('#materi').hidden=aktif;$('#materi').innerHTML='<h2>Materi belajar</h2>'+D.materi.map(x=>`<h3>${esc(x.j)}</h3><p>${esc(x.t)}</p>`+(x.l.startsWith('https://')?`<p><a href="${esc(x.l)}" target="_blank" rel="noopener">Buka file</a></p>`:'')).join('');
if(!h){$('#nav').hidden=true;$('#siswa .keluar').hidden=false;$('#soal').innerHTML=n?`<p>${n} soal, waktu 10 menit.</p>`:'<p>Belum ada soal dari guru.</p>';return}
$('#nav').hidden=!n||h.nilai!==null||!!h.blokir;$('#siswa .keluar').hidden=!!n&&h.nilai===null&&!h.blokir;
if(h.blokir){$('#status').textContent='';$('#soal').innerHTML='<h2>Ujianmu diblokir</h2><p>Kamu meninggalkan halaman ujian. Minta gurumu membuka blokir, lalu masuk lagi.</p>';return}
if(h.nilai!==null){$('#soal').innerHTML=`<p>Ujian sudah selesai. Nilaimu <b>${h.nilai}</b>.</p>`;return}
if(!n){$('#soal').innerHTML='<p>Belum ada soal dari guru.</p>';return}
const s=D.soal[i];$('#soal').innerHTML=`<p>Soal ${i+1} dari ${n}</p><span class="mapel">${esc(s.mapel||'Matematika')}</span><h2>${esc(s.q)}</h2>`+s.o.map((t,x)=>`<label class="opsi"><input type="radio" name="o" value="${x}" ${h.jawab[s.id]===x?'checked':''}> ${'ABCD'[x]}. ${esc(t)}</label>`).join('');
$('#prev').disabled=!i;$('#next').disabled=i===n-1}
function akhiri(){const h=D.hasil[saya],n=D.soal.length;if(!n)return;$('#siswa .keluar').hidden=false;$('#materi').hidden=false;h.nilai=Math.round(D.soal.filter(s=>h.jawab[s.id]===s.k).length/n*100);simpan();clearInterval(jam);$('#waktu').textContent='Selesai';$('#status').textContent='';gambar()}
$('#soal').onchange=e=>{D.hasil[saya].jawab[D.soal[i].id]=+e.target.value;simpan();$('#status').textContent=tetap?'Jawaban tersimpan.':'Jawaban tersimpan selama halaman terbuka.'};
$('#prev').onclick=()=>{i--;gambar()};$('#next').onclick=()=>{i++;gambar()};$('#selesai').onclick=akhiri;
function daftar(){$('#daftar').innerHTML=D.soal.map((s,n)=>`<div class="bar"><span>${n+1}. [${esc(s.mapel||'Matematika')}] ${esc(s.q)} <b>(kunci ${'ABCD'[s.k]})</b></span><button class="alt" data-h="${s.id}">Hapus</button></div>`).join('')||'<p>Belum ada soal. Buat atau upload di atas.</p>'}
$('#daftar').onclick=e=>{const id=+e.target.dataset.h;if(!id)return;D.soal=D.soal.filter(s=>s.id!==id);simpan();daftar()};
const baru=(q,o,k,mapel)=>{D.soal.push({id:Date.now()+Math.random(),q,o,k,mapel:mapel||'Matematika'});D.soal.sort((a,b)=>(a.mapel||'Matematika').localeCompare(b.mapel||'Matematika'))};
$('#tambah').onsubmit=e=>{e.preventDefault();const f=e.target;baru(f.q.value,[f.a.value,f.b.value,f.c.value,f.d.value],+f.k.value,f.m.value);f.reset();simpan();daftar()};
function csv(t){const d=(t.split('\n')[0].match(/;/g)||[]).length>=2?';':',';const R=[[]];let v='',q=false;
for(let n=0;n<t.length;n++){const c=t[n];
if(q){if(c!=='"')v+=c;else if(t[n+1]==='"'){v+='"';n++}else q=false}
else if(c==='"')q=true;else if(c===d){R.at(-1).push(v);v=''}else if(c==='\n'){R.at(-1).push(v);v='';R.push([])}else if(c!=='\r')v+=c}
R.at(-1).push(v);return R.filter(r=>r.some(x=>x.trim()))}
$('#file').onchange=async e=>{const file=e.target.files[0];if(!file)return;let ok=0,gagal=0;
for(const r of csv((await file.text()).replace(/^\uFEFF/,''))){const k='ABCD'.indexOf((r[5]||'').trim().toUpperCase()||'?');
if(r.length>=6&&k>=0){baru(r[0],r.slice(1,5),k,(r[6]||'').trim());ok++}else gagal++}
e.target.value='';simpan();daftar();$('#info').textContent=`${ok} soal masuk, ${gagal} baris dilewati.`};
function rekap(){const R=Object.entries(D.hasil).sort((a,b)=>(b[1].nilai??-1)-(a[1].nilai??-1));
$('#rekap').innerHTML='<tr><th>Ranking</th><th>Nama</th><th>Status</th><th>Nilai</th><th></th></tr>'+(R.map(([m,h],n)=>`<tr><td>${n+1}</td><td>${esc(h.nama)}</td><td>${h.blokir?'Diblokir':h.nilai===null?'Mengerjakan':'Selesai'}</td><td>${h.nilai===null?'-':`<input type="number" min="0" max="100" value="${h.nilai}" data-n="${esc(m)}" aria-label="Nilai ${esc(h.nama)}">`}</td><td>${h.blokir?`<button data-b="${esc(m)}">Buka blokir</button>`:`<button class="alt" data-u="${esc(m)}">Ulang</button>`}</td></tr>`).join('')||'<tr><td colspan="5">Belum ada murid yang mengerjakan.</td></tr>');
$('#rekap2').innerHTML='<tr><th>Ranking</th><th>Nama</th><th>Nilai</th></tr>'+R.map(([m,h],n)=>`<tr><td>${n+1}</td><td>${esc(h.nama)}</td><td>${h.nilai??'-'}</td></tr>`).join('');
const S=R.map(x=>x[1]).filter(h=>h.nilai!==null),N=S.map(h=>h.nilai);
document.querySelectorAll('.analisis').forEach(x=>x.textContent=N.length?`Selesai ${N.length} murid. Rata-rata ${Math.round(N.reduce((a,b)=>a+b)/N.length)}, tertinggi ${Math.max(...N)}, terendah ${Math.min(...N)}.`:'Analisis muncul setelah ada ujian selesai.');
$('#butir').innerHTML=S.length?D.soal.map((q,n)=>`<p>Soal ${n+1}: ${Math.round(S.filter(h=>h.jawab[q.id]===q.k).length/S.length*100)}% menjawab benar</p>`).join(''):''}
$('#up').onsubmit=e=>{e.preventDefault();const f=e.target;D.materi.push({j:f.j.value,t:f.t.value,l:f.l.value});simpan();f.reset();f.querySelector('button').textContent='Materi terbit. Terbitkan lagi'};
$('#jadwal').onchange=e=>{D.jadwal[e.target.dataset.j]=e.target.value;simpan()};
$('#peserta').onchange=async e=>{const file=e.target.files[0];if(!file)return;let ok=0,gagal=0;
for(const r of csv((await file.text()).replace(/^\uFEFF/,''))){const[n,m,p,z]=r.map(x=>x.trim()),k=(m||'').toLowerCase();
if(n&&p&&k.includes('@')&&!akun[k]){D.peserta[k]=[p,'murid',n,z==='2'?2:1];ok++}else gagal++}
e.target.value='';simpan();$('#hasilimpor').textContent=`${ok} peserta masuk, ${gagal} baris dilewati.`};
Promise.resolve({save:async({filename,data})=>{const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([data],{type:'text/csv'}));l.download=filename;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)}}).then(d=>{document.querySelectorAll('.ekspor').forEach(b=>{b.hidden=false;b.onclick=()=>{
const c=v=>'"'+String(v).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
const R=Object.values(D.hasil).sort((a,b)=>(b.nilai??-1)-(a.nilai??-1));
d.save({filename:'rekap-nilai.csv',data:'\uFEFF'+['Ranking;Nama;Nilai',...R.map((h,n)=>[n+1,c(h.nama),h.nilai??''].join(';'))].join('\r\n')}).catch(()=>{})}})});
$('#rekap').onchange=e=>{const m=e.target.dataset.n;if(!m)return;D.hasil[m].nilai=Math.min(100,Math.max(0,+e.target.value));simpan();rekap()};
$('#rekap').onclick=e=>{const b=e.target.dataset.b;if(b){const h=D.hasil[b];h.blokir=false;h.batas=Date.now()+h.sisa;simpan();rekap();return}const m=e.target.dataset.u;if(!m)return;delete D.hasil[m];simpan();rekap()};
function blokir(){if($('#siswa').hidden)return;const h=D.hasil[saya];if(!h||h.blokir||h.nilai!==null||!D.soal.length)return;h.blokir=true;h.sisa=h.batas-Date.now();simpan();gambar();detik()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)blokir()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)blokir()});
addEventListener('pagehide',blokir);
document.querySelectorAll('.keluar').forEach(b=>b.onclick=()=>{clearInterval(jam);tampil('portal')});
