(()=>{
const S=window.STORE,X=window.STORE_EXTRA||{},$=s=>document.querySelector(s),app=$("#app");
const PAY=window.PAY||{instapay:"",wallet:{}};
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
let cart={};try{cart=JSON.parse(localStorage.getItem("cart")||"{}")}catch(e){}

/* ---------- language ---------- */
const pickLang=()=>{let s="";try{s=localStorage.getItem("lang")||""}catch(e){}
 return s==="en"?"en":"ar"};
let LANG=pickLang();
const dig=s=>LANG==="ar"?String(s).replace(/[0-9]/g,d=>"٠١٢٣٤٥٦٧٨٩"[+d]):String(s);
const T={
 ar:{
  langSwitch:"English", langAria:"تغيير اللغة", edAria:"لغة النسخة",
  edReset:"كل الكروت رجعت للنسخة العربية", edShortA:"عربي", edShortE:"إنجليزي", edLongA:"نسخة عربية", edLongE:"نسخة إنجليزية",
  all:"الكل", searchPh:"ابحث عن منتج", searchAria:"بحث", cartAria:"السلة",
  allProducts:"كل المنتجات", bestsellers:"الأكثر بيعاً", bestBadge:"الأكثر بيعاً", moreText:"اقرأ المزيد", lessText:"عرض أقل", searchFor:q=>`نتائج البحث عن «⁨${q}⁩»`,
  noMatch:"مفيش منتجات مطابقة.", browseAll:"شوف كل المنتجات",
  add:"أضف للسلة", added:"اتضاف للسلة", addedDone:"تمت الإضافة",
  notAvailable:"غير متاح حالياً", priceSoon:"السعر يُحدد قريباً", soon:"قريباً",
  missing:"المنتج ده مش موجود.", backStore:"رجوع للمتجر", home:"الرئيسية",
  less:"أقل", more:"أكثر", digitalNote:"نسخة رقمية (PDF). الملف بيتبعتلك على تليجرام أو واتساب بعد تأكيد التحويل.",
  printedNote:"منتج مطبوع. التوصيل بيتفق عليه على تليجرام أو واتساب بعد تأكيد التحويل.", cartNotePrinted:"هتختار طريقة الدفع في الخطوة الجاية، والتوصيل بيتفق عليه على تليجرام أو واتساب بعد تأكيد التحويل.", checkoutNotePrinted:"الخطوة الجاية تختار طريقة الدفع. بعد تأكيد التحويل بيتفق على التوصيل على تليجرام أو واتساب.", payNotePrinted:"حوّل المبلغ على الرقم اللي تحت، وابعت صورة التحويل على تليجرام أو واتساب مع رقم الطلب. بعد تأكيد التحويل بيتفق على التوصيل على تليجرام أو واتساب.", waClosePrinted:"التوصيل بيتفق عليه على تليجرام أو واتساب بعد تأكيد التحويل.",
  cart:"السلة", emptyCart:"السلة فاضية.", startShopping:"ابدأ التسوق",
  checkout:"إتمام الطلب", cartNote:"هتختار طريقة الدفع في الخطوة الجاية، والملف بيوصلك على تليجرام أو واتساب بعد تأكيد التحويل.",
  remove:"حذف", total:"الإجمالي", close:"إغلاق",
  name:"الاسم", waNumber:"رقم الموبايل", continuePay:"متابعة للدفع",
  checkoutNote:"الخطوة الجاية تختار طريقة الدفع. بعد تأكيد التحويل بيتبعتلك ملف الـPDF على تليجرام أو واتساب.",
  orderSummary:"ملخص الطلب", errName:"اكتب الاسم", errPhone:"رقم موبايل مصري صحيح (مثال 01012345678)",
  payTitle:"إتمام الدفع", orderNo:"رقم الطلب", toTransfer:"المطلوب تحويله",
  payNote:"حوّل المبلغ على الرقم اللي تحت، وابعت صورة التحويل على تليجرام أو واتساب مع رقم الطلب. بعد تأكيد التحويل بيتبعتلك الملف على تليجرام أو واتساب.",
  instapay:"إنستاباي", instant:"تحويل فوري", instapaySub:"تحويل من تطبيق بنكك أو محفظتك على الرقم ده.",
  pending:"بيانات الاستلام هتتأكد معاك على تليجرام أو واتساب قبل التحويل",
  copy:"نسخ", copied:"تم النسخ", copyFail:"مش قادر أنسخ أوتوماتيك، انسخ الرقم من فوق",
  stepOpenIns:"افتح تطبيق إنستاباي واختار «تحويل».",
  stepInsAddr:n=>`اختار <bdi dir="ltr">Payment Address</bdi> (عنوان الدفع) واكتب الرقم <bdi dir="ltr">${n}</bdi>.`,
  stepGet:"هيوصلك رقم الاستلام على تليجرام أو واتساب.",
  stepSend:amt=>`حوّل ${amt}، وصوّر شاشة التحويل وابعتها على تليجرام أو واتساب مع رقم الطلب.`,
  stepPdf:"بعد تأكيد التحويل بيتبعتلك ملف الـPDF على تليجرام أو واتساب.",
  sendProof:"بعّت صورة التحويل على تليجرام أو واتساب",
  wallet:"محفظة إلكترونية",
  walletSub:n=>`تحويل من تطبيق ${n} على الرقم ده.`,
  walletSubPlain:"تحويل من تطبيق محفظتك على الرقم ده.",
  stepOpenWal:"افتح تطبيق محفظتك واختار «تحويل».",
  stepNum:n=>`اكتب الرقم <bdi dir="ltr">${n}</bdi>.`,
  walletWarn:"لو مش متأكد الرقم ده على أنهي محفظة، اسألنا على تليجرام أو واتساب قبل ما تحوّل.",
  cardTitle:"فيزا / ماستركارد", cardSoon:"الدفع بالكارت لسه مش متاح على الموقع.",
  payFoot:"مفيش أي بيانات كارت بتتاخد على الموقع، ومفيش تأكيد أوتوماتيك: بنراجع التحويل قبل ما نبعت الملف.",
  backCart:"رجوع للسلة", footer:"الملف بيوصلك على تليجرام أو واتساب بعد تأكيد التحويل",
  followUs:"تابعنا على", fb:"فيسبوك", fbName:"متجر هلال", ig:"انستجرام",
  reqTitleBook:"مش لاقي كتاب؟",
  reqBodyBook:"ابعتلنا اسم الكتاب اللي بتدور عليه. لو قدرنا نجيبه، بنرد عليك بالسعر على تليجرام أو واتساب.",
  reqTitleCustom:"صور وأنشطة لأولادك",
  reqBodyCustom:"بنعمل صور وأنشطة على مقاس ولادك، بنفس ستايل كتاب الأنشطة. قوللنا عايز إيه، وبنرد عليك بالسعر على تليجرام أو واتساب.",
  reqName:"اسمك", reqPhone:"رقم الموبايل", reqNeedBook:"الكتاب اللي بتدور عليه", reqNeedCustom:"عايز إيه",
  reqSend:"ابعت الطلب على تليجرام أو واتساب", reqErrMsg:"اكتب الطلب في سطرين",
  reqSendWa:"ابعت الطلب على واتساب", sendProofWa:"بعّت صورة التحويل على واتساب", orWa:"أو واتساب لو تحب", waBuy:"عايز أشتري: ",
  sendHead:"ابعت الطلب على", paySendHead:"ابعت صورة التحويل على", tg:"تليجرام", wa:"واتساب",
  reqWaTitle:"طلب من", reqWaBook:"مش لاقي كتاب", reqWaCustom:"صور وأنشطة",
  reqWaName:"الاسم: ", reqWaPhone:"موبايل: ", reqWaNeedBook:"الكتاب: ", reqWaNeedCustom:"المطلوب: ",
  offerAfter:d=>`بعد ${d}:`,
  offerLeft:(n,d)=>`فاضل ${n} يوم، وبعد ${d} السعر يبقى`,
  pmInsta:"إنستاباي (حوّلت)", pmWallet:"محفظة إلكترونية (حوّلت)",
  readSample:"اقرأ ٨ صفحات مجانًا", readSampleShort:"اقرأ ٨ صفحات", sampleTitle:"٨ صفحات من الكتاب الأول", sampleHint:"نفس الصفحات اللي في الملف، تقراها هنا من غير تحميل",
  addonTitle:"كمّل طلبك", addonAdd:"أضف", pickGo:"اختار الكتب", pickHint:n=>`اختار ${n} كتب من الخمسة. الاختيار ده هو اللي هيتبعت في الطلب.`, pickNeed:n=>`اختار ${n===2?"كتابين":N(n)+" كتب"}`, saveLine:(n,p,sm,sv,c,raw)=>`${raw===2?"كتابين":n+" "+(raw>=3&&raw<=10?"كتب":"كتاب")} بدل ${sm} — توفير ${sv}\u00A0${c}`,
  waTitle:"طلب جديد من", waOrderNo:"رقم الطلب: ", waTotal:"الإجمالي: ", waName:"الاسم: ",
  waPhone:"موبايل: ", waMethod:"طريقة الدفع: ", waPaid:"حوّلت المبلغ، وصورة التحويل هبعتها هنا.",
  waClose:"الملف يبعت على تليجرام أو واتساب بعد تأكيد التحويل.",
  nfTitle:"الصفحة مش موجودة", nfLine:"اللينك اللي فتحته مش موجود في المتجر. ارجع للرئيسية واختار من الكروت.",
  termsTitle:"الشروط والتوصيل", ftTerms:"الشروط والتوصيل",
  termsLead:"كل كتاب نسخة رقمية PDF بتوصلك على تليجرام أو واتساب بعد تأكيد التحويل.",
  termsBody:()=>`<p><b>إيه اللي بتشتريه:</b> نسخة رقمية PDF من الكتاب. مفيش نسخة ورقية ومفيش شحن، والملف بيتبعت على تليجرام أو واتساب بعد تأكيد التحويل.</p>
  <p><b>الملف موصلش؟</b> كلّمنا على تليجرام أو واتساب وابعت رقم الطلب، ونبعته تاني.</p>
  <p><b>الملف غلط أو ناقص؟</b> بنبعته صح على طول، من غير أي فلوس زيادة.</p>
  <p><b>الاسترجاع:</b> بيتقرر حالة بحالة على تليجرام أو واتساب، لأن الملف رقمي وبيوصل في نفس اليوم.</p>
  <p><b>تكلم معانا:</b> تليجرام <a href="https://t.me/${S.telegram}" target="_blank" rel="noopener" dir="ltr">@${S.telegram}</a> — أو واتساب <a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener" dir="ltr">+${S.whatsapp}</a></p>`
 },
 en:{
  langSwitch:"العربية", langAria:"Change language", edAria:"Edition language",
  edReset:"All cards are back to English", edShortA:"Arabic", edShortE:"English", edLongA:"Arabic edition", edLongE:"English edition",
  all:"All", searchPh:"Search products", searchAria:"Search", cartAria:"Cart",
  allProducts:"All products", bestsellers:"Best sellers", bestBadge:"Best seller", moreText:"Read more", lessText:"Show less", searchFor:q=>`Search results for “⁨${q}⁩”`,
  noMatch:"No matching products.", browseAll:"Browse all products",
  add:"Add to cart", added:"Added to cart", addedDone:"Added",
  notAvailable:"Out of stock", priceSoon:"Price coming soon", soon:"Soon",
  missing:"This product does not exist.", backStore:"Back to the store", home:"Home",
  less:"Fewer", more:"More", digitalNote:"Digital PDF. The file is sent to you on Telegram or WhatsApp once the transfer is confirmed.",
  printedNote:"A printed product. Delivery is agreed on Telegram or WhatsApp once the transfer is confirmed.", cartNotePrinted:"You choose how to pay in the next step, and delivery is agreed on Telegram or WhatsApp once the transfer is confirmed.", checkoutNotePrinted:"Next you choose how to pay. Once the transfer is confirmed, delivery is agreed on Telegram or WhatsApp.", payNotePrinted:"Transfer the amount to the number below, then send the screenshot on Telegram or WhatsApp with the order number. Once the transfer is confirmed, delivery is agreed on Telegram or WhatsApp.", waClosePrinted:"Delivery is agreed on Telegram or WhatsApp once the transfer is confirmed.",
  cart:"Cart", emptyCart:"Your cart is empty.", startShopping:"Start shopping",
  checkout:"Checkout", cartNote:"You choose how to pay in the next step. The file reaches you on Telegram or WhatsApp once the transfer is confirmed.",
  remove:"Remove", total:"Total", close:"Close",
  name:"Name", waNumber:"Mobile number", continuePay:"Continue to payment",
  checkoutNote:"Next you choose how to pay. Once the transfer is confirmed the PDF is sent to you on Telegram or WhatsApp.",
  orderSummary:"Order summary", errName:"Enter your name", errPhone:"A valid Egyptian mobile number (e.g. 01012345678)",
  payTitle:"Payment", orderNo:"Order number", toTransfer:"Amount to transfer",
  payNote:"Transfer the amount to the number below, then send the screenshot on Telegram or WhatsApp with the order number. Once the transfer is confirmed the file is sent to you on Telegram or WhatsApp.",
  instapay:"InstaPay", instant:"Instant transfer", instapaySub:"Transfer from your bank or wallet app to this number.",
  pending:"The receiving details are confirmed with you on Telegram or WhatsApp before you transfer",
  copy:"Copy", copied:"Copied", copyFail:"Could not copy automatically, copy the number above",
  stepOpenIns:"Open InstaPay and choose Transfer.",
  stepInsAddr:n=>`Choose <bdi dir="ltr">Payment Address</bdi> and enter the number <bdi dir="ltr">${n}</bdi>.`,
  stepGet:"You get the receiving number on Telegram or WhatsApp.",
  stepSend:amt=>`Transfer ${amt}, screenshot it and send it on Telegram or WhatsApp with the order number.`,
  stepPdf:"Once the transfer is confirmed the PDF is sent to you on Telegram or WhatsApp.",
  sendProof:"Send the transfer screenshot on Telegram or WhatsApp",
  wallet:"E-wallet",
  walletSub:n=>`Transfer from the ${n} app to this number.`,
  walletSubPlain:"Transfer from your wallet app to this number.",
  stepOpenWal:"Open your wallet app and choose Transfer.",
  stepNum:n=>`Enter the number <bdi dir="ltr">${n}</bdi>.`,
  walletWarn:"If you are not sure which wallet this number belongs to, ask us on Telegram or WhatsApp before transferring.",
  cardTitle:"Visa / Mastercard", cardSoon:"Card payment is not available on the site yet.",
  payFoot:"No card details are taken on this site and nothing is confirmed automatically: we check the transfer before sending the file.",
  backCart:"Back to the cart", footer:"The file reaches you on Telegram or WhatsApp once the transfer is confirmed",
  followUs:"Follow us on", fb:"Facebook", fbName:"Hilal Store", ig:"Instagram",
  reqTitleBook:"Can't find a book?",
  reqBodyBook:"Send us the title you are looking for. If we can get it, we reply with the price on Telegram or WhatsApp.",
  reqTitleCustom:"Pictures and activity pages for your kids",
  reqBodyCustom:"We make pictures and activity pages for your child, in the same style as the activity book. Tell us what you need and we reply with the price on Telegram or WhatsApp.",
  reqName:"Your name", reqPhone:"Mobile number", reqNeedBook:"Which book are you looking for?", reqNeedCustom:"What do you need?",
  reqSend:"Send the request on Telegram or WhatsApp", reqErrMsg:"Write the request in a line or two",
  reqSendWa:"Send the request on WhatsApp", sendProofWa:"Send the transfer screenshot on WhatsApp", orWa:"or WhatsApp if you prefer", waBuy:"I'd like to buy: ",
  sendHead:"Send your order on", paySendHead:"Send the transfer screenshot on", tg:"Telegram", wa:"WhatsApp",
  reqWaTitle:"Request from", reqWaBook:"Can't find a book", reqWaCustom:"Pictures and activity pages",
  reqWaName:"Name: ", reqWaPhone:"Mobile: ", reqWaNeedBook:"Book: ", reqWaNeedCustom:"Needed: ",
  offerAfter:d=>`After ${d}:`,
  offerLeft:(n,d)=>`${n} days left, and after ${d} the price is`,
  pmInsta:"InstaPay (transferred)", pmWallet:"E-wallet (transferred)",
  readSample:"Read 8 pages free", readSampleShort:"Read 8 pages", sampleTitle:"8 pages from Book One", sampleHint:"The same pages as the file, read here, nothing to download",
  addonTitle:"Add to your order", addonAdd:"Add", pickGo:"Choose the books", pickHint:n=>`Choose ${n} of the five. What you choose here is what goes on the order.`, pickNeed:n=>`Choose ${n} books`, saveLine:(n,p,sm,sv,c)=>`${n} books instead of ${sm} — saving ${sv}\u00A0${c}`,
  waTitle:"New order from", waOrderNo:"Order number: ", waTotal:"Total: ", waName:"Name: ",
  waPhone:"Mobile: ", waMethod:"Payment method: ", waPaid:"I have sent the transfer, and I will send the screenshot here.",
  waClose:"The file is sent on Telegram or WhatsApp once the transfer is confirmed.",
  nfTitle:"Page not found", nfLine:"This link is not in the store. Go back to the home page and pick a book.",
  termsTitle:"Terms and delivery", ftTerms:"Terms and delivery",
  termsLead:"Every book is a digital PDF sent on Telegram or WhatsApp once the transfer is confirmed.",
  termsBody:()=>`<p><b>What you get:</b> a digital PDF of the book. There is no printed copy and no shipping, and the file is sent on Telegram or WhatsApp once the transfer is confirmed.</p>
  <p><b>File not arrived?</b> Message us on Telegram or WhatsApp with the order number, and we send it again.</p>
  <p><b>Wrong or incomplete file?</b> We send the correct one straight away, at no extra cost.</p>
  <p><b>Refunds:</b> decided case by case on Telegram or WhatsApp, because the file is digital and arrives the same day.</p>
  <p><b>Talk to us:</b> Telegram <a href="https://t.me/${S.telegram}" target="_blank" rel="noopener" dir="ltr">@${S.telegram}</a> — or WhatsApp <a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener" dir="ltr">+${S.whatsapp}</a></p>`
 }};
const t=k=>{const v=T[LANG][k];return v!==undefined?v:(T.ar[k]!==undefined?T.ar[k]:k)};
Object.assign(T.ar,{trustT:"تشتري وانت مطمّن",trust1:"الملف بيوصلك على تليجرام أو واتساب بعد تأكيد التحويل.",trust2:"لو الملف موصلش، كلّمنا برقم الطلب ونبعته تاني.",trust3:"لو الملف غلط أو ناقص، بنبعت النسخة الصح من غير أي فلوس زيادة.",faqT:"أسئلة بتتكرر",q1:"الملف بيوصل إمتى؟",a1:"بعد تأكيد التحويل مباشرة، على تليجرام أو واتساب.",q2:"لو الملف موصلش أو ناقص؟",a2:"كلّمنا على واتساب أو تليجرام برقم الطلب، ونبعته تاني أو نبعت النسخة الصح.",q3:"بقرأ الكتاب إزاي؟",a3:"ملف PDF يفتح على الموبايل أو التابلت أو الكمبيوتر."});
Object.assign(T.en,{trustT:"Buy with confidence",trust1:"The file arrives on Telegram or WhatsApp once the transfer is confirmed.",trust2:"If it doesn't arrive, message us with the order number and we send it again.",trust3:"If the file is wrong or incomplete, we send the correct one at no extra cost.",faqT:"Common questions",q1:"When does the file arrive?",a1:"Right after the transfer is confirmed, on Telegram or WhatsApp.",q2:"What if it doesn't arrive or is incomplete?",a2:"Message us on WhatsApp or Telegram with the order number and we resend it.",q3:"How do I read the book?",a3:"It's a PDF that opens on your phone, tablet or computer."});
const trustBlock=()=>`<div class="pdtrust"><div class="pdt-h">${t("trustT")}</div><ul class="pdt-l"><li>${t("trust1")}</li><li>${t("trust2")}</li><li>${t("trust3")}</li></ul><div class="pdt-h">${t("faqT")}</div><details class="pdt-q"><summary>${t("q1")}</summary><p>${t("a1")}</p></details><details class="pdt-q"><summary>${t("q2")}</summary><p>${t("a2")}</p></details><details class="pdt-q"><summary>${t("q3")}</summary><p>${t("a3")}</p></details></div>`;
const N=n=>Number(n).toLocaleString(LANG==="ar"?"ar-EG":"en-US");
const money=n=>LANG==="ar"?("\u200F"+N(n)+"\u00A0"+S.currency_ar+".\u200F"):(N(n)+"\u00A0"+S.currency_en);
const PROV={ar:{"فودافون كاش":"فودافون كاش","أورنج كاش":"أورنج كاش","اتصالات كاش":"اتصالات كاش","وي باي":"وي باي"},en:{"فودافون كاش":"Vodafone Cash","أورنج كاش":"Orange Cash","اتصالات كاش":"Etisalat Cash","وي باي":"WE Pay"}};
const pn=p=>p["name_"+LANG]||p.name_ar||p.name_en;
const pnote=p=>p["note_"+LANG]||p.note_ar||"";
const pdesc=p=>p["desc_"+LANG]||p.desc_ar||"";
const plabel=p=>p["label_"+LANG]||p.label_ar||"";
/* editions: a book that has an Arabic cover (images_ar) shows a small AR|EN switch on its card.
   The edition controls the cover, title, note, label and description; the site language controls the UI. */
const edOK=p=>!!(p.images_ar&&p.images_ar.length);   // two editions: image, copy and cart key
const switchOK=p=>edOK(p)&&!p.langSwap;             // shows the per-card switch (the set does not)
/* One rule, both directions: the site language is the default edition of every book. A card's own
   switch overrides that one book, and holds through refresh and back. Changing the site language puts
   every book back on the new language and says so. The pill always shows the card's edition. */
const ED=(()=>{try{return JSON.parse(localStorage.getItem("ed")||"{}")||{}}catch(e){return {}}})();
let CARDV={};   // in-view preview only: the grid always opens in the store language
const saveED=()=>{try{localStorage.setItem("ed",JSON.stringify(ED))}catch(e){}};
const edOf=p=>switchOK(p)&&ED[p.id]?ED[p.id]:LANG;
const pnE=(p,e)=>p["name_"+e]||pn(p);
const noteE=(p,e)=>p["note_"+e]||pnote(p);
const labelE=(p,e)=>p["label_"+e]||plabel(p);
const descE=(p,e)=>p["desc_"+e]||pdesc(p);
const imgsE=(p,e)=>(e==="ar"&&p.images_ar&&p.images_ar.length)?p.images_ar:(p.images||[]);
const ck=(p,e,sel)=>((edOK(p)?p.id+"@"+e:p.id)+(sel&&sel.length?"~"+sel.join(","):""));
const parseKey=k=>{const t=k.split("~"),sel=t[1]?t[1].split(",").filter(Boolean):[],base=t[0],i=base.indexOf("@"),id=i<0?base:base.slice(0,i),e=i<0?null:base.slice(i+1),p=P(id);return {p,k,ed:p?(e&&edOK(p)?e:LANG):null,sel}};
const catName=c=>LANG==="ar"?c:((S.categories_en||[])[(S.categories||[]).indexOf(c)]||c);
const edShort=e=>e==="ar"?t("edShortA"):t("edShortE");
const edLong=e=>e==="ar"?t("edLongA"):t("edLongE");
const BASE="https://captain-crescent.github.io/";
const DEFAULT_IMG="captain-crescent-set.jpg";
function metaTag(attr,key){let el=document.head.querySelector(`meta[${attr}="${key}"]`);if(!el){el=document.createElement("meta");el.setAttribute(attr,key);document.head.appendChild(el)}return el}
function setMeta(o){o=o||{};const name=storeName();const title=o.title?o.title+" | "+name:name;
 document.title=title;
 const desc=o.desc||tagline();
 const href=o.href||"";
 const url=BASE+href;
 const img=BASE+"images/"+(o.img||DEFAULT_IMG);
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
const setTitle=s=>setMeta({title:s});
const storeName=()=>LANG==="ar"?S.name_ar:S.name_en;
const tagline=()=>LANG==="ar"?S.tagline_ar:S.tagline_en;
function applyLang(){
 document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
 document.title=storeName();
 const logo=$("#logo"),ft=$("#ftname"),st=$("#strip"),ls=$("#lang");
 if(logo)logo.textContent=storeName();if(ft)ft.textContent=storeName();
 if(st)st.textContent=tagline();
 if(ls){ls.innerHTML=`<span class="${LANG==="ar"?"on":""}" data-l="ar">العربية</span><i>/</i><span class="${LANG==="en"?"on":""}" data-l="en">English</span>`;
  ls.setAttribute("aria-label",t("langAria"));ls.title=t("langAria")}
 const q=$("#q");if(q){q.placeholder=t("searchPh");q.setAttribute("aria-label",t("searchAria"))}
 const sb=$("#sf button");if(sb)sb.setAttribute("aria-label",t("searchAria"));
 const cb=$("#cartbtn");if(cb)cb.setAttribute("aria-label",t("cartAria"));
 const ftn=$("#ftnote");if(ftn)ftn.textContent=t("footer");
 const ftl=$("#ftterms");if(ftl)ftl.textContent=t("ftTerms");
 socialLinks();
 const drw=$("#drawer");if(drw)drw.setAttribute("aria-label",t("cart"));
 buildCats();
}

/* ---------- social links (footer + terms) ---------- */
const SOCIAL=[{k:"fb",url:"https://www.facebook.com/61566032256105",handle:"",name:{ar:"متجر هلال",en:"Hilal Store"}},
              {k:"ig",url:"https://www.instagram.com/hilalbook.store",handle:"@hilalbook.store"}];
function socialHTML(){
  return `<div class="soc">`+SOCIAL.map(x=>`<a class="sic ${x.k}" href="${x.url}" target="_blank" rel="noopener" aria-label="${t(x.k)} ${x.handle}" title="${t(x.k)} ${x.handle}">${x.k==="fb"?SVG_FB:SVG_IG}<span class="hd" dir="auto">${x.handle||x.name[LANG]}</span></a>`).join("")+`</div>`;
}
function socialLinks(){
  document.querySelectorAll(".sic.fb .hd").forEach(s=>{s.textContent=t("fbName")});
  document.querySelectorAll(".sic.fb").forEach(a=>{const l=t("fb")+" "+t("fbName");a.setAttribute("aria-label",l);a.title=l});
  document.querySelectorAll(".sic.ig").forEach(a=>{const l=t("ig")+" @hilalbook.store";a.setAttribute("aria-label",l);a.title=l});
}
function setLang(l){if(l!==LANG&&(l==="ar"||l==="en")){const had=Object.keys(ED).length;LANG=l;try{localStorage.setItem("lang",l)}catch(e){}for(const k in ED)delete ED[k];saveED();applyLang();route();drawerRefresh();if(had)toast(t("edReset"))}}

/* ---------- helpers ---------- */
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isAR=s=>/[\u0600-\u06FF]/.test(String(s||""));
const dirA=s=>{const a=isAR(s);return ' dir="'+(a?"rtl":"ltr")+'" lang="'+(a?"ar":"en")+'"'};
const dirX=s=>{const a=isAR(s);return ' dir="'+(a?"rtl":"ltr")+'" lang="'+(a?"ar":"en")+'"'};
const descHTML=txt=>esc(txt||"").split("\n").map(l=>l.trim()).filter(Boolean).map(l=>l.startsWith("•")?`<li>${l.replace(/^•\s*/,"")}</li>`:`<p>${l}</p>`).join("").replace(/(?:<li>[\s\S]*?<\/li>)+/g,m=>`<ul>${m}</ul>`);
const P=id=>S.products.find(p=>p.id===id);
const ok=p=>p.price!=null&&p.inStock!==false;
const pop=(el,peak)=>{if(!reduce&&el.animate)el.animate([{transform:"scale(1)"},{transform:"scale("+peak+")"},{transform:"scale(1)"}],{duration:220,easing:"cubic-bezier(.22,1,.36,1)"})};
let prev=-1;
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const save=()=>{localStorage.setItem("cart",JSON.stringify(cart));const c=count();$("#cnt").textContent=N(c);$("#cnt").hidden=!c;if(prev>=0&&c>prev)pop($("#cnt"),1.35);prev=c};
function toast(m){const el=document.createElement("div");el.className="toast";el.textContent=m;$("#toasts").replaceChildren(el);setTimeout(()=>{el.classList.add("off");setTimeout(()=>el.remove(),200)},1500)}
const SZ=all=>all?"(min-width:760px) 480px, 92vw":"(min-width:760px) 240px, 45vw";
const imgs=(p,all,e)=>{const ed=e||LANG,L=imgsE(p,ed);if(!L.length)return `<span>${esc(pnE(p,ed))}</span>`;return (all?L:[L[0]]).map((x,i)=>{const b=esc(String(x).replace(/\.jpe?g$/i,"")),c=i===0?" cur":"",w=(p.webp&&p.webp[x])||[b+"-480.webp",b+"-800.webp"];return `<picture><source type="image/webp" srcset="images/${esc(w[0])} 480w, images/${esc(w[1])} 800w" sizes="${SZ(all)}"><img class="pi${c}" src="images/${esc(x)}" alt="${esc(pnE(p,ed))}" width="${dims(p)[0]}" height="${dims(p)[1]}" decoding="async"${all?"":' loading="lazy"' }></picture>`}).join("")};
const dims=p=>p.ratio?String(p.ratio).split("/"):[900,1163];
const img=(p,all,e)=>`<div class="ph${p.ratio?" fit":""}${all?" pdph":""}">${imgs(p,all,e)}</div>`;
const price=p=>p.price==null?`<div class="pr na">${t("priceSoon")}</div>`:`<div class="pr">${p.oldPrice&&p.oldPrice>p.price?`<s>${money(p.oldPrice)}</s>`:""}${money(p.price)}</div>`;
/* days left until the offer ends, computed from S.offer_iso at render time so the line is right
   tomorrow and the day after, without a build step and without anyone retyping a number. */
const offerDays=()=>{const iso=S.offer_iso;if(!iso)return null;const q=iso.split("-").map(Number);if(q.length!==3||!q[0])return null;
 const end=Date.UTC(q[0],q[1]-1,q[2]);const now=new Date();const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());
 const n=Math.round((end-today)/86400000);return n>0?n:null};
const offerLine=p=>{const after=p.afterPrice;if(!after||after<=p.price)return "";const d=LANG==="ar"?S.offer_ar:S.offer_en;const n=offerDays();
 const lead=n?t("offerLeft")(N(n),d):t("offerAfter")(d);
 return `<div class="ofr"><span class="ofd">${esc(lead)}</span><b class="ofp">${money(after)}</b></div>`};
/* saving line: only on a product that lists its parts (bundleOf). The numbers come from the real
   prices of those parts, so the line can never drift from what the store actually charges. */
const priceOf=id=>{const q=P(id);return q&&q.price!=null?q.price:0};
const bundleSum=(p,sel)=>{const ids=(sel&&sel.length)?sel:(p.bundleOf||[]);return ids.reduce((a,id)=>a+priceOf(id),0)};
const saveLine=(p,sel)=>{if(!X.saving)return "";const ids=(sel&&sel.length)?sel:(p.bundleOf||[]);
 if(!ids.length||!p.price)return "";const sm=bundleSum(p,sel);if(!sm||sm<=p.price)return "";
 const n=ids.length,cur=LANG==="ar"?S.currency_ar:S.currency_en;
 return `<div class="svl">${esc(t("saveLine")(N(n),N(p.price),N(sm),N(sm-p.price),cur,n))}</div>`};
function add(key,q,btn){const {p}=parseKey(key);if(!p||!ok(p))return;cart[key]=(cart[key]||0)+(q||1);save();toast(t("added"));
 if(btn){if(!btn.dataset.l)btn.dataset.l=btn.textContent;btn.classList.add("ok");btn.textContent=t("addedDone");clearTimeout(btn._t);btn._t=setTimeout(()=>{btn.classList.remove("ok");btn.textContent=btn.dataset.l},1000)}
 drawerRefresh();if(location.hash==="#/cart")cartPage();if(addonPick())openDrawer()}
let stagger=true;
const pageE=(p,e)=>p["pages_"+e]||p["pages_"+LANG]||"";
const addLabel=p=>p.inStock===false?t("notAvailable"):p.price==null?t("priceSoon"):t("add");
const edPill=(p,e,tag)=>`<${tag} class="csw"${tag==="button"?` type="button" data-ed="${esc(p.id)}"`:` href="#/p/${esc(p.id)}/${e==="ar"?"en":"ar"}"`} aria-label="${t("edAria")}"><span class="${e==="ar"?"on":""}">عربي</span><i>/</i><span class="${e==="en"?"on":""}">EN</span></${tag}>`;
const SVG_TG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z"/></svg>';
const SVG_WA='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.49-8.42"/></svg>';
const SVG_FB='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.9h-2.33V22c4.78-.76 8.45-4.92 8.45-9.94z"/></svg>';
const SVG_IG='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.8 3.8 0 0 1-1.38-.9 3.8 3.8 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07m0 1.8c-3.15 0-3.5.01-4.73.07-.93.04-1.43.2-1.77.33-.44.17-.76.38-1.09.71-.33.33-.54.65-.71 1.09-.13.34-.29.84-.33 1.77-.06 1.23-.07 1.58-.07 4.73s.01 3.5.07 4.73c.04.93.2 1.43.33 1.77.17.44.38.76.71 1.09.33.33.65.54 1.09.71.34.13.84.29 1.77.33 1.23.06 1.58.07 4.73.07s3.5-.01 4.73-.07c.93-.04 1.43-.2 1.77-.33.44-.17.76-.38 1.09-.71.33-.33.54-.65.71-1.09.13-.34.29-.84.33-1.77.06-1.23.07-1.58.07-4.73s-.01-3.5-.07-4.73c-.04-.93-.2-1.43-.33-1.77a2 2 0 0 0-.71-1.09 2 2 0 0 0-1.09-.71c-.34-.13-.84-.29-1.77-.33-1.23-.06-1.58-.07-4.73-.07m0 3.06a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4m6.36-2.1a1.17 1.17 0 1 1-2.34 0 1.17 1.17 0 0 1 2.34 0"/></svg>';
const SMPIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/></svg>';
function card(p,i,st,eo,flag){const e=eo||((switchOK(p)&&CARDV[p.id])||LANG),h=`#/p/${esc(p.id)}${switchOK(p)?"/"+e:""}`;
 const smp=p.sample?`<button type="button" class="smpl" data-smp="${esc(p.id)}" data-smped="${e}" aria-label="${esc(t("readSample"))}">${SMPIC}${esc(t("readSampleShort"))}</button>`:"";
 return `<div class="card${st?" st":""}" id="c-${esc(p.id)}" style="--i:${Math.min(i,12)}">${flag?`<span class="bst">${esc(flag)}</span>`:""}<div class="cvr"><a href="${h}">${img(p,false,e)}</a>${smp}</div><div class="cb" dir="${LANG==="ar"?"rtl":"ltr"}">${switchOK(p)?edPill(p,e,"button"):""}${labelE(p,e)?`<span class="lb"${dirX(labelE(p,e))}>${esc(labelE(p,e))}</span>`:""}<a class="t" href="${h}"${dirA(pnE(p,e))}>${esc(pnE(p,e))}</a><div class="d"${dirX(noteE(p,e))}>${esc(noteE(p,e))}</div>${pageE(p,e)?`<div class="pgs">${esc(pageE(p,e))}</div>`:""}${offerLine(p)}${saveLine(p)}${price(p)}${p.pick?`<a class="btn" href="${h}">${t("pickGo")}</a>`:`<button class="btn" data-add="${esc(ck(p,e))}" ${ok(p)?"":"disabled"}>${addLabel(p)}</button>`}</div></div>`}
function empty(svg,txt,btn){return `<div class="empty"><div class="ic">${svg}</div><p>${txt}</p>${btn||""}</div>`}
const isLong=s=>String(s||"").split("\n").filter(x=>x.trim()).length>4;
const mockE=(p,e)=>p["mockup_"+e]||p["mockup_"+LANG]||"";
const IC=d=>`<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#b9b09a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const I_CART=IC('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6"/>'),I_SEARCH=IC('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),I_BOX=IC('<path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>');
/* search matches both editions; a hit in only one edition shows that edition */
const hay=(p,e)=>[p["name_"+e],p["note_"+e],p["label_"+e],p["desc_"+e],e==="ar"?p.category:(S.categories_en||[])[(S.categories||[]).indexOf(p.category)]].filter(Boolean).join(" ").toLowerCase();
/* ---- special requests: two forms that send a ready message to the store's Telegram ---- */
const reqText=(kind,n,p,m)=>{const D=T[LANG];
 const L=[D.reqWaTitle+" "+(LANG==="ar"?S.name_ar:S.name_en)+" - "+(kind==="book"?D.reqWaBook:D.reqWaCustom),"",D.reqWaName+n,D.reqWaPhone+p,"",(kind==="book"?D.reqWaNeedBook:D.reqWaNeedCustom)+m];
 return L.join("\n")};
const waLink=text=>`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;
const reqHref=(kind,n,p,m)=>`https://t.me/${S.telegram}?text=${encodeURIComponent(reqText(kind,n,p,m))}`;
const reqHrefWa=(kind,n,p,m)=>waLink(reqText(kind,n,p,m));
const reqCard=kind=>`<section class="req" data-kind="${kind}">
 <h2 class="reqh">${esc(t(kind==="book"?"reqTitleBook":"reqTitleCustom"))}</h2>
 <p class="reqp">${esc(t(kind==="book"?"reqBodyBook":"reqBodyCustom"))}</p>
 <div class="reqf">
  <label for="rn-${kind}">${t("reqName")}</label><input id="rn-${kind}" class="f" data-rf="n" autocomplete="name"><div class="err" data-re="n"></div>
  <label for="rp-${kind}">${t("reqPhone")}</label><input id="rp-${kind}" class="f" data-rf="p" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" dir="ltr"><div class="err" data-re="p"></div>
  <label for="rm-${kind}">${t(kind==="book"?"reqNeedBook":"reqNeedCustom")}</label><textarea id="rm-${kind}" class="f" data-rf="m" rows="3"></textarea><div class="err" data-re="m"></div>
  <div class="sendblock"><div class="sendh">${t("sendHead")}</div><div class="sendrow"><a class="btn sg tg reqsend is-off" aria-disabled="true" href="${reqHref(kind,"","","")}" target="_blank" rel="noopener">${SVG_TG}<span>${t("tg")}</span></a><a class="btn sg wa reqsendwa is-off" aria-disabled="true" href="${reqHrefWa(kind,"","","")}" target="_blank" rel="noopener">${SVG_WA}<span>${t("wa")}</span></a></div></div>
 </div></section>`;
const reqVals=sec=>{const g=k=>{const el=sec.querySelector('[data-rf="'+k+'"]');return el?el.value.trim():""};return {n:g("n"),p:g("p"),m:g("m")}};
const reqProblem=({n,p,m})=>{const e={};
 if(n.length<2)e.n=t("errName");
 const ph=p.replace(/[\s-]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
 if(!/^(\+?20|0)?1[0125]\d{8}$/.test(ph))e.p=t("errPhone");
 if(m.length<3)e.m=t("reqErrMsg");
 return e};
const reqErr=(sec,bad)=>{let any=false;sec.querySelectorAll(".err[data-re]").forEach(d=>{const msg=bad[d.dataset.re]||"";d.textContent=msg;d.classList.toggle("show",!!msg);if(msg)any=true});return any};
function home(cat,q){
 let L=S.products;
 if(cat)L=L.filter(p=>p.category===cat);
 if(q){const k=q.trim().toLowerCase();L=L.filter(p=>hay(p,"ar").includes(k)||hay(p,"en").includes(k))}
 const h=q?t("searchFor")(esc(q)):cat?esc(catName(cat)):t("allProducts");
 const st=stagger&&!reduce&&L.length>0;if(L.length)stagger=false;
 const hero=(!q&&!cat&&S.hero)?`<div class="hero"><h1>${esc(LANG==="ar"?S.hero.title_ar:S.hero.title_en)}</h1><p>${esc(LANG==="ar"?S.hero.sub_ar:S.hero.sub_en)}</p></div>`:"";
 setMeta({title:q?t("searchFor")(q):cat?catName(cat):"",
  desc:q?t("searchFor")(q):(LANG==="ar"?S.hero.sub_ar:S.hero.sub_en),
  img:(q||cat)?DEFAULT_IMG:(S.products[0]&&S.products[0].images?S.products[0].images[0]:DEFAULT_IMG),
  href:q?"#/s/"+encodeURIComponent(q):cat?"#/c/"+encodeURIComponent(cat):""});
 const best=(!q&&!cat)?S.products.filter(p=>p.best).sort((a,b)=>a.best-b.best):[];
 const bestBlock=best.length?`<section class="bsec"><h2 class="sec bh">${t("bestsellers")}</h2><div class="grid">${best.map((p,i)=>card(p,i,false,null,t("bestBadge"))).join("")}</div></section>`:"";
 app.innerHTML=hero+bestBlock+`<h1 class="sec${bestBlock?" allh":""}">${h} <small style="color:#888;font-weight:400">(${N(L.length)})</small></h1>`+(L.length?`<div class="grid${L.length===6?" six":""}">${L.map((p,i)=>card(p,i,st)).join("")}</div>`:empty(I_SEARCH,t("noMatch"),`<a class="btn" href="#/">${t("browseAll")}</a>`))+((!q&&!cat)?`<div class="reqs">${reqCard("book")}${reqCard("custom")}</div>`:"");}
/* add-on: one suggestion, offered once. It appears only while the cart holds a single line, so it
   cannot turn into a chain of upsells, and it is always the book's own price, never a special one. */
const addonPick=()=>{if(!X.addon)return null;const L=lines();if(L.length!==1||L[0].q>1)return null;
 const inC=new Set(L.map(x=>x.p.id)),c=S.products.filter(p=>ok(p)&&!p.pick&&!inC.has(p.id));
 if(!c.length)return null;c.sort((a,b)=>a.price-b.price);return c[0]};
const addonBlock=()=>{const p=addonPick();if(!p)return "";const e=edOf(p);
 return `<div class="adn"><div class="adnh">${t("addonTitle")}</div><div class="adnr">${img(p,false,e)}<div class="adni"><a class="t" href="#/p/${esc(p.id)}"${dirA(pnE(p,e))}>${esc(pnE(p,e))}</a><div class="pr">${money(p.price)}</div></div><button type="button" class="btn y adnb" data-add="${esc(ck(p,e))}">${t("addonAdd")}</button></div></div>`};
let stickyBtn=null;
const stickyCheck=()=>{const sb=$("#sbar");const root=document.documentElement;
 if(!stickyBtn){sb.classList.remove("show");root.classList.remove("sbaron");return}
 const top=$(".top");const hh=top?top.offsetHeight:0;
 const rb=stickyBtn.getBoundingClientRect();const s=rb.top<hh+4||(innerWidth<760&&rb.bottom>innerHeight-8);
 if(sb.classList.contains("show")!==s){sb.classList.toggle("show",s);sb.setAttribute("aria-hidden",s?"false":"true");root.classList.toggle("sbaron",s)}};
/* free sample: the approved pages, rendered as images and read inside the page. No PDF, no download. */
function sampleOverlay(p,ed){
 const n=p.sample,key=p.sampleKey||p.id,dir=ed==="ar"?"rtl":"ltr";
 const pages=Array.from({length:n},(_,i)=>`<img loading="lazy" decoding="async" src="images/sample/${esc(key)}-${ed}-${i+1}.webp" alt="" width="760" height="984">`).join("");
 return `<div class="smp" id="smp" aria-hidden="true"><div class="smpw" role="dialog" aria-modal="true" aria-label="${esc(t("sampleTitle"))}">
 <div class="smpbar"><b>${esc(t("sampleTitle"))}</b><button type="button" id="smpc" aria-label="${esc(t("close"))}">×</button></div>
 <div class="smpages" dir="${dir}">${pages}</div></div></div>`}
function sampleOpen(smp){smp.classList.add("on");smp.setAttribute("aria-hidden","false");document.documentElement.classList.add("lock")}
function sampleClose(smp){smp.classList.remove("on");smp.setAttribute("aria-hidden","true");document.documentElement.classList.remove("lock")}
/* the same reader serves the product page and the card: one overlay, one set of pages */
function wireSample(root){const smp=root.querySelector("#smp");if(!smp)return;
 const btn=root.querySelector("#smpb");if(btn)btn.onclick=()=>sampleOpen(smp);
 const c=smp.querySelector("#smpc");if(c)c.onclick=()=>sampleClose(smp);
 smp.onclick=e=>{if(e.target===smp)sampleClose(smp)}}
function product(id,pe){const p=P(id);if(!p){setMeta({title:t("missing"),desc:t("nfLine")});app.innerHTML=empty(I_BOX,t("missing"),`<a class="btn" href="#/">${t("backStore")}</a>`);return}
 if(pe&&!switchOK(p)){location.replace("#/p/"+encodeURIComponent(id));return}
 const ed=switchOK(p)?((pe==="ar"||pe==="en")?pe:(ED[p.id]||LANG)):LANG;
 if(switchOK(p)&&(pe==="ar"||pe==="en")&&ED[p.id]!==pe){ED[p.id]=pe;saveED()}
 const list=imgsE(p,ed),many=list.length>1;
 setMeta({title:pnE(p,ed),desc:noteE(p,ed),img:list[0],href:"#/p/"+p.id+(switchOK(p)?"/"+ed:"")});
 const th=many?`<div class="thumbs">${list.map((x,i)=>`<img class="${i===0?"cur":""}" src="images/${esc(x)}" data-i="${i}" alt="">`).join("")}</div>`:"";
 const lab=addLabel(p);
 app.innerHTML=`<div class="crumb"><a href="#/">${t("home")}</a> › <a href="#/c/${encodeURIComponent(p.category)}">${esc(catName(p.category))}</a></div>
 <div class="pd"><div class="pdw">${img(p,true,ed)}${th}${mockE(p,ed)?`<div class="mkc"${dirX(mockE(p,ed))}>${esc(mockE(p,ed))}</div>`:""}</div><div class="box">${switchOK(p)?edPill(p,ed,"a"):""}${labelE(p,ed)?`<span class="lb"${dirX(labelE(p,ed))}>${esc(labelE(p,ed))}</span>`:""}<h1 dir="${ed==="ar"?"rtl":"ltr"}" lang="${ed}">${esc(pnE(p,ed))}</h1>${(p["age_"+ed]||p["age_"+LANG])?`<div class="age"${dirX(p["age_"+ed]||p["age_"+LANG])}>${esc(p["age_"+ed]||p["age_"+LANG])}</div>`:""}<div class="note">${p.digital===false?t("printedNote"):t("digitalNote")}${p.digital===false?"":` <a class="wanote" href="${waLink(t("waBuy")+pnE(p,ed))}" target="_blank" rel="noopener">${t("orWa")}</a>`}</div><div class="dwrap${isLong(descE(p,ed))?" cut":""}" id="dw"><div class="desc"${dirX(descE(p,ed))}>${descHTML(descE(p,ed))}</div>${isLong(descE(p,ed))?`<button type="button" class="dmore" id="dm">${t("moreText")}</button>`:""}</div>${offerLine(p)}<span id="svl">${saveLine(p)}</span>${price(p)}
 ${p.pick?`<div class="pick" id="pk"><div class="pkh">${esc(t("pickHint")(N(p.pick)))}</div>${(p.pickFrom||[]).map(id=>{const q=P(id);return q?`<label class="pkr"><input type="checkbox" value="${esc(id)}"><span class="pkn"${dirA(pnE(q,LANG))}>${esc(pnE(q,LANG))}</span><span class="pkp">${money(q.price)}</span></label>`:""}).join("")}</div>`:""}
 <div class="row"><div class="qty"><button data-q="-1" aria-label="${t("less")}">−</button><span id="qv">${N(1)}</span><button data-q="1" aria-label="${t("more")}">+</button></div></div>
 <button class="btn y" id="addp" ${ok(p)?"":"disabled"}>${lab}</button>${trustBlock()}
 ${p.sample?`<button type="button" class="btn smpb" id="smpb">${t("readSample")}</button><div class="smpn">${t("sampleHint")}</div>`:""}
 </div></div>`+ (p.sample?sampleOverlay(p,ed):"");
 let q=1;app.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const n=Math.max(1,Math.min(20,q+ +b.dataset.q));if(n===q)return;const up=n>q;q=n;const v=$("#qv");v.textContent=N(q);if(!reduce&&v.animate)v.animate([{opacity:.3,transform:`translateY(${up?6:-6}px)`},{opacity:1,transform:"none"}],{duration:180,easing:"cubic-bezier(.22,1,.36,1)"})});
 let picked=()=>[];
 if(p.pick){const boxes=[...app.querySelectorAll("#pk input")];
  picked=()=>boxes.filter(b=>b.checked).map(b=>b.value);
  const sync=()=>{const n=picked().length,lbl=n===p.pick?lab:t("pickNeed")(p.pick);
   ["#addp","#sadd"].forEach(s=>{const b=$(s);if(b){b.textContent=lbl;b.disabled=n!==p.pick}});
   boxes.forEach(b=>{b.disabled=!b.checked&&n>=p.pick});
   const sv=$("#svl");if(sv)sv.innerHTML=n?saveLine(p,picked()):""};
  boxes.forEach(b=>b.onchange=sync);sync()}
 $("#addp").onclick=ev=>add(ck(p,ed,p.pick?picked():null),q,ev.currentTarget);
 wireSample(app);
 app.querySelectorAll(".thumbs img").forEach(x=>x.onclick=()=>{app.querySelectorAll(".pd .ph img.pi,.thumbs img").forEach(y=>y.classList.remove("cur"));const i=+x.dataset.i;app.querySelectorAll(".pd .ph img.pi")[i].classList.add("cur");x.classList.add("cur")});
 const sb=$("#sbar");sb.innerHTML=`<div class="sb"><div><div class="t"${dirX(pnE(p,ed))}>${esc(pnE(p,ed))}</div>${price(p)}</div><button class="btn y" id="sadd" ${ok(p)?"":"disabled"}>${lab}</button></div>`;
 $("#sadd").onclick=ev=>add(ck(p,ed,p.pick?picked():null),q,ev.currentTarget);
 stickyBtn=$("#addp");stickyCheck()}
const lines=()=>Object.keys(cart).map(k=>{const {p,ed,sel}=parseKey(k);return {k,p,ed,q:cart[k],sel}}).filter(x=>x.p&&ok(x.p));
const selNames=(p,sel)=>(sel||[]).map(id=>{const q=P(id);return q?pnE(q,LANG):""}).filter(Boolean).join(" + ");
const titleOf=(p,ed,sel)=>pnE(p,ed)+(sel&&sel.length?" — "+selNames(p,sel):"");
const sub=()=>lines().reduce((a,x)=>a+x.p.price*x.q,0);
const totals=()=>`<div class="sum"><div class="tot"><span>${t("total")}</span><span>${money(sub())}</span></div></div>`;
const edTag=it=>it.ed?` <span class="edtag">${esc(edLong(it.ed))}</span>`:"";
const edTagTxt=it=>it.ed?" ("+edLong(it.ed)+")":"";
const items=L=>L.map(({k,p,ed,q,sel})=>`<div class="ci">${img(p,false,ed)}<div class="in"><div class="tt">${edOK(p)?`<span class="edtag">${edShort(ed)}</span>`:""}<a class="t" href="#/p/${esc(p.id)}${edOK(p)?"/"+ed:""}"${dirA(pnE(p,ed))}>${esc(pnE(p,ed))}</a>${sel&&sel.length?`<div class="sel"${dirA(selNames(p,sel))}>${esc(selNames(p,sel))}</div>`:""}</div>${price(p)}<div class="row" style="margin:6px 0"><div class="qty"><button data-c="${esc(k)}" data-d="-1" aria-label="${t("less")}">−</button><span>${N(q)}</span><button data-c="${esc(k)}" data-d="1" aria-label="${t("more")}">+</button></div><button class="rm" data-r="${esc(k)}">${t("remove")}</button></div></div></div>`).join("");
function cartPage(){const L=lines();const prn=L.some(x=>x.p&&x.p.digital===false);setMeta({title:t("cart"),desc:t(prn?"cartNotePrinted":"cartNote"),href:"#/cart"});
 if(!L.length){app.innerHTML=`<h1 class="sec">${t("cart")}</h1>`+empty(I_CART,t("emptyCart"),`<a class="btn" href="#/">${t("startShopping")}</a>`);return}
 app.innerHTML=`<h1 class="sec">${t("cart")}</h1><div class="lay"><div class="box">${items(L)}${addonBlock()}</div><div class="box">${totals()}<a class="btn y" style="display:block;text-align:center;margin-top:10px" href="#/checkout">${t("checkout")}</a><div class="note">${t(prn?"cartNotePrinted":"cartNote")}</div></div></div>`;}
const dr=$("#drawer"),ov=$("#ov");
function drawerRefresh(){const L=lines();
 dr.innerHTML=`<div class="dh"><b>${t("cart")}</b><button id="dx" aria-label="${t("close")}">×</button></div>`+(L.length?`<div class="db">${items(L)}${addonBlock()}</div><div class="df">${totals()}<a class="btn y" style="display:block;text-align:center;margin-top:10px" href="#/checkout">${t("checkout")}</a></div>`:`<div class="db">${empty(I_CART,t("emptyCart"),`<button class="btn" id="dgo">${t("startShopping")}</button>`)}</div>`);}
function openDrawer(){$("#toasts").replaceChildren();drawerRefresh();ov.classList.add("on");dr.classList.add("open");dr.setAttribute("aria-hidden","false")}
function closeDrawer(){ov.classList.remove("on");dr.classList.remove("open");dr.setAttribute("aria-hidden","true")}
window.__drawer={open:openDrawer,close:closeDrawer};
$("#cartbtn").onclick=openDrawer;ov.onclick=closeDrawer;
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;const s=document.getElementById("smp");if(s&&s.classList.contains("on"))sampleClose(s)});
dr.addEventListener("click",e=>{const x=e.target;if(x.closest("#dx")||x.closest("#dgo")){closeDrawer();if(x.closest("#dgo"))location.hash="#/";return}if(x.closest('a[href^="#/"]'))closeDrawer()});
document.addEventListener("click",e=>{
 const dm=e.target.closest("#dm");if(dm){const w=document.getElementById("dw");if(w){const open=w.classList.toggle("open");dm.textContent=open?t("lessText"):t("moreText")}return}
 const c=e.target.closest("[data-c]");if(c){const id=c.dataset.c;cart[id]=Math.max(1,Math.min(20,cart[id]+ +c.dataset.d));save();drawerRefresh();if(location.hash==="#/cart")cartPage();return}
 const r=e.target.closest("[data-r]");if(r){delete cart[r.dataset.r];save();drawerRefresh();if(location.hash==="#/cart")cartPage();return}
 const b=e.target.closest("[data-add]");if(b)add(b.dataset.add,1,b);
 const sb=e.target.closest("[data-smp]");if(sb){e.preventDefault();e.stopPropagation();const p=P(sb.dataset.smp);if(!p||!p.sample)return;
  const k=p.id+"@"+(sb.dataset.smped||LANG);let smp=document.getElementById("smp");
  if(smp&&smp.dataset.k!==k){smp.remove();smp=null}
  if(!smp){document.body.insertAdjacentHTML("beforeend",sampleOverlay(p,sb.dataset.smped||LANG));smp=document.getElementById("smp");smp.dataset.k=k;wireSample(document.body)}
  sampleOpen(smp);return}
 const sw=e.target.closest("[data-ed]");if(sw){e.preventDefault();const pid=sw.dataset.ed,p=P(pid);if(p&&edOK(p)){const nx=(CARDV[pid]||LANG)==="ar"?"en":"ar";CARDV[pid]=nx;ED[pid]=nx;saveED();const node=document.getElementById("c-"+pid);if(node)node.outerHTML=card(p,+(node.style.getPropertyValue("--i")||0),false)}return}
 const lg=e.target.closest("[data-l]");if(lg){e.preventDefault();setLang(lg.dataset.l);return}
 const lgb=e.target.closest("#lang");if(lgb){e.preventDefault();setLang(LANG==="ar"?"en":"ar")}});
document.addEventListener("input",e=>{const sec=e.target.closest(".req");if(!sec)return;
 const v=reqVals(sec),a=sec.querySelector(".reqsend"),b=sec.querySelector(".reqsendwa");
 if(a)a.href=reqHref(sec.dataset.kind,v.n,v.p,v.m);if(b)b.href=reqHrefWa(sec.dataset.kind,v.n,v.p,v.m);
 const off=Object.keys(reqProblem(v)).length>0;
 [a,b].forEach(x=>{if(!x)return;x.classList.toggle("is-off",off);x.setAttribute("aria-disabled",off?"true":"false")});
 const k=e.target.dataset.rf,er=k?sec.querySelector('.err[data-re="'+k+'"]'):null;if(er){er.classList.remove("show");er.textContent=""}});
document.addEventListener("click",e=>{const a=e.target.closest(".reqsend,.reqsendwa");if(!a)return;const sec=a.closest(".req");if(!sec)return;
 const v=reqVals(sec);
 const bad=reqErr(sec,reqProblem(v));if(bad||a.getAttribute("aria-disabled")==="true"){e.preventDefault();return}
 a.href=a.classList.contains("reqsendwa")?reqHrefWa(sec.dataset.kind,v.n,v.p,v.m):reqHref(sec.dataset.kind,v.n,v.p,v.m)});
function checkout(){const L=lines();const prn=L.some(x=>x.p&&x.p.digital===false);setMeta({title:t("checkout"),desc:t(prn?"checkoutNotePrinted":"checkoutNote"),href:"#/checkout"});
 if(!L.length){location.hash="#/cart";return}
 app.innerHTML=`<h1 class="sec">${t("checkout")}</h1><div class="lay"><form class="box" id="cf" novalidate>
 <label>${t("name")}</label><input class="f" name="n" autocomplete="name"><div class="err" data-e="n"></div>
 <label>${t("waNumber")}</label><input class="f" name="p" inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" dir="ltr"><div class="err" data-e="p"></div>
 <button class="btn" style="margin-top:14px">${t("continuePay")}</button>
 <div class="note">${t(prn?"checkoutNotePrinted":"checkoutNote")}</div></form>
 <div class="box"><b>${t("orderSummary")}</b>${L.map(({p,ed,q,sel})=>`<div class="itrow"><span class="itt"${dirX(pnE(p,ed))}>${esc(titleOf(p,ed,sel))}${edTag({ed:edOK(p)?ed:null})}</span><div class="itm"><span>× ${N(q)}</span><b>${money(p.price*q)}</b></div></div>`).join("")}${totals()}</div></div>`;
 $("#cf").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),v=k=>(f.get(k)||"").trim(),er={};
  if(v("n").length<3)er.n=t("errName");
  const ph=v("p").replace(/[\s-]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(ph))er.p=t("errPhone");
  app.querySelectorAll("[data-e]").forEach(d=>{const m=er[d.dataset.e];if(m)d.textContent=m;d.classList.toggle("show",!!m)});
  if(Object.keys(er).length)return;
  const o={id:newId(),ts:Date.now(),sub:sub(),lang:LANG,items:L.map(({p,ed,q,sel})=>({id:p.id,ed:edOK(p)?ed:null,title:titleOf(p,ed,sel),sel:sel&&sel.length?sel:null,q:q,price:p.price})),customer:{name:v("n"),phone:ph}};
  try{localStorage.setItem("order",JSON.stringify(o));const all=JSON.parse(localStorage.getItem("orders")||"[]");all.unshift(o);localStorage.setItem("orders",JSON.stringify(all.slice(0,20)))}catch(e){}
  cart={};save();drawerRefresh();
  location.hash="#/pay"}}
const newId=()=>{const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let x="";for(let i=0;i<5;i++)x+=A[Math.floor(Math.random()*A.length)];const d=new Date(),p=n=>String(n).padStart(2,"0");return "HL-"+p(d.getMonth()+1)+p(d.getDate())+"-"+x};
const getOrder=()=>{try{return JSON.parse(localStorage.getItem("order")||"null")}catch(e){return null}};
const oLang=o=>(o&&o.lang==="en")?"en":"ar";
function waText(o,method,paid){
 const D=T[oLang(o)],numIn=n=>Number(n).toLocaleString(oLang(o)==="ar"?"ar-EG":"en-US"),moneyIn=n=>numIn(n)+" "+(oLang(o)==="ar"?S.currency_ar:S.currency_en);
 const prn=o.items.some(it=>{const q=P(it.id);return q&&q.digital===false});
const L=[D.waTitle+" "+(oLang(o)==="ar"?S.name_ar:S.name_en),D.waOrderNo+o.id,"",...o.items.map(it=>`• ${numIn(it.q)} × ${it.title}${edTagTxt(it)} = ${moneyIn(it.price*it.q)}`),"",D.waTotal+moneyIn(o.sub),"",D.waName+o.customer.name,D.waPhone+o.customer.phone,"",D.waMethod+method];
 if(paid)L.push(D.waPaid);
 L.push("",prn?D.waClosePrinted:D.waClose);
 return L.join("\n")}
const waHref=(o,m,paid)=>`https://t.me/${S.telegram}?text=${encodeURIComponent(waText(o,m,paid))}`;
const waHrefWa=(o,m,paid)=>waLink(waText(o,m,paid));
function payPage(){const o=getOrder();
 if(!o||!o.items||!o.items.length){location.hash="#/cart";return}
 if(o.lang!==LANG){o.lang=LANG;try{localStorage.setItem("order",JSON.stringify(o))}catch(e){}}
 setMeta({title:T[LANG].payTitle,desc:T[LANG].payNote});
 const D=T[oLang(o)],numIn=n=>Number(n).toLocaleString(oLang(o)==="ar"?"ar-EG":"en-US"),moneyIn=n=>numIn(n)+" "+(oLang(o)==="ar"?S.currency_ar:S.currency_en);
 const payPrn=o.items.some(it=>{const q=P(it.id);return q&&q.digital===false});
 const ins=String(PAY.instapay||"").trim(),w=PAY.wallet||{},wnum=String(w.number||"").trim(),wprovRaw=String(w.provider||"").trim(),wprov=wprovRaw?((PROV[oLang(o)]||{})[wprovRaw]||wprovRaw):"",amt=moneyIn(o.sub);
 const insCard=`<div class="pcard"><div class="pch"><span class="pct">${D.instapay}</span><span class="pcb">${D.instant}</span></div>
  <p class="pcs">${D.instapaySub}</p>
  ${ins?`<div class="pval"><bdi dir="ltr">${esc(ins)}</bdi><button type="button" class="pcopy" data-copy="${esc(ins)}">${D.copy}</button></div>`:`<div class="pval pending">${D.pending}</div>`}
  <ol class="psteps"><li>${D.stepOpenIns}</li>
  ${ins?`<li>${D.stepInsAddr(esc(ins))}</li>`:`<li>${D.stepGet}</li>`}
  <li>${D.stepSend(amt)}</li>
  <li>${D.stepPdf}</li></ol>
  <div class="sendblock"><div class="sendh">${D.paySendHead}</div><div class="sendrow"><a class="btn sg tg" data-sent target="_blank" rel="noopener" href="${waHref(o,D.pmInsta,true)}">${SVG_TG}<span>${D.tg}</span></a><a class="btn sg wa" data-sentwa target="_blank" rel="noopener" href="${waHrefWa(o,D.pmInsta,true)}">${SVG_WA}<span>${D.wa}</span></a></div></div></div>`;
 const walCard=`<div class="pcard"><div class="pch"><span class="pct">${wprov?esc(wprov):D.wallet}</span></div>
  <p class="pcs">${wprov?D.walletSub(esc(wprov)):D.walletSubPlain}</p>
  ${wnum?`<div class="pval"><bdi dir="ltr">${esc(wnum)}</bdi><button type="button" class="pcopy" data-copy="${esc(wnum)}">${D.copy}</button></div>`:`<div class="pval pending">${D.pending}</div>`}
  <ol class="psteps"><li>${D.stepOpenWal}</li>
  ${wnum?`<li>${D.stepNum(esc(wnum))}</li>`:`<li>${D.stepGet}</li>`}
  <li>${D.stepSend(amt)}</li>
  <li>${D.stepPdf}</li></ol>
  ${wprov||!wnum?"":`<div class="paynote">${D.walletWarn}</div>`}
  <div class="sendblock"><div class="sendh">${D.paySendHead}</div><div class="sendrow"><a class="btn sg tg" data-sent target="_blank" rel="noopener" href="${waHref(o,D.pmWallet,true)}">${SVG_TG}<span>${D.tg}</span></a><a class="btn sg wa" data-sentwa target="_blank" rel="noopener" href="${waHrefWa(o,D.pmWallet,true)}">${SVG_WA}<span>${D.wa}</span></a></div></div></div>`;
 const cardCard=`<div class="pcard off"><div class="pch"><span class="pct">${D.cardTitle}</span><span class="pcb soon">${D.soon}</span></div>
  <p class="pcs">${D.cardSoon}</p><button class="btn" type="button" disabled>${D.soon}</button></div>`;
 app.innerHTML=`<h1 class="sec">${D.payTitle}</h1><div class="lay"><div>
  <div class="box ordbox"><div class="ordhead"><div><div class="ordlbl">${D.orderNo}</div><div class="ordid" dir="ltr">${esc(o.id)}</div></div>
  <div class="ordamt"><div class="ordlbl">${D.toTransfer}</div><div class="ordval">${amt}</div></div></div>
  <div class="note">${payPrn?D.payNotePrinted:D.payNote}</div></div>
  ${insCard}${walCard}${cardCard}
  <div class="paynote">${D.payFoot}</div>
 </div><div class="box"><b>${D.orderSummary}</b>${o.items.map(it=>`<div class="itrow"><span class="itt"${dirX(it.title)}>${esc(it.title)}${edTag(it)}</span><div class="itm"><span>× ${numIn(it.q)}</span><b>${moneyIn(it.price*it.q)}</b></div></div>`).join("")}<div class="sum"><div class="tot"><span>${D.total}</span><span>${amt}</span></div></div>
  <div class="cust"><div><span>${D.name}</span><b>${esc(o.customer.name)}</b></div><div><span>${D.waNumber}</span><b dir="ltr">${esc(dig(o.customer.phone))}</b></div></div>
  <a class="rm" href="#/cart">${D.backCart}</a></div></div>`;
 app.querySelectorAll("[data-copy]").forEach(b=>b.onclick=async()=>{const v=b.dataset.copy;let done=false;
  try{await navigator.clipboard.writeText(v);done=true}catch(e){}
  if(!done){const ta=document.createElement("textarea");ta.value=v;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.top="-1000px";document.body.appendChild(ta);ta.select();try{done=document.execCommand("copy")}catch(e){}ta.remove()}
  b.textContent=done?D.copied:D.copy;b.classList.toggle("ok",done);if(!done)toast(D.copyFail);clearTimeout(b._t);b._t=setTimeout(()=>{b.textContent=D.copy;b.classList.remove("ok")},1700)})}
function notFound(){setMeta({title:t("nfTitle"),desc:t("nfLine")});
 app.innerHTML=`<h1 class="sec">${t("nfTitle")}</h1><div class="box"><p class="nfline">${esc(t("nfLine"))}</p><a class="btn" href="#/">${esc(t("backStore"))}</a></div>`}
function termsPage(){setMeta({title:t("termsTitle"),desc:t("termsLead"),href:"#/terms"});
 app.innerHTML=`<h1 class="sec">${t("termsTitle")}</h1><div class="box terms">${t("termsBody")()}<div class="socrow"><span class="soclbl">${t("followUs")}</span>${socialHTML()}</div><a class="btn" href="#/" style="margin-top:14px">${esc(t("backStore"))}</a></div>`;socialLinks()}
function route(){const h=location.hash.slice(2),[a,b,c]=h.split("/");window.scrollTo(0,0);closeDrawer();CARDV={};
 document.querySelectorAll("body > #smp").forEach(x=>x.remove());document.documentElement.classList.remove("lock");
 stickyBtn=null;stickyCheck();
 document.querySelectorAll(".cats a").forEach(x=>x.classList.toggle("on",x.dataset.k===(a==="c"?decodeURIComponent(b):"")));
 if(a==="p")product(b,c);else if(a==="cart")cartPage();else if(a==="checkout")checkout();else if(a==="pay")payPage();else if(a==="s")home(null,decodeURIComponent(b||""));else if(a==="c")home(decodeURIComponent(b));else if(a==="terms")termsPage();else if(h==="")home();else notFound()}
function buildCats(){const el=$("#cats");if(!el)return;
 el.innerHTML=`<a href="#/" data-k="" class="on">${t("all")}</a>`+(S.categories||[]).map(c=>`<a href="#/c/${encodeURIComponent(c)}" data-k="${esc(c)}">${esc(catName(c))}</a>`).join("");
 const a=location.hash.slice(2).split("/")[0];if(a==="c"){const c=decodeURIComponent(location.hash.slice(4));el.querySelectorAll("a").forEach(x=>x.classList.toggle("on",x.dataset.k===c))}}
$("#sf").onsubmit=e=>{e.preventDefault();const q=$("#q").value.trim();location.hash=q?"#/s/"+encodeURIComponent(q):"#/"};
if(document.querySelector('script[src*="/.netlify/"]'))document.documentElement.classList.add("nfhost");
let tick=false;addEventListener("scroll",()=>{stickyCheck();if(tick)return;tick=true;requestAnimationFrame(()=>{$(".top").classList.toggle("sh",scrollY>4);tick=false})},{passive:true});
window.addEventListener("hashchange",route);
function migrateCart(){let ch=false;for(const k of Object.keys(cart)){const p=P(k);if(p&&edOK(p)){const nk=p.id+"@"+edOf(p);if(nk!==k){cart[nk]=(cart[nk]||0)+cart[k];delete cart[k];ch=true}}}if(ch)save()}
migrateCart();
applyLang();save();drawerRefresh();route();
})();
