(function(){
var $=function(i){return document.getElementById(i)},M="info@resetyerindeyikama.com",
wl=function(t){return "https://wa.me/905323455252?text="+encodeURIComponent(t)},adet=function(h){return /Koltuk|Yatak/.test(h)};
/* Bilgisayardan dosya olarak açılırsa klasör bağlantılarını düzelt */
if(location.protocol==="file:")document.querySelectorAll("a[href]").forEach(function(a){var h=a.getAttribute("href");if(!/^[a-z]+:|^#/.test(h)&&/(^|\/)(#.*)?$/.test(h))a.setAttribute("href",h.replace(/(#.*)?$/,"index.html$1"))});

/* Yatay hızlı teklif */
document.querySelectorAll(".quick form").forEach(function(f){
 var h=f.elements.h,i=f.elements.i,m=f.elements.m;
 function birim(){f.querySelector(".bm").textContent=adet(h.value)?"Adet":"Metrekare"}
 h.addEventListener("change",birim);birim();
 function t(){return "Merhaba, "+(i.value?i.value+" için ":"")+(+m.value>0?(adet(h.value)?m.value+" adet ":"yaklaşık "+m.value+" m² "):"")+h.value.toLocaleLowerCase("tr")+" teklifi almak istiyorum."}
 f.addEventListener("submit",function(e){e.preventDefault();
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
 $("f").addEventListener("submit",function(e){e.preventDefault();$("ok").hidden=false;
  location.href="mailto:"+M+"?subject="+encodeURIComponent("Teklif Talebi: "+($("fr").value.trim()||$("ad").value.trim())+", "+$("hz").value)+"&body="+encodeURIComponent(text())});
 $("wb").addEventListener("click",function(){if($("f").reportValidity())window.open(wl(text()),"_blank","noopener")});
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
/* Fotoğraf büyütme */
document.addEventListener("click",function(e){var i=e.target.closest(".galeri img");if(!i)return;var d=document.createElement("dialog"),b=new Image(),x=document.createElement("button");d.className="buyut";b.src=i.dataset.buyuk||i.src;b.alt=i.alt;x.type="button";x.textContent="Kapat";d.append(b,x);document.body.append(d);d.showModal();d.onclick=function(){d.close()};d.onclose=function(){d.remove()}});
/* Mobil menü: bağlantıya basınca kapanır */
var mn=document.querySelector(".mn");if(mn){mn.addEventListener("click",function(e){if(e.target.closest("a"))mn.open=false});document.addEventListener("click",function(e){if(mn.open&&!mn.contains(e.target))mn.open=false});document.addEventListener("keydown",function(e){if(e.key==="Escape")mn.open=false})}
})();
