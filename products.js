// ===== EDIT THIS FILE ONLY =====
// Add a product = add one block to "products". Nothing else to touch.
//  id        unique short word, no spaces
//  category  must be one of the names in "categories" (the Arabic name is the key)
//  name_ar / name_en    product name in each language
//  note_ar / note_en    one short line for the card
//  desc_ar / desc_en    longer text for the product page (use \n for a new line)
//  label_ar / label_en  small tag above the name (optional)
//  price     price in EGP, or null if not decided (product cannot be ordered until set)
//  oldPrice  only if there is a real previous price, otherwise null (the strike-through shows only then)
//  images    list of file names inside the "images" folder; [] shows a clean placeholder
//  images_ar the Arabic edition covers, same rules as "images". Add it only for a book that
//            really has an Arabic edition: the card then shows a small AR|EN switch that flips
//            cover + title + note + description. A book without images_ar shows no switch.
//  digital   true for a PDF: the file is sent on WhatsApp after the order is confirmed
//  inStock   false to show "غير متاح حالياً" / "Out of stock"
window.STORE = {
  name_ar: "متجر هلال",
  name_en: "Hilal Store",
  tagline_ar: "تحويل إنستا باي أو فودافون كاش، والملف يوصلك على واتساب بعد تأكيد التحويل",
  tagline_en: "Pay by InstaPay or Vodafone Cash, and the file reaches you on WhatsApp once the transfer is confirmed",
  whatsapp: "201030243872",      // orders go here (country code, no +)
  currency_ar: "ج.م",
  currency_en: "EGP",
  hero: {
    title_ar: "Captain Crescent",
    title_en: "Captain Crescent",
    sub_ar: "سلسلة كوميكس مصوّرة للأطفال من ٦ لـ ١٠ سنوات، ٤ قصص وكتاب أنشطة، كلها نسخ رقمية PDF.",
    sub_en: "An illustrated comic series for ages 6 to 10. Four stories and an activity book, all digital PDFs."
  },
  categories: ["قصص كوميكس", "كتب أنشطة", "كتب رقمية"],
  categories_en: ["Comic stories", "Activity books", "Digital books"],
  products: [
    { id: "captain-crescent-set", category: "قصص كوميكس",
      label_ar: "السلسلة كاملة", label_en: "Complete set",
      name_ar: "Captain Crescent — Complete Set (5 Books)",
      name_en: "Captain Crescent — Complete Set (5 Books)",
      note_ar: "الأربع قصص + كتاب الأنشطة، ملفات PDF",
      note_en: "Four stories + activity book, PDF files",
      desc_ar: "السلسلة كاملة: الكتب الأربعة + كتاب الأنشطة، ٥ ملفات PDF.\nالملفات بتتبعتلك على واتساب بعد تأكيد التحويل.",
      desc_en: "The whole series: the four stories plus the activity book, 5 PDF files.\nThe files are sent to you on WhatsApp once the transfer is confirmed.",
      price: 499, oldPrice: null, images: ["captain-crescent-set.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-1", category: "قصص كوميكس",
      label_ar: "الكتاب الأول", label_en: "Book one",
      name_ar: "Captain Crescent and the Missing Moon",
      name_en: "Captain Crescent and the Missing Moon",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      desc_ar: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمغامرة رمضانية.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      desc_en: "An illustrated comic for ages 6 to 10, from the Captain Crescent series.\nA Ramadan adventure.\nDigital PDF, 32 colour pages.",
      price: 149, oldPrice: null, images: ["captain-crescent-1.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-2", category: "قصص كوميكس",
      label_ar: "الكتاب الثاني", label_en: "Book two",
      name_ar: "Captain Crescent and the Small Good Thing",
      name_en: "Captain Crescent and the Small Good Thing",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      desc_ar: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nعن عمر وأعمال الخير الصغيرة.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      desc_en: "An illustrated comic for ages 6 to 10, from the Captain Crescent series.\nAbout Omar and the small good things he does.\nDigital PDF, 32 colour pages.",
      price: 149, oldPrice: null, images: ["captain-crescent-2.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-3", category: "قصص كوميكس",
      label_ar: "الكتاب الثالث", label_en: "Book three",
      name_ar: "Captain Crescent and the Girl in the Window",
      name_en: "Captain Crescent and the Girl in the Window",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      desc_ar: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nعن البنت الجديدة اللي ساكنة فوق، في آخر يوم من رمضان.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      desc_en: "An illustrated comic for ages 6 to 10, from the Captain Crescent series.\nAbout the new girl upstairs, on the last day of Ramadan.\nDigital PDF, 32 colour pages.",
      price: 149, oldPrice: null, images: ["captain-crescent-3.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-4", category: "قصص كوميكس",
      label_ar: "الكتاب الرابع", label_en: "Book four",
      name_ar: "Captain Crescent and the Lamb Next Door",
      name_en: "Captain Crescent and the Lamb Next Door",
      note_ar: "كوميكس عيد الأضحى للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "An Eid al-Adha comic for ages 6 to 10",
      desc_ar: "كتاب كوميكس مصوّر بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمغامرة عيد الأضحى مع خروف عمو سيد.\nنسخة رقمية (PDF)، ٣٢ صفحة ملوّنة.",
      desc_en: "An illustrated comic for ages 6 to 10, from the Captain Crescent series.\nAn Eid al-Adha adventure with Uncle Sayed's lamb.\nDigital PDF, 32 colour pages.",
      price: 149, oldPrice: null, images: ["captain-crescent-4.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-activity", category: "كتب أنشطة",
      label_ar: "كتاب الأنشطة", label_en: "Activity book",
      name_ar: "Captain Crescent Activity Book",
      name_en: "Captain Crescent Activity Book",
      note_ar: "٢٥ نشاط للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "25 activities for ages 6 to 10",
      desc_ar: "كتاب أنشطة بالإنجليزية للأطفال من ٦ لـ ١٠ سنوات، من سلسلة Captain Crescent.\nمتاهات، كلمات متقاطعة، تلوين بالأرقام، اعثر على الاختلاف، وصل النقط، مع الإجابات.\nنسخة رقمية (PDF)، ٣٢ صفحة.",
      desc_en: "An activity book for ages 6 to 10, from the Captain Crescent series.\nMazes, crosswords, colour by numbers, spot the difference, dot to dot, with the answers.\nDigital PDF, 32 pages.",
      price: 149, oldPrice: null, images: ["captain-crescent-activity.jpg"], inStock: true, digital: true },
    { id: "ekhtar-masirak", category: "كتب رقمية",
      label_ar: "رواية تفاعلية", label_en: "Interactive novel",
      name_ar: "اختار مصيرك المالي",
      name_en: "Choose Your Financial Fate",
      note_ar: "نسخة رقمية PDF، بالمصري",
      note_en: "PDF, written in Egyptian Arabic",
      desc_ar: "رواية تفاعلية عن الوعي المالي للأسرة المصرية. ظرف أبيض فيه ٢٠٠ ألف جنيه، وأربع نصايح من أربعة أشخاص، وتسع نهايات محسوبة بالورقة والقلم. القرار قرارك والحساب حسابك.\nنسخة رقمية (PDF)، الملف بيتبعتلك على واتساب بعد تأكيد التحويل.",
      desc_en: "An interactive novel about money for the Egyptian family. A white envelope holding 200,000 EGP, four pieces of advice from four people, and nine endings worked out on paper. The decision is yours and so is the maths.\nDigital PDF, sent to you on WhatsApp once the transfer is confirmed.",
      price: 99, oldPrice: null, images: ["ekhtar-masirak.jpg"], inStock: true, digital: true }
  ]
};
