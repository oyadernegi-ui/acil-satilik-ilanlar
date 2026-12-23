(function(){
var F=window.SAYFA||{};
var grid=document.getElementById('grid'),say=document.getElementById('sonucSay');
function esc(s){return String(s==null?'':s).replace(/[<>&"]/g,function(c){return{'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]})}
function fiyat(n){return Number(n).toLocaleString('tr-TR')+' ₺'}
function acilMi(i){return /ac[iı]l/.test(((i.baslik||'')+' '+(i.aciklama||'')).toLocaleLowerCase('tr-TR'))}
var HATA='<div class="bos">İlanlar şu anda yüklenemedi. Lütfen sayfayı yenileyin ya da <a href="/">tüm ilanlara</a> göz atın.</div>';
function goster(v){
if(!v.length){grid.innerHTML='<div class="bos">'+esc(F.bos)+'<br><a href="/?ilanver=1">+ Ücretsiz ilan verin</a></div>';say.textContent='';return}
v.sort(function(a,b){return acilMi(b)-acilMi(a)});
say.textContent=v.length+' ilan';
grid.innerHTML=v.map(function(i){
var f=i.fotolar||[];
var g=f.length?'<img src="'+esc(f[0])+'" alt="'+esc(i.baslik)+'" loading="lazy"><span class="foto-say">📷 '+f.length+'</span>':esc(i.ikon||F.ikon);
var alt=i.kat==='vasita'&&i.yil?'<div class="alt-bilgi">'+esc(i.marka||'')+' · '+esc(i.yil)+'</div>':'';
return '<a class="kart" href="/?ilan='+encodeURIComponent(i.id)+'"><div class="gorsel">'+g+'<span class="tur-etiket">'+(acilMi(i)?'Acil · ':'')+'Satılık</span></div><div class="ic"><div class="baslik">'+esc(i.baslik)+'</div>'+alt+'<div class="fiyat">'+fiyat(i.fiyat)+'</div><div class="yer">📍 '+esc(i.sehir)+' / '+esc(i.ilce)+(i.mahalle?' / '+esc(i.mahalle):'')+'</div></div></a>';
}).join('');
}
function yukle(){
try{
if(!window.supabase)throw 0;
var db=window.supabase.createClient("https://hbewyererwbyodmukkpo.supabase.co","sb_publishable_SXnrycgl1_wB2Dr8EQj4UQ_uLxQ5hy4");
var q=db.from('ilanlar').select('*').eq('kat',F.kat).eq('tur','satilik');
if(F.sehir)q=q.eq('sehir',F.sehir);
q.order('id',{ascending:false}).limit(48).then(function(r){if(r.error)grid.innerHTML=HATA;else goster(r.data||[])},function(){grid.innerHTML=HATA});
}catch(e){grid.innerHTML=HATA}
}
yukle();
setTimeout(function(){if(/yükleniyor/.test(grid.textContent))grid.innerHTML=HATA},15000);
})();
