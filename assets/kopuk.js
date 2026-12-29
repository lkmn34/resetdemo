/* Köpüklü açılış. Kütüphane kullanmaz. <body> açılır açılmaz çağrılır.
   data-her="1" verilirse her açılışta oynar (deneme sayfası), yoksa ziyarette bir kez. */
(function(){
var me=document.currentScript,her=me.dataset.her==="1",logo=me.dataset.logo,H=document.documentElement;
function oyna(){
 var k=document.createElement("div"),c=document.createElement("canvas"),g=c.getContext("2d"),l=new Image(),bitti=false,t0=0,hiz=1,son=0,t=0,B=[],W,Y,D;
 k.className="kopuk";k.setAttribute("aria-hidden","true");l.alt="";l.src=logo;k.append(c,l);(document.body||H).appendChild(k);H.classList.add("kopukte");
 /* köpük dokuları bir kez çizilir */
 function doku(tip){var s=document.createElement("canvas"),n=160,x=s.getContext("2d"),r=n/2,q;s.width=s.height=n;
  x.beginPath();x.arc(r,r,r-1,0,7);x.clip();
  if(tip===0){q=x.createRadialGradient(r*.8,r*.72,r*.1,r,r,r);q.addColorStop(0,"#fff");q.addColorStop(.62,"#f6fafe");q.addColorStop(.9,"#e1edf8");q.addColorStop(1,"#cfe1f1");x.fillStyle=q;x.fillRect(0,0,n,n)}
  else{q=x.createRadialGradient(r,r,r*.35,r,r,r);q.addColorStop(0,"rgba(255,255,255,.32)");q.addColorStop(.72,"rgba(232,243,252,.5)");q.addColorStop(.9,tip===1?"rgba(176,209,238,.72)":"rgba(196,205,240,.7)");q.addColorStop(.97,"rgba(255,255,255,.95)");q.addColorStop(1,"rgba(150,190,225,.75)");x.fillStyle=q;x.fillRect(0,0,n,n);
   x.fillStyle="rgba(255,255,255,.95)";x.beginPath();x.ellipse(r*.62,r*.5,r*.2,r*.11,-.7,0,7);x.fill();x.fillStyle="rgba(255,255,255,.6)";x.beginPath();x.arc(r*1.38,r*1.45,r*.07,0,7);x.fill()}
  return s}
 var S=[doku(0),doku(1),doku(2)],R=Math.random;
 function kur(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;Y=innerHeight;c.width=W*D;c.height=Y*D;B=[];
  var a=Math.max(46,Math.min(78,Math.sqrt(W*Y)/15)),uz=Math.hypot(W,Y)/2,ek=function(x,y,r,s){var u=Math.hypot(x-W/2,y-Y/2)/uz;B.push({x:x,y:y,r:r,s:s,b:.95+u*.75+R()*.22,f:R()*6})};
  for(var y=-a/2,i=0;y<Y+a;y+=a*.8,i++)for(var x=(i%2?-a/2:0);x<W+a;x+=a)ek(x+(R()-.5)*a*.3,y+(R()-.5)*a*.3,a*(.86+R()*.3),0);
  for(var n=W*Y/(a*a)*1.5;n>0;n--)ek(R()*W,R()*Y,a*(.12+Math.pow(R(),2.2)*.62),R()<.5?1:2)}
 function kare(z){if(bitti)return;if(!t0){t0=son=z}t+=Math.min(50,z-son)/1000*hiz;son=z;
  g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,Y);
  for(var i=0,kalan=0;i<B.length;i++){var b=B[i],p=(t-b.b)/.34,o=1,r=b.r*(1+Math.sin(t*2.4+b.f)*.025);if(p>=1)continue;kalan++;
   if(p>0){r*=p<.25?1+p*.35:1.0875*(1-Math.pow((p-.25)/.75,1.6));o=p<.5?1:1-(p-.5)*1.6}
   g.globalAlpha=Math.max(0,o);g.drawImage(S[b.s],b.x-r,b.y-r+(p>0?p*10:0),r*2,r*2)}
  g.globalAlpha=1;k.style.background="none";
  /* logo: ortada belirir, sonra menüdeki yerine gider */
  var e=document.querySelector("header .logo img"),h=e&&e.getBoundingClientRect(),w0=Math.min(300,W*.6),y0=w0*453/560,a=Math.min(1,t/.35),u=Math.max(0,Math.min(1,(t-1.05)/.8));u=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
  var hx=W/2,hy=Y/2,hw=w0;if(h&&h.width){hx+=(h.left+h.width/2-W/2)*u;hy+=(h.top+h.height/2-Y/2)*u;hw+=(h.width-w0)*u}
  l.style.cssText="width:"+w0+"px;height:"+y0+"px;opacity:"+a+";transform:translate("+(hx-w0/2)+"px,"+(hy-y0/2)+"px) scale("+hw/w0*(.94+.06*a)+");transform-origin:50% 50%;--isik:"+(1-u);
  if(kalan||u<1)requestAnimationFrame(kare);else bitir()}
 function bitir(){if(bitti)return;bitti=true;H.classList.remove("kopukte");k.remove();["pointerdown","keydown","wheel"].forEach(function(o){removeEventListener(o,gec)})}
 function gec(){hiz=4}
 ["pointerdown","keydown","wheel"].forEach(function(o){addEventListener(o,gec,{passive:true})});
 kur();addEventListener("resize",function(){if(!bitti)kur()});
 var basla=function(){basla=function(){};requestAnimationFrame(kare)};l.decode?l.decode().then(function(){basla()},function(){basla()}):basla();setTimeout(function(){basla()},700);
 setTimeout(bitir,6000)}
window.kopukOyna=oyna;
var gordu;try{gordu=sessionStorage.getItem("kopuk");if(!her)sessionStorage.setItem("kopuk","1")}catch(e){}
if(matchMedia("(prefers-reduced-motion:reduce)").matches||(!her&&(gordu||location.hash)))return;
oyna()})();
