import sys
s = open("app.js", encoding="utf-8").read()

def rep(o, n, c=1):
    global s
    assert s.count(o) == c, (s.count(o), o[:80])
    s = s.replace(o, n)

rep('const dirX=s=>\' dir="\'+(isAR(s)?"rtl":"ltr")+\'"\';',
    'const dirX=s=>{const a=isAR(s);return \' dir="\'+(a?"rtl":"ltr")+\'" lang="\'+(a?"ar":"en")+\'"\'};')

rep('const setTitle=s=>{document.title=s?s+" | "+storeName():storeName()};',
'''const BASE="https://captain-crescent.github.io/";
const DEFAULT_IMG="images/captain-crescent-set.jpg";
function metaTag(attr,key){let el=document.head.querySelector(`meta[${attr}="${key}"]`);if(!el){el=document.createElement("meta");el.setAttribute(attr,key);document.head.appendChild(el)}return el}
function setMeta(o){o=o||{};const name=storeName();const title=o.title?o.title+" | "+name:name;
 document.title=title;
 const desc=o.desc||tagline();
 const href=o.href||"";
 const url=BASE+href;
 const img=BASE+(o.img||DEFAULT_IMG);
 metaTag("name","description").setAttribute("content",desc);
 metaTag("property","og:type").setAttribute("content","website");
 metaTag("property","og:site_name").setAttribute("content",name);
 metaTag("property","og:title").setAttribute("content",title);
 metaTag("property","og:description").setAttribute("content",desc);
 metaTag("property","og:image").setAttribute("content",img);
 metaTag("property","og:image:alt").setAttribute("content",title);
 metaTag("property","og:url").setAttribute("content",url);
 metaTag("property","og:locale").setAttribute("content",LANG==="ar"?"ar_EG":"en_US");
 metaTag("name","twitter:card").setAttribute("content","summary_large_image");
 metaTag("name","twitter:title").setAttribute("content",title);
 metaTag("name","twitter:description").setAttribute("content",desc);
 metaTag("name","twitter:image").setAttribute("content",img);
 let c=document.head.querySelector('link[rel="canonical"]');
 if(!c){c=document.createElement("link");c.rel="canonical";document.head.appendChild(c)}
 c.href=url}
const setTitle=s=>setMeta({title:s});''')

rep('  waClose:"الملف يبعت على واتساب بعد تأكيد التحويل."\n },',
'''  waClose:"الملف يبعت على واتساب بعد تأكيد التحويل.",
  nfTitle:"الصفحة مش موجودة", nfLine:"اللينك اللي فتحته مش موجود في المتجر. ارجع للرئيسية واختار من الكروت.",
  termsTitle:"الشروط والتوصيل", ftTerms:"الشروط والتوصيل",
  termsLead:"كل كتاب نسخة رقمية PDF بتوصلك على واتساب بعد تأكيد التحويل.",
  termsBody:`<p><b>إيه اللي بتشتريه:</b> نسخة رقمية PDF من الكتاب. مفيش نسخة ورقية ومفيش شحن، والملف بيتبعت على واتساب بعد تأكيد التحويل.</p>
  <p><b>الملف موصلش؟</b> كلّمنا على واتساب على نفس الرقم اللي حوّلت عليه، وابعت رقم الطلب، ونبعته تاني.</p>
  <p><b>الملف غلط أو ناقص؟</b> بنبعته صح على طول، من غير أي فلوس زيادة.</p>
  <p><b>الاسترجاع:</b> بيتقرر حالة بحالة على واتساب، لأن الملف رقمي وبيوصل في نفس اليوم.</p>
  <p><b>تكلم معانا:</b> واتساب <bdi dir="ltr">+${S.whatsapp}</bdi></p>`
 },''')
rep('copyFail:"مش قادر أنسخ تلقائيًا، انسخ الرقم من فوق"', 'copyFail:"مش قادر أنسخ أوتوماتيك، انسخ الرقم من فوق"')

rep('  waClose:"The file is sent on WhatsApp once the transfer is confirmed."\n }};',
'''  waClose:"The file is sent on WhatsApp once the transfer is confirmed.",
  nfTitle:"Page not found", nfLine:"This link is not in the store. Go back to the home page and pick a book.",
  termsTitle:"Terms and delivery", ftTerms:"Terms and delivery",
  termsLead:"Every book is a digital PDF sent on WhatsApp once the transfer is confirmed.",
  termsBody:`<p><b>What you get:</b> a digital PDF of the book. There is no printed copy and no shipping, and the file is sent on WhatsApp once the transfer is confirmed.</p>
  <p><b>File not arrived?</b> Message us on WhatsApp at the same number you transferred to, with the order number, and we send it again.</p>
  <p><b>Wrong or incomplete file?</b> We send the correct one straight away, at no extra cost.</p>
  <p><b>Refunds:</b> decided case by case on WhatsApp, because the file is digital and arrives the same day.</p>
  <p><b>Talk to us:</b> WhatsApp <bdi dir="ltr">+${S.whatsapp}</bdi></p>`
 }};''')

rep('let stickyBtn=null;const stickyCheck=()=>{const sb=$("#sbar");if(!stickyBtn){sb.classList.remove("show");return}const s=stickyBtn.getBoundingClientRect().top<0;if(sb.classList.contains("show")!==s){sb.classList.toggle("show",s);sb.setAttribute("aria-hidden",s?"false":"true")}};',
'''let stickyBtn=null;
const stickyCheck=()=>{const sb=$("#sbar");const root=document.documentElement;
 if(!stickyBtn){sb.classList.remove("show");root.classList.remove("sbaron");return}
 const top=$(".top");const hh=top?top.offsetHeight:0;
 const s=stickyBtn.getBoundingClientRect().top<hh+4;
 if(sb.classList.contains("show")!==s){sb.classList.toggle("show",s);sb.setAttribute("aria-hidden",s?"false":"true");root.classList.toggle("sbaron",s)}};''')

rep('const edTag=it=>it.ed?" ("+edLong(it.ed)+")":"";',
    'const edTag=it=>it.ed?` <span class="edtag">${esc(edLong(it.ed))}</span>`:"";\nconst edTagTxt=it=>it.ed?" ("+edLong(it.ed)+")":"";')
rep('${it.title}${edTag(it)} = ', '${it.title}${edTagTxt(it)} = ')

rep('<div class="itrow"><bdi dir="ltr" class="itt">${esc(pnE(p,ed)+edTag({ed:edOK(p)?ed:null}))}</bdi>',
    '<div class="itrow"><span class="itt"${dirX(pnE(p,ed))}>${esc(pnE(p,ed))}${edTag({ed:edOK(p)?ed:null})}</span>')
rep('<div class="itrow"><bdi dir="ltr" class="itt">${esc(it.title+edTag(it))}</bdi>',
    '<div class="itrow"><span class="itt"${dirX(it.title)}>${esc(it.title)}${edTag(it)}</span>')

rep('?`<div class="age">${esc(p["age_"+ed]||p["age_"+LANG])}</div>`',
    '?`<div class="age"${dirX(p["age_"+ed]||p["age_"+LANG])}>${esc(p["age_"+ed]||p["age_"+LANG])}</div>`')

rep("`<h2>${h} <small", "`<h1 class=\"sec\">${h} <small")
rep("</small></h2>`", "</small></h1>`")
rep('`<h2>${t("cart")}</h2>`+empty(', '`<h1 class="sec">${t("cart")}</h1>`+empty(')
rep('`<h2>${t("cart")}</h2><div class="lay">', '`<h1 class="sec">${t("cart")}</h1><div class="lay">')
rep('`<h2>${t("checkout")}</h2>', '`<h1 class="sec">${t("checkout")}</h1>')
rep('`<h2>${D.payTitle}</h2>', '`<h1 class="sec">${D.payTitle}</h1>')

rep(' setTitle(q?t("searchFor")(q):cat?catName(cat):"");',
''' setMeta({title:q?t("searchFor")(q):cat?catName(cat):"",
  desc:q?t("searchFor")(q):(LANG==="ar"?S.hero.sub_ar:S.hero.sub_en),
  img:(q||cat)?DEFAULT_IMG:(S.products[0]&&S.products[0].images?S.products[0].images[0]:DEFAULT_IMG),
  href:q?"#/s/"+encodeURIComponent(q):cat?"#/c/"+encodeURIComponent(cat):""});''')

rep('function product(id,pe){const p=P(id);if(!p){setTitle(t("missing"));',
    'function product(id,pe){const p=P(id);if(!p){setMeta({title:t("missing"),desc:t("nfLine")});')
rep(' const ed=switchOK(p)?((pe==="ar"||pe==="en")?pe:(ED[p.id]||LANG)):LANG;',
''' if(pe&&!switchOK(p)){location.replace("#/p/"+encodeURIComponent(id));return}
 const ed=switchOK(p)?((pe==="ar"||pe==="en")?pe:(ED[p.id]||LANG)):LANG;''')
rep(' setTitle(pnE(p,ed));\n const list=imgsE(p,ed),many=list.length>1;',
''' const list=imgsE(p,ed),many=list.length>1;
 setMeta({title:pnE(p,ed),desc:noteE(p,ed),img:list[0],href:"#/p/"+p.id+(switchOK(p)?"/"+ed:"")});''')

rep('function cartPage(){const L=lines();setTitle(t("cart"));', 'function cartPage(){const L=lines();setMeta({title:t("cart"),desc:t("cartNote"),href:"#/cart"});')
rep('function checkout(){const L=lines();setTitle(t("checkout"));', 'function checkout(){const L=lines();setMeta({title:t("checkout"),desc:t("checkoutNote"),href:"#/checkout"});')
rep(' setTitle(T[LANG].payTitle);', ' setMeta({title:T[LANG].payTitle,desc:T[LANG].payNote});')

rep('function route(){const h=location.hash.slice(2)',
'''function notFound(){setMeta({title:t("nfTitle"),desc:t("nfLine")});
 app.innerHTML=`<h1 class="sec">${t("nfTitle")}</h1><div class="box"><p class="nfline">${esc(t("nfLine"))}</p><a class="btn" href="#/">${esc(t("backStore"))}</a></div>`}
function termsPage(){setMeta({title:t("termsTitle"),desc:t("termsLead"),href:"#/terms"});
 app.innerHTML=`<h1 class="sec">${t("termsTitle")}</h1><div class="box terms">${t("termsBody")}<a class="btn" href="#/" style="margin-top:14px">${esc(t("backStore"))}</a></div>`}
function route(){const h=location.hash.slice(2)''')
rep('else if(a==="c")home(decodeURIComponent(b));else home()}',
    'else if(a==="c")home(decodeURIComponent(b));else if(a==="terms")termsPage();else if(h==="")home();else notFound()}')

rep('if(ftn)ftn.textContent=t("footer");',
    'if(ftn)ftn.textContent=t("footer");\n const ftl=$("#ftterms");if(ftl)ftl.textContent=t("ftTerms");')

open("app.js", "w", encoding="utf-8").write(s)
print("app.js patched")
