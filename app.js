(()=>{
const S=window.STORE,$=s=>document.querySelector(s),app=$("#app");
const PAY=window.PAY||{instapay:"",wallet:{}};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cart={};try{cart=JSON.parse(localStorage.getItem("cart")||"{}")}catch(e){}
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const N=n=>Number(n).toLocaleString("ar-EG");
const money=n=>N(n)+" "+S.currency;
const P=id=>S.products.find(p=>p.id===id);
const ok=p=>p.price!=null&&p.inStock!==false;
const pop=(el,peak)=>{if(!reduce&&el.animate)el.animate([{transform:"scale(1)"},{transform:"scale("+peak+")"},{transform:"scale(1)"}],{duration:220,easing:"cubic-bezier(.22,1,.36,1)"})};
let prev=-1;
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const save=()=>{localStorage.setItem("cart",JSON.stringify(cart));const c=count();$("#cnt").textContent=N(c);$("#cnt").hidden=!c;if(prev>=0&&c>prev)pop($("#cnt"),1.35);prev=c};
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;$("#toasts").replaceChildren(t);setTimeout(()=>{t.classList.add("off");setTimeout(()=>t.remove(),200)},1500)}
document.addEventListener("load",e=>{if(e.target.tagName==="IMG")e.target.classList.add("ld")},true);
const settle=r=>(r||document).querySelectorAll("img.fi").forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add("ld")});
const imgs=(p,all)=>{const L=p.images||[];if(!L.length)return `<span>${esc(p.title)}</span>`;return (all?L:[L[0]]).map((x,i)=>`<img class="fi${i===0?" cur":""}" src="images/${esc(x)}" alt="${esc(p.title)}" decoding="async" onload="this.classList.add('ld')" ${all?"":'loading="lazy"'}>`).join("")};
const img=(p,all)=>`<div class="ph">${imgs(p,all)}</div>`;
const price=p=>p.price==null?`<div class="pr na">السعر يُحدد قريباً</div>`:`<div class="pr">${p.oldPrice&&p.oldPrice>p.price?`<s>${money(p.oldPrice)}</s>`:""}${money(p.price)}</div>`;
function add(id,q,btn){const p=P(id);if(!p||!ok(p))return;cart[id]=(cart[id]||0)+(q||1);save();toast("اتضاف للسلة");
 if(btn){if(!btn.dataset.l)btn.dataset.l=btn.textContent;btn.classList.add("ok");btn.textContent="تمت الإضافة";clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.classList.remove("ok");btn.textContent=btn.dataset.l},1000)}
 drawerRefresh()}
let stagger=true;
function card(p,i,st){return `<div class="card${st?" st":""}" style="--i:${Math.min(i,12)}"><a href="#/p/${esc(p.id)}">${img(p)}</a><div class="cb">${p.label?`<span class="lb">${esc(p.label)}</span>`:""}<a class="t" href="#/p/${esc(p.id)}">${esc(p.title)}</a><div class="d">${esc(p.note)}</div>${price(p)}<button class="btn" data-add="${esc(p.id)}" ${ok(p)?"":"disabled"}>${p.inStock===false?"غير متاح حالياً":p.price==null?"قريباً":"أضف للسلة"}</button></div></div>`}
function empty(svg,t,btn){return `<div class="empty"><div class="ic">${svg}</div><p>${t}</p>${btn||""}</div>`}
const IC=d=>`<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#b9b09a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I_CART=IC('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"/>'),I_SEARCH=IC('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),I_BOX=IC('<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>');
function home(cat,q){
 let L=S.products;if(cat)L=L.filter(p=>p.category===cat);
 if(q){const k=q.trim().toLowerCase();L=L.filter(p=>(p.title+" "+p.note+" "+p.category).toLowerCase().includes(k))}
 const h=q?`نتائج البحث عن «${esc(q)}»`:cat?esc(cat):"كل المنتجات";
 const st=stagger&&!reduce&&L.length>0;if(L.length)stagger=false;
 const hero=(!q&&!cat&&S.hero)?`<div class="hero"><h1>${esc(S.hero.title)}</h1><p>${esc(S.hero.sub)}</p></div>`:"";
 app.innerHTML=hero+`<h2>${h} <small style="color:#888;font-weight:400">(${N(L.length)})</small></h2>`+(L.length?`<div class="grid${L.length===6?" six":""}">${L.map((p,i)=>card(p,i,st)).join("")}</div>`:empty(I_SEARCH,"مفيش منتجات مطابقة.",`<a class="btn" href="#/">شوف كل المنتجات</a>`));settle(app)}
let stickyBtn=null;const stickyCheck=()=>{const sb=$("#sbar");if(!stickyBtn){sb.classList.remove("show");return}const s=stickyBtn.getBoundingClientRect().top<0;if(sb.classList.contains("show")!==s){sb.classList.toggle("show",s);sb.setAttribute("aria-hidden",s?"false":"true")}};
function product(id){const p=P(id);if(!p){app.innerHTML=empty(I_BOX,"المنتج ده مش موجود.",`<a class="btn" href="#/">رجوع للمتجر</a>`);return}
 const many=(p.images||[]).length>1;
 const th=many?`<div class="thumbs">${p.images.map((x,i)=>`<img class="${i===0?"cur":""}" src="images/${esc(x)}" data-i="${i}" alt="">`).join("")}</div>`:"";
 const lab=p.inStock===false?"غير متاح حالياً":p.price==null?"السعر يُحدد قريباً":"أضف للسلة";
 app.innerHTML=`<div class="crumb"><a href="#/">الرئيسية</a> › <a href="#/c/${encodeURIComponent(p.category)}">${esc(p.category)}</a></div>
 <div class="pd"><div>${img(p,true)}${th}</div><div class="box">${p.label?`<span class="lb">${esc(p.label)}</span>`:""}<h1>${esc(p.title)}</h1>${price(p)}
 <div class="row"><div class="qty"><button data-q="-1" aria-label="أقل">−</button><span id="qv">١</span><button data-q="1" aria-label="أكثر">+</button></div></div>
 <button class="btn y" id="addp" ${ok(p)?"":"disabled"}>${lab}</button>
 <div class="note">نسخة رقمية (PDF). الملف بيتبعتلك على واتساب بعد تأكيد التحويل.</div><div class="desc">${esc(p.desc)}</div></div></div>`;
 settle(app);
 let q=1;app.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const n=Math.max(1,Math.min(20,q+ +b.dataset.q));if(n===q)return;const up=n>q;q=n;const v=$("#qv");v.textContent=N(q);if(!reduce&&v.animate)v.animate([{opacity:.3,transform:`translateY(${up?6:-6}px)`},{opacity:1,transform:"none"}],{duration:180,easing:"cubic-bezier(.22,1,.36,1)"})});
 $("#addp").onclick=e=>add(id,q,e.currentTarget);
 app.querySelectorAll(".thumbs img").forEach(t=>t.onclick=()=>{app.querySelectorAll(".pd .ph img.fi,.thumbs img").forEach(x=>x.classList.remove("cur"));const i=+t.dataset.i;app.querySelectorAll(".pd .ph img.fi")[i].classList.add("cur");t.classList.add("cur")});
 const sb=$("#sbar");sb.innerHTML=`<div class="sb"><div><div class="t" dir="ltr">${esc(p.title)}</div>${price(p)}</div><button class="btn y" id="sadd" ${ok(p)?"":"disabled"}>${lab}</button></div>`;
 $("#sadd").onclick=e=>add(id,q,e.currentTarget);
 stickyBtn=$("#addp");stickyCheck()}
const lines=()=>Object.keys(cart).map(id=>({p:P(id),q:cart[id]})).filter(x=>x.p&&ok(x.p));
const sub=()=>lines().reduce((a,x)=>a+x.p.price*x.q,0);
const totals=()=>`<div class="sum"><div class="tot"><span>الإجمالي</span><span>${money(sub())}</span></div></div>`;
const items=L=>L.map(({p,q})=>`<div class="ci">${img(p)}<div class="in"><a class="t" href="#/p/${esc(p.id)}">${esc(p.title)}</a>${price(p)}<div class="row" style="margin:6px 0"><div class="qty"><button data-c="${esc(p.id)}" data-d="-1" aria-label="أقل">−</button><span>${N(q)}</span><button data-c="${esc(p.id)}" data-d="1" aria-label="أكثر">+</button></div><button class="rm" data-r="${esc(p.id)}">حذف</button></div></div></div>`).join("");
function cartPage(){const L=lines();
 if(!L.length){app.innerHTML=`<h2>السلة</h2>`+empty(I_CART,"السلة فاضية.",`<a class="btn" href="#/">ابدأ التسوق</a>`);return}
 app.innerHTML=`<h2>السلة</h2><div class="lay"><div class="box">${items(L)}</div><div class="box">${totals()}<a class="btn y" style="display:block;text-align:center;margin-top:10px" href="#/checkout">إتمام الطلب</a><div class="note">هتختار طريقة الدفع في الخطوة الجاية، والملف بيوصلك على واتساب بعد تأكيد التحويل.</div></div></div>`;settle(app)}
const dr=$("#drawer"),ov=$("#ov");
function drawerRefresh(){const L=lines();
 dr.innerHTML=`<div class="dh"><b>السلة</b><button id="dx" aria-label="إغلاق">×</button></div>`+(L.length?`<div class="db">${items(L)}</div><div class="df">${totals()}<a class="btn y" style="display:block;text-align:center;margin-top:10px" href="#/checkout">إتمام الطلب</a></div>`:`<div class="db">${empty(I_CART,"السلة فاضية.",`<button class="btn" id="dgo">ابدأ التسوق</button>`)}</div>`);settle(dr)}
function openDrawer(){$("#toasts").replaceChildren();drawerRefresh();ov.classList.add("on");dr.classList.add("open");dr.setAttribute("aria-hidden","false")}
function closeDrawer(){ov.classList.remove("on");dr.classList.remove("open");dr.setAttribute("aria-hidden","true")}
window.__drawer={open:openDrawer,close:closeDrawer};
$("#cartbtn").onclick=openDrawer;ov.onclick=closeDrawer;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
dr.addEventListener("click",e=>{const t=e.target;if(t.closest("#dx")||t.closest("#dgo")){closeDrawer();if(t.closest("#dgo"))location.hash="#/";return}if(t.closest('a[href^="#/"]'))closeDrawer()});
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-c]");if(c){const id=c.dataset.c;cart[id]=Math.max(1,Math.min(20,cart[id]+ +c.dataset.d));save();drawerRefresh();if(location.hash==="#/cart")cartPage();return}
 const r=e.target.closest("[data-r]");if(r){delete cart[r.dataset.r];save();drawerRefresh();if(location.hash==="#/cart")cartPage();return}
 const b=e.target.closest("[data-add]");if(b)add(b.dataset.add,1,b)});
function checkout(){const L=lines();
 if(!L.length){location.hash="#/cart";return}
 app.innerHTML=`<h2>إتمام الطلب</h2><div class="lay"><form class="box" id="cf" novalidate>
 <label>الاسم</label><input class="f" name="n" autocomplete="name"><div class="err" data-e="n"></div>
 <label>رقم واتساب</label><input class="f" name="p" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX"><div class="err" data-e="p"></div>
 <button class="btn" style="margin-top:14px">متابعة للدفع</button>
 <div class="note">الخطوة الجاية تختار طريقة الدفع. بعد تأكيد التحويل بيتبعتلك ملف الـPDF على واتساب على نفس الرقم.</div></form>
 <div class="box"><b>ملخص الطلب</b>${L.map(({p,q})=>`<div class="itrow"><bdi dir="ltr" class="itt">${esc(p.title)}</bdi><div class="itm"><span>× ${N(q)}</span><b>${money(p.price*q)}</b></div></div>`).join("")}${totals()}</div></div>`;
 $("#cf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),v=k=>(f.get(k)||"").trim(),er={};
  if(v("n").length<3)er.n="اكتب الاسم";
  const ph=v("p").replace(/[\s-]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(ph))er.p="رقم واتساب مصري صحيح (مثال 01012345678)";
  app.querySelectorAll("[data-e]").forEach(d=>{const m=er[d.dataset.e];if(m)d.textContent=m;d.classList.toggle("show",!!m)});
  if(Object.keys(er).length)return;
  const o={id:newId(),ts:Date.now(),sub:sub(),items:L.map(({p,q})=>({id:p.id,title:p.title,q:q,price:p.price})),customer:{name:v("n"),phone:ph}};
  try{localStorage.setItem("order",JSON.stringify(o));const all=JSON.parse(localStorage.getItem("orders")||"[]");all.unshift(o);localStorage.setItem("orders",JSON.stringify(all.slice(0,20)))}catch(e){}
  location.hash="#/pay"}}
const newId=()=>{const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let x="";for(let i=0;i<5;i++)x+=A[Math.floor(Math.random()*A.length)];const d=new Date(),p=n=>String(n).padStart(2,"0");return "HL-"+p(d.getMonth()+1)+p(d.getDate())+"-"+x};
const getOrder=()=>{try{return JSON.parse(localStorage.getItem("order")||"null")}catch(e){return null}};
function waText(o,method,paid){
 const L=["طلب جديد من "+S.name,"رقم الطلب: "+o.id,"",...o.items.map(it=>`• ${N(it.q)} × ${it.title} = ${money(it.price*it.q)}`),"","الإجمالي: "+money(o.sub),"","الاسم: "+o.customer.name,"واتساب: "+o.customer.phone,"","طريقة الدفع: "+method];
 if(paid)L.push("حوّلت المبلغ، وصورة التحويل هبعتها هنا.");
 L.push("","الملف يتبعت على واتساب بعد تأكيد التحويل.");
 return L.join("\n")}
const waHref=(o,m,paid)=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(waText(o,m,paid))}`;
function payPage(){const o=getOrder();
 if(!o||!o.items||!o.items.length){location.hash="#/cart";return}
 const ins=String(PAY.instapay||"").trim(),w=PAY.wallet||{},wnum=String(w.number||"").trim(),wprov=String(w.provider||"").trim(),amt=money(o.sub);
 const insCard=`<div class="pcard"><div class="pch"><span class="pct">إنستابي</span><span class="pcb">تحويل فوري</span></div>
  <p class="pcs">تحويل من تطبيق بنكك أو محفظتك على الرقم ده.</p>
  ${ins?`<div class="pval"><bdi dir="ltr">${esc(ins)}</bdi><button type="button" class="pcopy" data-copy="${esc(ins)}">نسخ</button></div>`:`<div class="pval pending">بيانات الاستلام هتتأكد معاك على واتساب قبل التحويل</div>`}
  <ol class="psteps"><li>افتح تطبيق إنستابي واختار «تحويل».</li>
  ${ins?`<li>اختار <bdi dir="ltr">Payment Address</bdi> واكتب الرقم <bdi dir="ltr">${esc(ins)}</bdi>.</li>`:`<li>هيوصلك رقم الاستلام على واتساب.</li>`}
  <li>حوّل ${amt}، وصوّر شاشة التحويل وابعتها على واتساب مع رقم الطلب.</li>
  <li>بعد تأكيد التحويل بيتبعتلك ملف الـPDF على واتساب.</li></ol>
  <a class="btn w" data-sent target="_blank" rel="noopener" href="${waHref(o,"إنستابي (حوّلت)",true)}">بعّت صورة التحويل على واتساب</a></div>`;
 const walCard=`<div class="pcard"><div class="pch"><span class="pct">${wprov?esc(wprov):"محفظة إلكترونية"}</span></div>
  <p class="pcs">${wprov?"تحويل من تطبيق "+esc(wprov)+" على الرقم ده.":"تحويل من تطبيق محفظتك على الرقم ده."}</p>
  ${wnum?`<div class="pval"><bdi dir="ltr">${esc(wnum)}</bdi><button type="button" class="pcopy" data-copy="${esc(wnum)}">نسخ</button></div>`:`<div class="pval pending">بيانات الاستلام هتتأكد معاك على واتساب قبل التحويل</div>`}
  <ol class="psteps"><li>افتح تطبيق محفظتك واختار «تحويل».</li>
  ${wnum?`<li>اكتب الرقم <bdi dir="ltr">${esc(wnum)}</bdi>.</li>`:`<li>هيوصلك رقم الاستلام على واتساب.</li>`}
  <li>حوّل ${amt}، وصوّر شاشة التحويل وابعتها على واتساب مع رقم الطلب.</li>
  <li>بعد تأكيد التحويل بيتبعتلك ملف الـPDF على واتساب.</li></ol>
  ${wprov||!wnum?"":`<div class="paynote">لو مش متأكد الرقم ده على أنهي محفظة، اسألنا على واتساب قبل ما تحوّل.</div>`}
  <a class="btn w" data-sent target="_blank" rel="noopener" href="${waHref(o,"محفظة إلكترونية (حوّلت)",true)}">بعّت صورة التحويل على واتساب</a></div>`;
 const cardCard=`<div class="pcard off"><div class="pch"><span class="pct">فيزا / ماستركارد</span><span class="pcb soon">قريبًا</span></div>
  <p class="pcs">الدفع بالكارت لسه مش متاح على الموقع.</p><button class="btn" type="button" disabled>قريبًا</button></div>`;
 app.innerHTML=`<h2>إتمام الدفع</h2><div class="lay"><div>
  <div class="box ordbox"><div class="ordhead"><div><div class="ordlbl">رقم الطلب</div><div class="ordid" dir="ltr">${esc(o.id)}</div></div>
  <div class="ordamt"><div class="ordlbl">المطلوب تحويله</div><div class="ordval">${amt}</div></div></div>
  <div class="note">حوّل المبلغ على الرقم اللي تحت، وابعت صورة التحويل على واتساب مع رقم الطلب. بعد تأكيد التحويل بيتبعتلك الملف على واتساب على نفس الرقم اللي كتبته.</div></div>
  ${insCard}${walCard}${cardCard}
  <div class="paynote">مفيش أي بيانات كارت بتتاخد على الموقع، ومفيش تأكيد أوتوماتيك: بنراجع التحويل قبل ما نبعت الملف.</div>
 </div><div class="box"><b>ملخص الطلب</b>${o.items.map(it=>`<div class="itrow"><bdi dir="ltr" class="itt">${esc(it.title)}</bdi><div class="itm"><span>× ${N(it.q)}</span><b>${money(it.price*it.q)}</b></div></div>`).join("")}<div class="sum"><div class="tot"><span>الإجمالي</span><span>${amt}</span></div></div>
  <div class="cust"><div><span>الاسم</span><b>${esc(o.customer.name)}</b></div><div><span>واتساب</span><b dir="ltr">${esc(o.customer.phone)}</b></div></div>
  <a class="rm" href="#/cart">رجوع للسلة</a></div></div>`;
 settle(app);
 app.querySelectorAll("a[data-sent]").forEach(a=>a.addEventListener("click",()=>{setTimeout(()=>{cart={};save();drawerRefresh()},700)}));
 app.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{const v=b.dataset.copy;let done=false;
  try{await navigator.clipboard.writeText(v);done=true}catch(e){}
  if(!done){const t=document.createElement("textarea");t.value=v;t.setAttribute("readonly","");t.style.position="fixed";t.style.top="-1000px";document.body.appendChild(t);t.select();try{done=document.execCommand("copy")}catch(e){}t.remove()}
  b.textContent=done?"تم النسخ":"نسخ";b.classList.toggle("ok",done);if(!done)toast("مش قادر أنسخ تلقائيًا، انسخ الرقم من فوق");clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent="نسخ";b.classList.remove("ok")},1700)})}
function route(){const h=location.hash.slice(2),[a,b]=h.split("/");window.scrollTo(0,0);closeDrawer();
 stickyBtn=null;stickyCheck();
 document.querySelectorAll(".cats a").forEach(x=>x.classList.toggle("on",x.dataset.k===(a==="c"?decodeURIComponent(b):"")));
 if(a==="p")product(b);else if(a==="cart")cartPage();else if(a==="checkout")checkout();else if(a==="pay")payPage();else if(a==="s")home(null,decodeURIComponent(b||""));else if(a==="c")home(decodeURIComponent(b));else home()}
$("#logo").textContent=S.name;$("#ftname").textContent=S.name;document.title=S.name;$("#strip").textContent=S.tagline;
$("#cats").innerHTML=`<a href="#/" data-k="" class="on">الكل</a>`+S.categories.map(c=>`<a href="#/c/${encodeURIComponent(c)}" data-k="${esc(c)}">${esc(c)}</a>`).join("");
$("#sf").onsubmit=e=>{e.preventDefault();const q=$("#q").value.trim();location.hash=q?"#/s/"+encodeURIComponent(q):"#/"};
if(document.querySelector('script[src*="/.netlify/"]'))document.documentElement.classList.add("nfhost");
let tick=false;addEventListener("scroll",()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{$(".top").classList.toggle("sh",scrollY>4);stickyCheck();tick=false})},{passive:true});
window.addEventListener("hashchange",route);save();drawerRefresh();route();
})();
