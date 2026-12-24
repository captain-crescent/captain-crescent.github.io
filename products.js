// ===== EDIT THIS FILE ONLY =====
// Add a product = add one block to "products". Nothing else to touch.
//  id        unique short word, no spaces
//  category  must be one of the names in "categories" (the Arabic name is the key)
//  name_ar / name_en    product name in each language
//  note_ar / note_en    one short line for the card
//  desc_ar / desc_en    longer text for the product page (use \n for a new line)
//  label_ar / label_en  small tag above the name (optional)
//  best      a number only for products shown in the "best sellers" strip at the top of the shop
//            (1 = first). Leave it out for everything else. The strip hides itself when none is set.
//  mockup_ar / mockup_en  a small caption under the product photo, for a design mock-up that is not a
//            photograph of a finished product (e.g. "Personalization example"). Leave it out otherwise.
//  price     price in EGP, or null if not decided (product cannot be ordered until set)
//  oldPrice  only if there is a real previous price, otherwise null (the strike-through shows only then)
//  afterPrice  the price this book will actually cost after the launch offer ends (see offer_ar/
//            offer_en below). Set it only when that higher price is one we will really charge;
//            the card then shows the current price and a plain line with the date and that price.
//            Leave it out for a book whose price is not going up: no date, no offer, nothing.
//  images    list of file names inside the "images" folder; [] shows a clean placeholder
//  webp      optional: { "cover.jpg": ["cover-480.webp","cover-800.webp"] } when the webp names
//            do not follow the default "name-480.webp" / "name-800.webp" pattern
//  images_ar the Arabic edition covers, same rules as "images". Add it only for a book that
//            really has an Arabic edition: the card then shows a small AR|EN switch that flips
//            cover + title + note + description. A book without images_ar shows no switch.
//  digital   true for a PDF: the file is sent on Telegram or WhatsApp after the order is confirmed
//  inStock   false to show "غير متاح حالياً" / "Out of stock"
// ===== pricing extras: each one can be switched off on its own with false =====
window.STORE_EXTRA = {
 saving: true,  // saving line on a bundle, computed from its members' real prices (never typed by hand)
 addon: true,   // one-tap add-on at its normal price, offered once, right after the first add to cart
};
window.STORE = {
  name_ar: "متجر هلال",
  name_en: "Hilal Store",
  tagline_ar: "تحويل إنستاباي أو فودافون كاش، والملف يوصلك على تليجرام أو واتساب بعد تأكيد التحويل",
  tagline_en: "Pay by InstaPay or Vodafone Cash, and the file reaches you on Telegram or WhatsApp once the transfer is confirmed",
  telegram: "Hilallstore",      // the store's Telegram username: links open t.me/<username>
  whatsapp: "201030243872",      // the WhatsApp number used by the secondary link (no +, country code first)
  currency_ar: "ج.م",
  currency_en: "EGP",
  // the day the launch prices end; the higher prices above are what we charge from then on
  offer_ar: "١ أبريل ٢٠٢٧",
  offer_en: "1 April 2027",
  offer_iso: "2027-04-01",  // the date the offer ends, machine-readable: the countdown on each card is computed from it, never typed
  hero: {
    title_ar: "كتب هلال",
    title_en: "Hilal Books",
    sub_ar: "كتب رقمية بصيغة PDF: قصص مصورة للأطفال، روايات، وكتب مالية.",
    sub_en: "Digital books in PDF: children's comics, novels, and personal finance.",
  },
  categories: ["قصص كوميكس", "كتب أنشطة", "كتب أخرى", "منتجات"],
  categories_en: ["Comic stories", "Activity books", "Other books", "Products"],
  products: [
    { id: "puzzle-print", category: "منتجات", best: 2,
      label_ar: "هدية مطبوعة", label_en: "Printed gift",
      name_ar: "بازل مطبوع",
      name_en: "Printed Puzzle",
      note_ar: "بازل بصورة طفلك واسمه مطبوع معاها، وقطع كبيرة على إيده",
      note_en: "A puzzle with your child's photo and name printed on it, in pieces big enough for small hands",
      desc_ar: "بازل مطبوع بصورة طفلك، واسمه مطبوع معاها. القطع كبيرة وتناسب إيد الطفل الصغير.\nبازل مطبوع مجمّع، صورته رسمة كرتون لطفل، وقطعه كبيرة\nالتفاصيل: السعر ٣٩٩ ج.م · المقاس — يتأكد مع الطلب على تليجرام أو واتساب · الاسم — مطبوع على البازل · الصورة — رسمة كرتون أو صورة حقيقية\nإيه اللي جواه: صورة الطفل هي صورة البازل · الاسم مطبوع مع الصورة · قطع كبيرة سهلة على إيد الطفل\nشكل الصورة: رسمة كرتون — بنحوّل صورة الطفل لرسمة بنفس ستايل الحكاية · صورة حقيقية — بنستخدم صورة الطفل زي ما هي، من غير تحويل\nفي الحالتين الاسم مطبوع على المنتج، والاختيار بيتم وقت الطلب على تليجرام أو واتساب.\nالصورة تتبعت على تليجرام أو واتساب: بعد الطلب ابعت صورة الطفل، وقول تحبها رسمة كرتون ولا صورة حقيقية.",
      desc_en: "A printed puzzle with your child's photo, with their name printed alongside it. The pieces are large and fit a small child's hand.\nA printed puzzle, assembled: its picture is a cartoon drawing of a boy, and its pieces are large.\nDetails: Price 399 EGP · Size — confirmed with the order on Telegram or WhatsApp · Name — printed on the puzzle · Picture — cartoon drawing or a real photo\nWhat's in it: the child's photo is the puzzle picture · the name is printed with the photo · large pieces, easy for a child's hand\nPicture style: cartoon drawing — we turn the child's photo into a drawing in the story's own style · real photo — we use the child's photo as it is, with no conversion\nIn both cases the name is printed on the product, and the choice is made with the order on Telegram or WhatsApp.\nSend the photo on Telegram or WhatsApp: after ordering, send the child's photo and say whether you want it as a cartoon drawing or a real photo.",
      mockup_ar: "صورة توضيحية للتخصيص", mockup_en: "Personalization example",
      price: 399, oldPrice: null, ratio: "800/1034", inStock: true, digital: false, printed: true,
      images: ["puzzle-print-v4.jpg"], webp: { "puzzle-print-v4.jpg": ["puzzle-print-v4-480b.webp", "puzzle-print-v4-800.webp"] } },
    { id: "sharks-playbook", category: "كتب أخرى",
      label_ar: "دليل المؤسس", label_en: "A founder's guide",
      name_ar: "عقل القروش",
      name_en: "The Sharks\u2019 Playbook",
      note_ar: "٢٨ مصطلح و٥ معادلات وثمانية مسارات من شارك تانك مصر",
      note_en: "28 terms, 5 formulas, and the deals read by the numbers",
      desc_ar: "١٢ مليون جنيه ÷ ٢٥٪ = كام؟ لو عرفت تحلّها، فأنت بتفكر زي القروش.\nالمستثمر مش بيفاوضك على المبلغ، بيفاوضك على سعر شركتك. الكتاب ده بيمشي على الحساب ده خطوة خطوة، من أول عرض على الترابيزة لآخر صفقة في الموسم، بالأرقام اللي اتقالت على الشاشة.\n• الشيك ثابت والحصة بتتحرك: إزاي نفس الشيك بيساوي سعرين، وليه الحصة هي اللي بتتغير في معظم الصفقات\n• القروش: ثمانية مسارات، كل واحد بدأ منين، وإيه الدرس اللي يخصك إنت من مساره\n• قاموس لغة البزنس: ٢٨ مصطلح بالعربي والإنجليزي، كل واحد بشرح بسيط وجملة زي اللي بتتقال في الحلقات\n• المعادلات الخمس: التقييم، والهامش، والـROI، والـrunway، ونقطة التعادل، وكل واحدة بمثال محلول بالأرقام\n• صفقات حقيقية تتقرأ بالأرقام: كل صفقة بسعرها المحسوب من البث، مش بالرقم اللي في العنوان\n• سبع قواعد للمبتدئ، وملحق تعمل بيه تحليلك بنفسك، وتمرين على نفس الشيك بسعر مختلف\n• المصادر في الآخر: ١٩ بث باللينك والدقيقة، عشان تتأكد من أي رقم بنفسك\nتصميم كامل بالألوان.\nالكتاب مادة تعليمية مستقلة، مش تابع للبرنامج ولا لمنتجيه، ومش نصيحة استثمارية.",
      desc_en: "12 million EGP ÷ 25% = what? Solve it and you have started to think like a Shark.\nThe investor is not negotiating the amount. They are negotiating the price of your company. This book walks that arithmetic step by step, from the first offer on the table to the last deal of the season, using the numbers that were said on screen.\n• The cheque stays, the stake moves: how the same cheque can be two different prices, and why the stake is what changes in most deals\n• The price, not the amount: pre-money, post-money, dilution, and the three steps that turn any offer into a valuation\n• The language of the deal: 28 terms, each with a plain explanation and a line of how it is said in the episodes\n• The five formulas: valuation, margin, ROI, runway and break-even, each with a worked example\n• Real deals, read by the numbers: Helpoo, Tap Tag, Makkook AI, Al Ahram and Nutrifits, priced from the broadcast, not from the headline\n• Seven rules for the beginner, an appendix for building your own analysis, and an exercise on the same cheque at a different price\n• Sources at the back: 19 broadcasts with links and timestamps, so you can check any figure yourself\nFull-colour design.\nAn independent educational work, not affiliated with the show or its producers, and not investment advice.",
      price: 149, oldPrice: null, ratio: "800/1034", inStock: true, digital: true,
      images: ["cheque-en-navy.jpg"], images_ar: ["aql-ar.jpg"] },
    { id: "captain-crescent-set", category: "قصص كوميكس",
      bundleOf: ["captain-crescent-1","captain-crescent-2","captain-crescent-3","captain-crescent-4","captain-crescent-activity"],
      label_ar: "السلسلة كاملة", label_en: "Complete set",
      name_ar: "كابتن هلال: السلسلة\u00a0الكاملة،\u00a0٥\u00a0كتب",
      name_en: "Captain Crescent: The Complete\u00a0Set\u00a0(5\u00a0Books)",
      note_ar: "الأربع قصص + كتاب الأنشطة، ملفات PDF للتحميل",
      note_en: "Four stories + activity book, PDF files",
      pages_ar: "٥ ملفات · ١٦٠ صفحة", pages_en: "5 files · 160 pages",
      desc_ar: "السلسلة كلها في تحميل واحد: أربع كوميكس وكتاب الأنشطة.\n٥ ملفات PDF، من ٦ لـ ١٠ سنوات: الأربع قصص ٣٢ صفحة بالألوان، وكتاب الأنشطة ٣٢ صفحة بالأبيض والأسود.\n• الكتاب الأول: القمر المفقود. الهلال الجديد اختفى والمدينة كلها مستنياه\n• الكتاب التاني: الشيء الصغير الطيب. تلات حاجات حلوة قبل المغرب، ولا واحدة ماشية زي ما اتخطط\n• الكتاب التالت: الفتاة في النافذة. آخر يوم في رمضان، من الناحية الغلط من الشباك\n• الكتاب الرابع: الحَمَل الذي في البيت المجاور. الأسبوع اللي قبل عيد الأضحى، وخروف اسمه باتش\n• كتاب الأنشطة. متاهات، وبحث عن كلمات، وصفحات تلوين، ونقط توصلها\nكل كتاب ينفع يتقرأ لوحده. تشتري الطقم مرة، والشارع كله يبقى عندك.",
      desc_en: "The whole series in one download: four comics and the activity book.\nFive PDF files for ages 6 to 10: the four stories are 32 full-colour pages each, and the activity book is 32 black-and-white pages.\n• Book One: The Missing Moon. The new crescent has vanished and the whole city is waiting for it\n• Book Two: The Small Good Thing. Three good things before sunset, and not one of them going to plan\n• Book Three: The Girl in the Window. The last day of Ramadan, seen from the wrong side of a window\n• Book Four: The Lamb Next Door. The week before Eid al-Adha, and a lamb called Patch\n• The Activity Book. Mazes, word searches, colouring pages and dot-to-dot\nEach book reads on its own. Buy the set once and the whole street is there.",
      price: 499, afterPrice: 599, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-setv3.jpg"], images_ar: ["captain-crescent-setv3-ar.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-any2", category: "قصص كوميكس",
      pick: 2,
      pickFrom: ["captain-crescent-1","captain-crescent-2","captain-crescent-3","captain-crescent-4","captain-crescent-activity"],
      label_ar: "كتابين", label_en: "Any two",
      name_ar: "كابتن هلال: اختار أي كتابين",
      name_en: "Captain Crescent: Any Two Books",
      note_ar: "اختار أي كتابين من الخمسة، والملفات توصلك على تليجرام أو واتساب",
      note_en: "Pick any two of the five books, files arrive on\u00A0Telegram or WhatsApp",
      pages_ar: "٣٢ صفحة للكتاب", pages_en: "32 pages per book",
      desc_ar: "الباقة دي كتابين تختارهم بنفسك من كتب كابتن هلال الخمسة: الأربع قصص وكتاب الأنشطة.\nبتختارهم من القايمة وقت الإضافة، والاختيار بيتسجل في الطلب وبيظهر في رسالة التليجرام مع رقم الطلب، فمفيش لبس في إيه اللي هتستلمه.\nكل كتاب ينفع يتقرأ لوحده، والملفات PDF بتوصلك على تليجرام أو واتساب بعد تأكيد التحويل.",
      desc_en: "Two books you pick yourself from the five Captain Crescent books: the four stories and the activity book.\nYou choose them from the list when you add the bundle, and the choice is saved on the order and shown in the Telegram message with the order number, so there is no confusion about what you get.\nEach book reads on its own, and the PDFs arrive on Telegram or WhatsApp once the transfer is confirmed.",
      price: 269, oldPrice: null, afterPrice: null,
      images: ["cc-any2v3.jpg"], images_ar: ["cc-any2v3-ar.jpg"], ratio: "800/1034", digital: true, inStock: true },
    { id: "captain-crescent-any3", category: "قصص كوميكس", best: 1,
      pick: 3,
      pickFrom: ["captain-crescent-1","captain-crescent-2","captain-crescent-3","captain-crescent-4","captain-crescent-activity"],
      label_ar: "ثلاثة كتب", label_en: "Any three",
      name_ar: "كابتن هلال: اختار أي ثلاثة كتب",
      name_en: "Captain Crescent: Any Three Books",
      note_ar: "اختار أي ثلاثة من الخمسة، والملفات توصلك على تليجرام أو واتساب",
      note_en: "Pick any three of the five books, files arrive on\u00A0Telegram or WhatsApp",
      pages_ar: "٣٢ صفحة للكتاب", pages_en: "32 pages per book",
      desc_ar: "الباقة دي ثلاثة كتب تختارهم بنفسك من كتب كابتن هلال الخمسة: الأربع قصص وكتاب الأنشطة.\nبتختارهم من القايمة وقت الإضافة، والاختيار بيتسجل في الطلب وبيظهر في رسالة التليجرام مع رقم الطلب.\nلو عايز السلسلة كلها، الطقم الكامل أوفر من التلاتة.",
      desc_en: "Three books you pick yourself from the five Captain Crescent books: the four stories and the activity book.\nYou choose them from the list when you add the bundle, and the choice is saved on the order and shown in the Telegram message with the order number.\nIf you want the whole series, the complete set is better value than three.",
      price: 379, oldPrice: null, afterPrice: null,
      images: ["cc-any3v4.jpg"], images_ar: ["cc-any3v4-ar.jpg"], ratio: "800/1034", digital: true, inStock: true },
    { id: "captain-crescent-1", category: "قصص كوميكس",
      label_ar: "الكتاب الأول", label_en: "Book one",
      name_ar: "كابتن هلال والقمر المفقود",
      name_en: "Captain Crescent and the Missing Moon",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      pages_ar: "٣٢ صفحة بالألوان", pages_en: "32 full-colour pages",
      desc_ar: "الهلال الجديد اختفى، والمدينة كلها مستنية تشوفه.\nفي الليلة اللي بيبدأ فيها رمضان، عمر، كابتن هلال، ونانو القطة الروبوت بيبصّوا فوق ويلاقوا السما فاضية. يمشوا ورا أثر نور وضباب فوق السطوح، ويطلعوا برج قديم من الحجر وتسعة وتسعين سلمة لولبية، وفي القمة يلاقوا حد مش مستنيينه: سحابة صغيرة زعلانة اسمها نيمبوس. ماهواش حرامي، هو بس لوحده.\n• كلام في بالونات قصيرة وجُمل بسيطة، تنفع للطفل اللي بيقرأ لوحده وللقراءة بصوت عالي\n• قصة عن المشاركة واللطف وإن محدش يفضل بره\n• لقطة في الآخر عن رمضان: الصيام من الفجر للمغرب، ومشاركة الأكل، وافتكار اللي معاه أقل، والفطار بالتمر والمية\n• صفحة «قائمة فوانيس رمضان» تتلوّن، فانوس لكل عمل حلو\n٣٢ صفحة بالألوان. الكتاب الأول في السلسلة، وينفع يتقرأ لوحده.",
      desc_en: "The new crescent is missing, and the whole city is waiting for it.\nOn the night Ramadan is meant to begin, Omar, Captain Crescent, and his robot cat Nano look up and find an empty sky. They follow a trail of light and mist over the rooftops, up an old stone tower and ninety-nine spiral steps, and at the top they find someone they did not expect: a small, sad cloud called Nimbus. He is not a thief. He is lonely.\n• Short speech balloons and simple captions, made for early readers and for reading aloud together\n• A story about sharing, kindness, and leaving nobody outside\n• A closing look at Ramadan: fasting from dawn to sunset, sharing food, remembering people who have less, and breaking the fast with dates and water\n• A \"My Ramadan Lantern Checklist\" to colour in, one lantern for every good deed\n32 full-colour pages. Book one of the series, and it reads on its own.",
      sample: 8, sampleKey: "cc1",
      price: 149, afterPrice: 199, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-1.jpg"], images_ar: ["ar-1.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-2", category: "قصص كوميكس",
      label_ar: "الكتاب الثاني", label_en: "Book two",
      name_ar: "كابتن هلال والشيء الصغير الطيب",
      name_en: "Captain Crescent and the Small Good Thing",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      pages_ar: "٣٢ صفحة بالألوان", pages_en: "32 full-colour pages",
      desc_ar: "تلات حاجات حلوة قبل المغرب. ومحدش لازم يعرف.\nيوم في رمضان، وعمر ونانو ونيمبوس بيخرجوا يعملوا أعمالهم الحلوة بهدوء. بعدها التمر يقع، وزير المية يتكب على السلم، ولما نيمبوس يحاول يساعد الغسيل يبقى مليان تراب. وقبل المغرب ولا خانة في القائمة اتعلّمت، وعمر يبدأ يفكر إن القائمة كانت فكرة غلط. وساعتها يعرف إن في حد كان بيتفرج عليه اليوم كله.\n• قصة مضحكة ودافية عن المحاولة والغلط والمحاولة تاني\n• أعمال صغيرة الطفل يقدر يقلّدها في نفس اليوم: مشاركة، وإرجاع حاجة ضايعة، ومية لقطة، ومساعدة جار\n• شارع كامل بيتجمع وقت المغرب يفطر مع بعض\n• صفحة «قائمة الحاجات الحلوة الصغيرة» تتلوّن، فانوس لكل حاجة حلوة صغيرة\n٣٢ صفحة بالألوان. الكتاب التاني في السلسلة، وينفع يتقرأ لوحده.",
      desc_en: "Three good things before sunset. Nobody has to know.\nIt is a day in Ramadan, and Omar, Nano and Nimbus set out to do their good deeds quietly. Then the dates spill, the water jar tips over the stairs, and when Nimbus tries to help, the washing ends up covered in dust. By sunset not one box on the list is ticked, and Omar starts to think the list was the wrong idea. That is when he finds out that someone has been watching all day.\n• A funny, warm story about trying hard, getting it wrong, and trying again\n• Small kind things a child can copy the same afternoon: sharing, returning something lost, giving water to a cat, helping a neighbour\n• A street that gathers at sunset to break the fast together\n• A \"My Small Good Things Checklist\" to colour in, one lantern for every small good thing\n32 full-colour pages. Book two of the series, and it reads on its own.",
      price: 149, afterPrice: 199, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-2.jpg"], images_ar: ["ar-2.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-3", category: "قصص كوميكس",
      label_ar: "الكتاب الثالث", label_en: "Book three",
      name_ar: "كابتن هلال والفتاة في النافذة",
      name_en: "Captain Crescent and the Girl in the Window",
      note_ar: "كوميكس رمضاني للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "A Ramadan comic for ages 6 to 10",
      pages_ar: "٣٢ صفحة بالألوان", pages_en: "32 full-colour pages",
      desc_ar: "آخر يوم في رمضان، والشارع كله بيعلّق فوانيس، وفي بنت جديدة واقفة في الشباك بتتفرج.\nعمر ونانو ونيمبوس بيقضوا الصبح على السلالم بيربطوا الفوانيس بحبال من فوق لتحت، لحد ما الشارع كله يبقى منوّر. لكن البنت اللي فوق متأكدة إنها فاهمة اللي بيحصل: فاكرة إنهم بياخدوا فانوسها، وفاكرة إن الضحك عليها. وجارة بتقول «ناس بتقعد لوحدها، العيلة دي». وبعدين نيمبوس يظهر على شباكها، وتلاقي طريقها بنفسها للشارع، والكابتن يمد إيده بفانوس ويقول «ده ليك. تقدر تولّعه».\n• قصة عن إنك تكون جديد في شارع، وقد إيه الشباك بيخلي الواحد يفهم غلط\n• صفحات من غير كلام، الصور بتحكي القصة، والطفل يحكيها لك بكلامه\n• شارع بيتنوّر فانوس ورا فانوس في آخر يوم رمضان، وبعدها بيتجمع بالليل ياكل مع بعض\n• صفحة «طرق تسلّم من غير كلام» تتلوّن\n٣٢ صفحة بالألوان. الكتاب التالت في السلسلة، وينفع يتقرأ لوحده.",
      desc_en: "It is the last day of Ramadan, the street is hanging lanterns, and someone new is watching from a window.\nOmar, Nano and Nimbus spend the morning up ladders, tying lanterns from rope to rope until the street is lit from end to end. But the girl upstairs is sure she knows what she is seeing: she thinks they are taking her lantern, and she thinks the laughing is about her. A neighbour says, \"They keep to themselves, that family.\" Then Nimbus lands on her windowsill, and she finds her own way down to the street, where Omar holds out a lantern: \"This one is for you. You can light it.\"\n• A story about being the new girl on a street, and how easily a window is misread\n• Wordless pages where the pictures carry the story, so a child can tell it back to you\n• A street lit lantern by lantern on the last day of Ramadan, then gathered at night to eat together\n• A \"Ways to Say Hello Without Words\" page to colour in\n32 full-colour pages. Book three of the series, and it reads on its own.",
      price: 149, afterPrice: 199, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-3.jpg"], images_ar: ["ar-3.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-4", category: "قصص كوميكس",
      label_ar: "الكتاب الرابع", label_en: "Book four",
      name_ar: "كابتن هلال والحَمَل الذي في البيت المجاور",
      name_en: "Captain Crescent and the Lamb Next Door",
      note_ar: "كوميكس عيد الأضحى للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "An Eid al-Adha comic for ages 6 to 10",
      pages_ar: "٣٢ صفحة بالألوان", pages_en: "32 full-colour pages",
      desc_ar: "تلات أيام قبل العيد، صوت غريب بيصحّي السطح كله. الجار جاب خروف العيد.\nعم سيد اللي جنبهم عنده خروف عيد قاعد معاه لحد العيد، وعمر بيطلب يقول له سلام. يسمّيه «باتش» ويقضي معاه الأسبوع كله. وبعدين عم سيد يقعد العيال ويحكيلهم الخروف ده ليه: حكاية سيدنا إبراهيم، وإيه اللي عيد الأضحى بيطلبه من عيلة، إنها تشارك، وتدّي كتير منه. عمر يفهم الحكاية وبرضه يزعل، لأن باتش صاحبه. «عادي تزعل»، عم سيد بيقول. «إنت كنت طيب معاه الأسبوع كله. ربنا عايزنا نبقى طيبين مع الحيوانات.»\n• قصة عن المشاعر اللي بتيجي مع عيد الأضحى، تتقال بصوت عالي بدل ما تتخبى\n• حكاية سيدنا إبراهيم ببساطة، وشكل توزيع لحم العيد من عين طفل\n• جارة محدش خبّط على بابها من سنين\n• جملة تستاهل تفضل في دماغك: «هتوحشني يا باتش. بس اللي إديناه كان أحلى حاجة.»\n٣٢ صفحة بالألوان. الكتاب الرابع في السلسلة، وينفع يتقرأ لوحده.",
      desc_en: "Three days before Eid al-Adha, a strange noise wakes the whole roof. The neighbour has brought home a lamb.\nAmu Sayed next door has an Eid lamb staying with him until Eid, and Omar asks if he can say hello. He names the lamb Patch and spends the week with him. Then Amu Sayed sits the children down and tells them what the lamb is for: the story of Ibrahim, and what Eid al-Adha asks of a family, to share, and to give much of it away. Omar understands the story and still feels sad, because Patch is his friend. \"It is all right to feel sad,\" Amu Sayed says. \"You were kind to him all week. Allah wants us to be kind to animals.\"\n• A story about the feelings that come with Eid al-Adha, said out loud instead of hidden\n• The story of Ibrahim, told simply, and what sharing the Eid meat looks like to a child\n• A neighbour whose door nobody has knocked on for years\n• One line worth keeping: \"I will miss Patch. But the giving was the good part.\"\n32 full-colour pages. Book four of the series, and it reads on its own.",
      price: 149, afterPrice: 199, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-4.jpg"], images_ar: ["ar-4.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-activity", category: "كتب أنشطة",
      label_ar: "ألغاز ومتاهات وضوء قمر", label_en: "Activity book",
      name_ar: "كتاب أنشطة كابتن هلال",
      name_en: "Captain Crescent Activity Book",
      note_ar: "٢٥ نشاط للأطفال من ٦ لـ ١٠ سنوات",
      note_en: "25 activities for ages 6 to 10",
      pages_ar: "٣٢ صفحة بالأبيض والأسود", pages_en: "32 black-and-white pages",
      desc_ar: "قلم رصاص وشوية ألوان، والشارع كله بتاع كابتن هلال تتشتغل عليه.\n٣٢ صفحة ألغاز من نفس عالم الكوميكس: متاهات في السوق وعلى السطوح وفي الشوارع المنوّرة بالفوانيس؛ وبحث عن كلمات فيها كلمات رمضان وكلمات الطيبة؛ وصفحات تلوين؛ ونقط توصلها ببعض. مش لازم تبدأ من صفحة واحد، كل صفحة مغامرة صغيرة لوحدها، والإجابات في الآخر، فالطفل يراجع شغله بنفسه قبل أي حد يشوفه.\n• متاهات، وبحث عن كلمات، وصفحات تلوين، ونقط توصلها\n• نفس الشخصيات ونفس الشارع، فيشتغل عليها لوحده أو جنب القصص\n• الإجابات في آخر الكتاب\n• تنفع في الطريق، أو في قاعة الانتظار، أو في آخر ساعة قبل المغرب\n٣٢ صفحة.",
      desc_en: "A pencil, some colours, and the whole Captain Crescent street to work through.\nThirty-two pages of puzzles built on the same world as the comics: mazes through the market, the rooftops and the lantern-lit streets; word searches with Ramadan words and kindness words; colouring pages; and dot-to-dot. You do not have to start at page one, every page is a small adventure of its own, and the answers are at the back, so a child can check their own work before anyone else sees it.\n• Mazes, word searches, colouring pages and dot-to-dot\n• The same characters and the same street as the comics, so it works alone or alongside the stories\n• Answers at the back\n• A good one for a car, a waiting room, or the last hour before iftar\n32 pages.",
      price: 149, age_ar: "من ٦ لـ ١٠ سنوات", age_en: "Ages 6 to 10", oldPrice: null, images: ["captain-crescent-activity.jpg"], images_ar: ["ar-activity.jpg"], inStock: true, digital: true },
    { id: "captain-crescent-coloring", category: "كتب أنشطة",
      label_ar: "كتاب تلوين", label_en: "Colouring book",
      name_ar: "كابتن هلال: كتاب التلوين",
      name_en: "Captain Crescent Colouring Book",
      note_ar: "٢٢ صفحة تلوين بخطوط سميكة، مقاس A4 للطباعة في البيت",
      note_en: "22 thick-line colouring pages, A4, print at home",
      pages_ar: "٢٥ صفحة · ٢٢ صفحة تلوين", pages_en: "25 pages · 22 to colour",
      age_ar: "من ٤ لـ ١٠ سنوات", age_en: "Ages 4 to 10",
      desc_ar: "٢٢ صفحة تلوين بعمر ونانو ونيمبوس، بخطوط سميكة نضيفة على أبيض، عشان الطفل يلون من غير ما يطلع بره الخط.\nملف PDF بيتحمّل بعد تأكيد التحويل، مقاس A4، ينفع تطبعه في البيت أو عند أي مطبعة.\n• ٢٢ صفحة تلوين: بورتريهات للشخصيات، ومشاهد من الكتب، وعناصر بسيطة\n• غلاف، وصفحة يكتب فيها الطفل اسمه\n• مقاس A4 (٢١٠×٢٩٧ مم)، أبيض وأسود، مناسب للطباعة في البيت\n• من ٤ لـ ١٠ سنوات",
      desc_en: "22 colouring pages with Omar, Nano and Nimbus, drawn in thick clean lines on white so a child can colour without wandering over the line.\nA PDF file you download once the transfer is confirmed, A4 size, ready to print at home or at any print shop.\n• 22 pages: character portraits, scenes from the books, and simple single objects\n• A cover, and a page for the child's own name\n• A4 (210×297 mm), black and white, print at home\n• Ages 4 to 10",
      price: 99, oldPrice: null, ratio: "800/1034", inStock: true, digital: true,
      images: ["captain-crescent-coloring.jpg"] },
    { id: "robot-friend", category: "قصص كوميكس",
      label_ar: "الذكاء الاصطناعي للأطفال", label_en: "AI for kids",
      name_ar: "صديقي الروبوت يتعلّم",
      name_en: "My Robot Friend Learns",
      note_ar: "ثماني مغامرات مع بيكو، من ٦ لـ ٨ سنوات",
      note_en: "Eight adventures with Pico, for ages 6 to 8",
      pages_ar: "٣٢ صفحة بالألوان", pages_en: "32 full-colour pages",
      desc_ar: "تعرّف على نور، بنت فضولية عمرها ثماني سنوات، وعلى بيكو، الروبوت الصغير الذي يتعلّم.\nفي ثماني مغامرات قصيرة يكتشف الأطفال ما هو الذكاء الاصطناعي، وكيف يتعلّم من الأمثلة، وكيف يرى ويسمع، ولماذا قد يخطئ.\n• ٨ مغامرات و٨ أنشطة: كل فصل ينتهي بنشاط ممتع وتلميح من بيكو\n• شهادة «مستكشف الذكاء الاصطناعي» في آخر الكتاب، وقائمة كلمات، وأسئلة للكلام مع بعض\n• مناسب للقراءة بصوت عالٍ في البيت والفصل، من ٦ إلى ٨ سنوات\n٣٢ صفحة بالألوان. الملف PDF بيوصلك على تليجرام أو واتساب بعد تأكيد التحويل، والسعر للنسخة الواحدة: عربي أو إنجليزي.",
      desc_en: "Meet Nour, a curious eight-year-old, and Pico, the little robot who is just learning.\nIn eight short adventures, children discover what AI is, how it learns from examples, how it sees and hears, and why it can make mistakes.\n• Eight adventures and eight activities: every chapter ends with a fun activity and a safety tip from Pico\n• An AI Explorer certificate at the end, plus a word list and questions for talking together\n• Perfect for reading aloud, at home and in class, for ages 6 to 8\n32 full-colour pages. The PDF arrives on Telegram or WhatsApp once the transfer is confirmed, and the price is for one edition: Arabic or English.",
      price: 149, age_ar: "من ٦ لـ ٨ سنوات", age_en: "Ages 6 to 8", oldPrice: null, images: ["robot-friend-en.jpg"], images_ar: ["robot-friend-ar.jpg"], ratio: "800/1034", inStock: true, digital: true },
    { id: "ekhtar-masirak", category: "كتب أخرى", best: 3,
      label_ar: "رواية تفاعلية", label_en: "Interactive novel",
      name_ar: "اختار مصيرك المالي",
      name_en: "Choose Your Financial Destiny",
      note_ar: "بالمصري، ٤ قرارات و٩ نهايات",
      note_en: "4 decisions, 9 endings, and the maths",
      pages_ar: "٧٦ صفحة", pages_en: "55 pages",
      desc_ar: "ظرف أبيض فيه ٢٠٠ ألف جنيه، وأربع نصايح من أربعة ناس بيحبوك، وتسع نهايات. القرار قرارك، والحساب بيحسبه المحاسب.\nأحمد مهندس مدني عنده ٣٤ سنة، ومراته سارة مدرّسة، وفي ليلة واحدة يلاقوا على الطرابيزة ظرف فيه ٢٠٠ ألف جنيه. وحواليهم كل واحد عنده رأي: صاحبه كريم عايز شراكة، وأخوه محمود بيقول دولار، وحماته ماما سامية بتقول دهب، والخوف بيقول سيبها زي ما هي. الكتاب بيحطك مكان أحمد وسارة: إنت اللي بتختار، واختيارك هو اللي يوديك لصفحة تانية.\n• أربع قرارات وتسع نهايات، وفي آخر كل نهاية حساب ختامي: كسبت كام، وخسرت كام، وإيه اللي كان ممكن يتعمل\n• اختبار واحد ماشي على كل الطرق: بعد ٧ شهور من القرار بتحصل نفس المفاجأة، عملية لابنهم بـ٤٥ ألف جنيه في أسبوع. الاختبار ده هو اللي بيفرّق بين خطة بتعيش وخطة بتقع\n• الحساب بالجنيه وبالورقة والقلم: تكلفة الخروج قبل ما تدخل، وليه السيولة أهم من الربح، وليه الاتفاق المكتوب بين الأصحاب أكبر دليل على الاحترام\n• في الآخر شيتات تنفع تستخدمها في قرارك إنت: شيت الشراكة الآمنة وتقسيم الأرباح، ومسودة بنود اتفاق، وسلة الادخار، وورقة «ما قبل القرار»، ومعاهم قواعد أحمد السبعة وقاموس بالمصطلحات\n• مكتوب بالمصري، ٧٦ صفحة\nكل الأرقام في الكتاب افتراضية، الهدف منها يوضح طريقة الحساب مش يتوقّع السوق، والكتاب مش توصية بشراء أو بيع أي حاجة.",
      desc_en: "A white envelope with 200,000 EGP, four pieces of advice from four people who love you, and nine endings. You make the call. The accountant does the maths.\nAhmed is a 34-year-old civil engineer, Sarah teaches at a private school, and one night there is an envelope on the table with 200,000 EGP in it. Everyone around them has an opinion: his friend Karim wants a partnership, his brother Mahmoud says dollars, his mother-in-law Mama Samia says gold, and fear says leave it where it is. The book puts you in Ahmed and Sarah's place: you choose, and the choice takes you to the next page.\n• Four decisions, nine endings, and a final account after every ending: what you gained, what you lost, and what could have been done\n• One test runs through every path: seven months after the decision the same surprise lands, an operation for their son at 45,000 EGP inside a week. It is the referee that separates a plan that survives from a plan that collapses\n• The maths is done in pounds, with pen and paper: the cost of getting out before you get in, why liquidity matters more than profit, and why a written agreement between friends is the biggest proof of respect\n• Sheets at the back you can use on your own decision: the safe partnership and how to split the profits, draft terms for a partnership agreement, the savings basket, and the page you fill in before you decide, plus Ahmed's seven rules and a glossary\n• 55 pages\nAll the numbers in the book are hypothetical: the point is to show how the decision is calculated, not to predict the market. The book is not a recommendation to buy or sell anything.",
      price: 99, afterPrice: 149, oldPrice: null, images: ["ekhtar-en.jpg"], images_ar: ["ekhtar-masirak.jpg"], inStock: true, digital: true },
  ]
};



