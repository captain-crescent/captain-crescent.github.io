// ===== EDIT THIS FILE ONLY =====
// Add a product = add one block to "products". Nothing else to touch.
//  id        unique short word, no spaces
//  category  must be one of the names in "categories"
//  title     product name        note   one short line for the card
//  desc      longer text for the product page (use \n for a new line)
//  price     price in EGP, or null if not decided (product cannot be ordered until set)
//  oldPrice  only if there is a real previous price, otherwise null (the strike-through shows only then)
//  images    list of file names inside the "images" folder; [] shows a clean placeholder
//  digital   true for a PDF: the file is sent on WhatsApp after the order is confirmed
//  inStock   false to show "غير متاح حالياً"
window.STORE = {
  name: "متجر هلال",
  tagline: "تحويل إنستا باي أو فودافون كاش، والملف يوصلك على واتساب بعد تأكيد التحويل",
  whatsapp: "201030243872",      // orders go here (country code, no +)
  currency: "ج.م",
  hero: { title: "Captain Crescent", sub: "سلسلة كوميكس مصوّرة للأطفال من ٦ لـ ١٠ سنوات، ٤ قصص وكتاب أنشطة، كلها نسخ رقمية PDF." },
  categories: ["قصص كوميكس", "كتب أنشطة", "كتب رقمية"],
  products: [
    { id: "captain-crescent-set", category: "قصص كوميكس", label: "السلسلة كاملة",
      title: "Captain Crescent — Complete Set (5 Books)",
      note: "الأربع قصص + كتاب الأنشطة، ملفات PDF",
      desc: "السلسلة كاملة: الكتب الأربعة + كتاب الأنشطة، ٥ ملفات PDF.\nالملفات بتتبعتلك على واتساب بعد تأكيد التحويل.",
      price: 499, oldPrice: null, images: ["captain-crescent-set.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-1", category: "قصص كوميكس", label: "الكتاب الأول",
      title: "Captain Crescent and the Missing Moon",
      note: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      desc: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمغامرة رمضانية.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      price: 149, oldPrice: null, images: ["captain-crescent-1.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-2", category: "قصص كوميكس", label: "الكتاب الثاني",
      title: "Captain Crescent and the Small Good Thing",
      note: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      desc: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nعن عمر وأعمال الخير الصغيرة.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      price: 149, oldPrice: null, images: ["captain-crescent-2.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-3", category: "قصص كوميكس", label: "الكتاب الثالث",
      title: "Captain Crescent and the Girl in the Window",
      note: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      desc: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nعن البنت الجديدة اللي ساكنة فوق، في آخر يوم من رمضان.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      price: 149, oldPrice: null, images: ["captain-crescent-3.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-4", category: "قصص كوميكس", label: "الكتاب الرابع",
      title: "Captain Crescent and the Lamb Next Door",
      note: "كوميكس عيد الأضحى للأطفال من ٦ لـ ١٠ سنوات",
      desc: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمغامرة عيد الأضحى مع خروف عمو سيد.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      price: 149, oldPrice: null, images: ["captain-crescent-4.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-activity", category: "كتب أنشطة", label: "كتاب الأنشطة",
      title: "Captain Crescent Activity Book",
      note: "٢٥ نشاط للأطفال من ٦ لـ ١٠ سنوات",
      desc: "كتاب أنشطة بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمتاهات، كلمات متقاطعة، تلوين بالأرقام، اعثر على الاختلاف، وصل النقط، مع الإجابات.\nنسخة رقمية (PDF)، ٣٢ صفحة.",
      price: 149, oldPrice: null, images: ["captain-crescent-activity.jpg"], inStock: true, digital: true },
    { id: "ekhtar-masirak", category: "كتب رقمية", label: "رواية تفاعلية",
      title: "اختار مصيرك المالي",
      note: "نسخة رقمية PDF، بالمصري",
      desc: "رواية تفاعلية عن الوعي المالي للأسرة المصرية. ظرف أبيض فيه ٢٠٠ ألف جنيه، وأربع نصايح من أربعة أشخاص، وتسع نهايات محسوبة بالورقة والقلم. القرار قرارك والحساب حسابك.\nنسخة رقمية (PDF)، الملف بيتبعتلك على واتساب بعد تأكيد التحويل.",
      price: 99, oldPrice: null, images: ["ekhtar-masirak.jpg"], inStock: true, digital: true }
  ]
};
