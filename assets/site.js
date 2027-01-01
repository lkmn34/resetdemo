(function(){
var $=function(i){return document.getElementById(i)},M="info@resetyerindeyikama.com",
wl=function(t){return "https://wa.me/905323455252?text="+encodeURIComponent(t)},adet=function(h){return /Koltuk|Yatak/.test(h)};
/* Bilgisayardan dosya olarak açılırsa klasör bağlantılarını düzelt */
if(location.protocol==="file:")document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href");if(!/^[a-z]+:|^#/.test(h)&&/(^|\/)(#.*)?$/.test(h))a.setAttribute("href",h.replace(/(#.*)?$/,"index.html$1"))});

/* KVKK kutusu: işaretlenmeden teklif gönderilmez */
function kvkk(f){var k=f.elements.kvkk,u=f.querySelector(".kvu");if(!k||k.checked)return true;
 u.hidden=false;k.setAttribute("aria-invalid","true");k.focus();return false}
document.querySelectorAll(".kv input").forEach(function(k){k.checked=false;k.addEventListener("change",function(){if(k.checked){k.removeAttribute("aria-invalid");k.closest(".kv").querySelector(".kvu").hidden=true}})});

/* Yatay hızlı teklif */
document.querySelectorAll(".quick form").forEach(function(f){
 var h=f.elements.h,i=f.elements.i,m=f.elements.m;
 function birim(){f.querySelector(".bm").textContent=adet(h.value)?"Adet":"Metrekare"}
 h.addEventListener("change",birim);birim();
 function t(){return "Merhaba, "+(i.value?i.value+" için ":"")+(+m.value>0?(adet(h.value)?m.value+" adet ":"yaklaşık "+m.value+" m² "):"")+h.value.toLocaleLowerCase("tr")+" teklifi almak istiyorum."}
 f.addEventListener("submit",function(e){e.preventDefault();if(!kvkk(f))return;
  window.open(wl(t()),"_blank","noopener")})});

/* Ayrıntılı teklif formu */
if($("f")){
 var unit=function(){$("ml").firstElementChild.textContent=adet($("hz").value)?"Adet":"Yaklaşık Metrekare"};
 $("hz").addEventListener("change",unit);
 document.addEventListener("click",function(e){var a=e.target.closest("[data-h]");if(a){$("hz").value=a.dataset.h;unit()}});
 var q=new URLSearchParams(location.search).get("hizmet");if(q){$("hz").value=q;unit()}
 var text=function(){var v=function(i){return $(i).value.trim()};
  return ["Merhaba,","","Aşağıdaki alan için teklifinizi rica ederiz.","",
  !!v("fr")&&"Firma: "+v("fr"),"Yetkili: "+v("ad"),"E-posta: "+v("ep"),"Telefon: "+v("te"),"Hizmet: "+v("hz"),!!v("m2")&&(adet(v("hz"))?"Adet: "+v("m2"):"Metrekare: yaklaşık "+v("m2")+" m²"),!!v("ilce")&&"İlçe: "+v("ilce"),!!v("ar")&&"Adres: "+v("ar"),!!v("dt2")&&"Detay: "+v("dt2"),"","İyi çalışmalar."].filter(function(x){return x!==false}).join("\r\n")};
 $("f").addEventListener("submit",function(e){e.preventDefault();if(!kvkk($("f")))return;$("ok").hidden=false;
  location.href="mailto:"+M+"?subject="+encodeURIComponent("Teklif Talebi: "+($("fr").value.trim()||$("ad").value.trim())+", "+$("hz").value)+"&body="+encodeURIComponent(text())});
 $("wb").addEventListener("click",function(){if($("f").reportValidity()&&kvkk($("f")))window.open(wl(text()),"_blank","noopener")});
 $("cp").addEventListener("click",function(){var b=this,t=text(),ok=function(){b.textContent="Kopyalandı"};
  function old(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();document.execCommand("copy");a.remove();ok()}
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,old);else old()});
}

/* Slider: kendiliğinden ilerler, dokununca durur */
var tr=$("tr");if(tr){
 var n=tr.children.length,cur=0,rm=matchMedia("(prefers-reduced-motion:reduce)").matches,stop=rm,hov=false;
 $("dt").innerHTML=Array.from({length:n},function(_,i){return '<button type="button" aria-label="'+(i+1)+'. görsel"></button>'}).join("");
 var mark=function(){[].forEach.call($("dt").children,function(b,i){b.setAttribute("aria-current",i===cur)})},
 go=function(i){cur=(i+n)%n;tr.scrollTo({left:cur*tr.clientWidth,behavior:rm?"auto":"smooth"});mark()};
 tr.addEventListener("scroll",function(){clearTimeout(tr.t);tr.t=setTimeout(function(){cur=Math.round(tr.scrollLeft/tr.clientWidth);mark()},120)});
 $("pv").onclick=function(){stop=true;go(cur-1)};$("nt").onclick=function(){stop=true;go(cur+1)};
 $("dt").onclick=function(e){var i=[].indexOf.call(this.children,e.target);if(i>-1){stop=true;go(i)}};
 tr.addEventListener("pointerdown",function(){stop=true});tr.addEventListener("focus",function(){stop=true});
 tr.parentNode.addEventListener("mouseenter",function(){hov=true});tr.parentNode.addEventListener("mouseleave",function(){hov=false});
 setInterval(function(){if(!stop&&!hov&&!document.hidden)go(cur+1)},5000);mark();
 addEventListener("resize",function(){tr.scrollTo({left:cur*tr.clientWidth,behavior:"instant"})})}
/* Önce / sonra slider'ı */
document.querySelectorAll(".ba").forEach(function(k){var t=k.querySelector(".pic"),d=k.querySelector(".dt"),n=t.children.length,c=0,rm=matchMedia("(prefers-reduced-motion:reduce)").matches,dur=rm,ust=false,z;
 for(var x=0;x<n;x++){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label",(x+1)+". fotoğraf");d.appendChild(b)}
 function im(){[].forEach.call(d.children,function(b,i){b.setAttribute("aria-current",i===c)})}
 function git(i){c=(i+n)%n;t.scrollTo({left:c*t.clientWidth,behavior:rm?"auto":"smooth"});im()}
 t.addEventListener("scroll",function(){clearTimeout(z);z=setTimeout(function(){c=Math.round(t.scrollLeft/t.clientWidth);im()},120)});
 k.querySelector(".pv").onclick=function(){dur=true;git(c-1)};k.querySelector(".nt").onclick=function(){dur=true;git(c+1)};
 d.onclick=function(e){var i=[].indexOf.call(d.children,e.target);if(i>-1){dur=true;git(i)}};
 t.addEventListener("pointerdown",function(){dur=true});k.addEventListener("mouseenter",function(){ust=true});k.addEventListener("mouseleave",function(){ust=false});
 setInterval(function(){if(!dur&&!ust&&!document.hidden)git(c+1)},4500);im();addEventListener("resize",function(){t.scrollTo({left:c*t.clientWidth,behavior:"instant"})})});
/* Mobilde footer başlıkları kapalı başlar */
if(matchMedia("(max-width:900px)").matches)document.querySelectorAll("footer details").forEach(function(d){d.open=false});
/* Taşınan yazılardaki videolar */
document.addEventListener("click",function(e){var b=e.target.closest(".yt");if(!b)return;var f=document.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+b.dataset.id+"?autoplay=1";f.title="Reset videosu";f.allow="autoplay; encrypted-media; fullscreen";f.className=b.className;b.replaceWith(f)});
var he=document.querySelector(".hero,.ust");if(he)new IntersectionObserver(function(e){document.querySelector(".fl").classList.toggle("on",!e[0].isIntersecting)}).observe(he);

/* Blog: arama, daha fazla göster, kapak fotoğrafları */
var bl=$("bl");if(bl){
 var L=[].slice.call(bl.children),lim=12,ara=$("ara"),da=$("daha"),bi=$("bilgi"),nz=function(s){return s.toLocaleLowerCase("tr")};
 var goster=function(){var k=nz(ara.value.trim()),e=L.filter(function(l){return nz(l.textContent).indexOf(k)>-1}),g=e.slice(0,lim);
  L.forEach(function(l){l.hidden=g.indexOf(l)<0});da.hidden=e.length<=lim;bi.textContent=e.length?(k?e.length+" yazı bulundu":""):"Bu kelimeyle yazı bulunamadı. Başka bir kelime deneyin."};
 ara.addEventListener("input",function(){lim=12;goster()});da.addEventListener("click",function(){lim+=12;goster()});goster()}
/* Galeri sayfası: hizmete göre süzme ve farklı boylarda düzen */
var mz=$("mz");if(mz){
 var tum=[].slice.call(mz.children),daha=$("mzd"),fl=document.querySelector(".flt"),kat="",adim=3,dar=matchMedia("(max-width:700px)");
 tum.forEach(function(f){var c=f.querySelector("figcaption");if(c)c.innerHTML="<i>"+c.innerHTML+"</i>"});
 /* her blok 7 fotoğraf: 1 büyük, 2 dik, 4 küçük; konum: sütun, satır, genişlik, yükseklik */
 var GEN=[[[1,1,6,2],[7,1,3,2],[10,2,3,2],[10,1,3,1],[1,3,3,1],[4,3,3,1],[7,3,3,1]],[[7,1,6,2],[4,1,3,2],[1,2,3,2],[1,1,3,1],[4,3,3,1],[7,3,3,1],[10,3,3,1]]],
  DAR=[[[1,1,12,2],[1,3,6,2],[7,5,6,2],[7,3,6,1],[7,4,6,1],[1,5,6,1],[1,6,6,1]],[[1,1,12,2],[7,3,6,2],[1,5,6,2],[1,3,6,1],[1,4,6,1],[7,5,6,1],[7,6,6,1]]],
  SONG={1:[12],2:[6,6],3:[4,4,4],4:[3,3,3,3],5:[6,6,4,4,4],6:[4,4,4,4,4,4]},SOND={1:[12],2:[6,6],3:[12,6,6],4:[6,6,6,6],5:[12,6,6,6,6],6:[6,6,6,6,6,6]};
 var al=function(h,t){var i=h.findIndex(t);return h.splice(i<0?0:i,1)[0]},dik=function(f){return +f.dataset.o<.95},
 diz=function(){
  var h=tum.filter(function(f){return !kat||f.dataset.k.split(" ").indexOf(kat)>-1}),n=h.length,sira=[],P=dar.matches?DAR:GEN,R=dar.matches?6:3,b=0,son;
  tum.forEach(function(f){f.hidden=true;f.style.gridArea=""});
  while(h.length>6&&b<adim){var g=[al(h,function(f){return "hi" in f.dataset}),al(h,dik),al(h,dik)];for(var x=0;x<4;x++)g.push(al(h,function(f){return !dik(f)}));
   g.forEach(function(f,i){var q=P[b%2][i];f.hidden=false;f.style.gridArea=(b*R+q[1])+"/"+q[0]+"/span "+q[3]+"/span "+q[2]});sira=sira.concat(g);b++}
  if(h.length<7&&b<adim){son=(dar.matches?SOND:SONG)[h.length]||[];h.forEach(function(f,i){f.hidden=false;f.style.gridArea="auto/auto/span "+(son[i]>4||n<7?2:1)+"/span "+son[i]});sira=sira.concat(h);h=[]}
  sira.concat(h).forEach(function(f){mz.appendChild(f)});daha.hidden=!h.length};
 fl.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;kat=b.dataset.f;adim=3;[].forEach.call(fl.children,function(x){x.setAttribute("aria-pressed",x===b)});diz()});
 daha.addEventListener("click",function(){adim+=3;diz()});dar.addEventListener("change",diz);diz()}
/* Fotoğraf büyütme: oklar, klavye ve kaydırma ile gezilir */
document.addEventListener("click",function(e){var k=e.target.closest(".mz button,.galeri img");if(!k)return;
 var mzde=k.closest(".mz"),hepsi=[].slice.call(k.closest(".mz,.galeri").querySelectorAll("img")).filter(function(i){return !mzde||!kat||i.closest("figure").dataset.k.split(" ").indexOf(kat)>-1}),
 im=k.matches("img")?k:k.querySelector("img"),c=hepsi.indexOf(im),d=document.createElement("dialog"),ok=function(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>'},x0=null,surdu=false;
 d.className="lb"+(hepsi.length<2?" tek1":"");d.setAttribute("aria-label","Fotoğraf");
 d.innerHTML='<div class="sy" aria-live="polite"></div><div class="sh"><img alt=""></div><p></p><button type="button" class="on1" aria-label="Önceki fotoğraf">'+ok("m15 18-6-6 6-6")+'</button><button type="button" class="so1" aria-label="Sonraki fotoğraf">'+ok("m9 18 6-6-6-6")+'</button><button type="button" class="kp" aria-label="Kapat">'+ok("M18 6 6 18M6 6l12 12")+'</button>';
 var b=d.querySelector("img"),q=function(s){return d.querySelector(s)},git=function(i){c=(i+hepsi.length)%hepsi.length;var g=hepsi[c],f=g.closest("figure"),y=f&&f.querySelector("figcaption");b.src=g.dataset.buyuk||g.src;b.alt=g.alt;q("p").textContent=y?y.textContent:"";q(".sy").textContent=(c+1)+" / "+hepsi.length;
  [1,-1].forEach(function(z){var o=hepsi[(c+z+hepsi.length)%hepsi.length];(new Image).src=o.dataset.buyuk||o.src})};
 q(".on1").onclick=function(){git(c-1)};q(".so1").onclick=function(){git(c+1)};q(".kp").onclick=function(){d.close()};
 q(".sh").onclick=function(e){if(!surdu&&e.target===this)d.close()};
 d.onkeydown=function(e){if(e.key==="ArrowLeft")git(c-1);if(e.key==="ArrowRight")git(c+1)};
 d.addEventListener("pointerdown",function(e){x0=e.clientX;surdu=false});d.addEventListener("pointerup",function(e){if(x0!==null&&e.pointerType!=="mouse"&&Math.abs(e.clientX-x0)>45){surdu=true;git(c+(e.clientX<x0?1:-1))}x0=null});
 d.onclose=function(){document.documentElement.style.overflow="";d.remove();k.focus&&k.focus()};document.body.append(d);document.documentElement.style.overflow="hidden";git(c);d.showModal();q(".kp").focus({focusVisible:false})});
/* Mobil menü: bağlantıya basınca kapanır */
var mn=document.querySelector(".mn");if(mn){mn.addEventListener("click",function(e){if(e.target.closest("a"))mn.open=false});document.addEventListener("click",function(e){if(mn.open&&!mn.contains(e.target))mn.open=false});document.addEventListener("keydown",function(e){if(e.key==="Escape")mn.open=false})}
/* Çerez tercihleri. Google etiketleri eklendiğinde: seçim yapılana kadar izin "denied" kalır,
   seçim değişince gtag consent güncellenir ve dataLayer'a "cerez_tercihi" olayı düşer. */
window.dataLayer=window.dataLayer||[];
var gt=function(){dataLayer.push(arguments)},CK="reset_cerez",
 oku=function(){var m=document.cookie.match(/(?:^|; )reset_cerez=a([01])r([01])/);return m&&{a:m[1]==="1",r:m[2]==="1"}},
 izin=function(k){return {analytics_storage:k&&k.a?"granted":"denied",ad_storage:k&&k.r?"granted":"denied",ad_user_data:k&&k.r?"granted":"denied",ad_personalization:k&&k.r?"granted":"denied"}},
 kok=(document.querySelector('.ysl a')||{href:""}).href.replace(/kullanim-kosullari\/.*$/,""),cz,donus;
gt("consent","default",izin(oku()));
function yaz(a,r){document.cookie=CK+"=a"+(a?1:0)+"r"+(r?1:0)+"; max-age=15552000; path=/; samesite=lax"+(location.protocol==="https:"?"; secure":"");gt("consent","update",izin({a:a,r:r}));dataLayer.push({event:"cerez_tercihi",analitik:!!a,reklam:!!r});cz.remove();cz=null;if(donus)donus.focus()}
function cerezAc(sec,b){if(cz)cz.remove();donus=b;var k=oku()||{};cz=document.createElement("div");cz.className="cz";cz.setAttribute("role","dialog");cz.setAttribute("aria-labelledby","czb");cz.tabIndex=-1;
 cz.innerHTML='<h2 id="czb">Çerez tercihleriniz</h2><p>Sitenin çalışması için zorunlu çerezler kullanıyoruz. İzin verirseniz ziyaretleri ölçmek ve reklam sonuçlarını izlemek için isteğe bağlı çerezler de kullanırız. Ayrıntılar <a href="'+kok+'cerez-politikasi/">Çerez Politikası</a>’nda.</p><div class="czs" hidden><label><input type="checkbox" checked disabled>Zorunlu<span>Her zaman açık</span></label><label><input type="checkbox" class="cza">Analitik</label><label><input type="checkbox" class="czr">Reklam</label></div><div class="czd"><button type="button" class="cz0">Tümünü reddet</button><button type="button" class="cz1">Tümünü kabul et</button><button type="button" class="czt">Tercihleri seç</button></div>';
 document.body.appendChild(cz);var q=function(x){return cz.querySelector(x)},ac=function(){q(".czs").hidden=false;q(".czt").textContent="Tercihleri kaydet"};
 q(".cza").checked=!!k.a;q(".czr").checked=!!k.r;if(sec)ac();
 q(".cz0").onclick=function(){yaz(0,0)};q(".cz1").onclick=function(){yaz(1,1)};q(".czt").onclick=function(){if(q(".czs").hidden)ac();else yaz(q(".cza").checked,q(".czr").checked)};
 if(b)cz.focus()}
document.addEventListener("click",function(e){var b=e.target.closest(".ctb");if(b)cerezAc(true,b)});
if(!oku()){var bekle=function(){if(document.querySelector(".kopuk"))setTimeout(bekle,300);else cerezAc()};bekle()}
/* Bölge listeleri telefonda kapalı başlar */
var tel=matchMedia("(max-width:900px)");
if(tel.matches)document.querySelectorAll(".bl").forEach(function(d){d.open=false});
/* Sayfa başındaki fotoğraf şeridi */
document.querySelectorAll(".sly").forEach(function(k){var s=k.querySelector(".slst"),dur=matchMedia("(prefers-reduced-motion:reduce)").matches,ust=false,
 git=function(y){var a=s.children[0].offsetWidth+12,son=s.scrollWidth-s.clientWidth-4,x=s.scrollLeft;s.scrollTo({left:y>0?(x>=son?0:x+a):(x<4?son+4:x-a),behavior:dur&&matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})};
 k.querySelector(".slg").onclick=function(){dur=true;git(-1)};k.querySelector(".sli").onclick=function(){dur=true;git(1)};
 s.addEventListener("pointerdown",function(){dur=true});s.addEventListener("focus",function(){dur=true});k.addEventListener("mouseenter",function(){ust=true});k.addEventListener("mouseleave",function(){ust=false});
 setInterval(function(){if(!dur&&!ust&&!document.hidden)git(1)},4500)});
/* Telefonda uzun sayfalar akordiyon: her alt başlık açılır kapanır, yazılar sayfada durur */
(function(){if(document.querySelector(".yasal,.sayilar"))return;
 var kok=$("icerik")||document.querySelector(".yk"),B=[];if(!kok)return;
 var hs=[].slice.call(kok.querySelectorAll(".yazi>h2"));if(hs.length<(kok.closest(".yk")?3:4))return;
 function grup(h){var g=[],e=h.nextElementSibling,bl=h.closest(".blok");
  while(e&&e.tagName!=="H2"){g.push(e);e=e.nextElementSibling}
  if(e||!bl)return g;
  [].forEach.call(bl.querySelector(".c").children,function(x){if(x!==h.parentNode&&!x.querySelector("h2"))g.push(x)});
  for(var s=bl.nextElementSibling;s&&s.matches(".blok")&&!s.querySelector("h2");s=s.nextElementSibling){if(s.querySelector("details"))break;g.push(s)}
  return g}
 hs.concat([].slice.call(document.querySelectorAll(".yk .yh>h2"))).forEach(function(h){var g=grup(h);if(!g.length)return;
  if(g.some(function(x){return x.matches("details")||x.querySelector("details")}))return;
  var b=document.createElement("button");b.type="button";b.className="akb";while(h.firstChild)b.appendChild(h.firstChild);h.appendChild(b);h.classList.add("akh");g[g.length-1].classList.add("kson");
  var o={h:h,b:b,g:g,ac:function(a){b.setAttribute("aria-expanded",a);g.forEach(function(x){x.classList.toggle("kap",!a)})}};
  b.addEventListener("click",function(){if(tel.matches)o.ac(b.getAttribute("aria-expanded")!=="true")});o.ac(!B.length);B.push(o)});
 kok.classList.add("akm");
 function masa(){B.forEach(function(o){o.b.tabIndex=tel.matches?0:-1})}masa();tel.addEventListener("change",masa);
 /* İçindekiler bağlantısı kapalı bölümü açar */
 function hedef(id){var t=id&&document.getElementById(decodeURIComponent(id));if(!t)return;B.forEach(function(o){if(o.h===t||o.h.contains(t)||o.g.some(function(x){return x===t||x.contains(t)}))o.ac(true)});return t}
 document.addEventListener("click",function(e){var a=e.target.closest('a[href^="#"]');if(a)hedef(a.getAttribute("href").slice(1))});
 var t=hedef(location.hash.slice(1));if(t&&tel.matches)t.scrollIntoView()})();
})();
