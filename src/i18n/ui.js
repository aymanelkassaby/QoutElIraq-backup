/**
 * Interface copy for both locales. Business facts live in data/siteConfig.js;
 * this file only holds wording.
 */
export const locales = {
  ar: { dir: 'rtl', htmlLang: 'ar-SA', ogLocale: 'ar_SA', path: '/' },
  en: { dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US', path: '/en/' },
};

const ui = {
  ar: {
    'meta.title': 'قوت العراق | مطعم مشويات عراقية وتوصيل في الرياض',
    'meta.description':
      'مطعم قوت العراق في الرياض: مشاوي على الفحم، سمج مسكوف، كباب عراقي، ولحم نعيمي طازج يومياً من مزارعنا. زورونا في الدار البيضاء، أو اطلب توصيلاً حتى 15 كم عبر واتساب.',
    'meta.ogImageAlt': 'قوت العراق، مطعم مشويات عراقية في الرياض: سفرة مشاوي وكبة وخبز تنور',
    'preview.notice': 'نسخة معاينة — القائمة والأسعار والصور بيانات تجريبية مؤقتة.',
    'skip': 'تخطَّ إلى المحتوى',

    'nav.home': 'الرئيسية',
    'nav.about': 'قصتنا',
    'nav.recommendations': 'ترشيحاتنا',
    'nav.menu': 'القائمة',
    'nav.gallery': 'المعرض',
    'nav.location': 'موقعنا',
    'nav.reviews': 'آراء الضيوف',
    'nav.openMenu': 'فتح القائمة',
    'nav.closeMenu': 'إغلاق القائمة',
    'nav.switchLang': 'English',
    'nav.switchLangLabel': 'Switch to English',

    'hero.eyebrow': 'مطبخ عراقي أصيل · في قلب المملكة',
    'hero.title': 'مائدة العراق،<br/>بروحٍ فاخرة',
    'hero.subtitle':
      'من ضفاف دجلة إلى مائدتكم: وصفات توارثتها الأجيال، تُقدَّم بعناية وكرم الضيافة العراقية.',
    'hero.promise': 'لحم النعيمي الطازج كل يوم من مزارعنا',
    'hero.ctaMenu': 'استعرض القائمة',
    'hero.ctaOrder': 'اطلب عبر واتساب',
    'hero.scroll': 'اكتشف المزيد',

    'about.eyebrow': 'قصتنا',
    'about.title': 'إرث مطبخ ما بين النهرين',
    'about.p1':
      'المطبخ العراقي من أعرق مطابخ العالم؛ وُلد على ضفاف دجلة والفرات، وتشكّل عبر قرون من حضارة بغداد وأسواقها. نحمل هذا الإرث إلى المملكة كما هو: بنكهاته الصادقة وطقوسه الكريمة.',
    'about.p2': '[قصة المطعم — مؤسسوه وبداياته — تُضاف من قِبل المالك]',
    'about.pillar1.title': 'وصفات الأجداد',
    'about.pillar1.text': 'أطباق تقليدية تُحضَّر بالطريقة العراقية الأصيلة.',
    'about.pillar2.title': 'نار الفحم والتنور',
    'about.pillar2.text': 'مشويات على الفحم وخبز التنور كما في بغداد.',
    'about.pillar3.title': 'ضيافة عراقية',
    'about.pillar3.text': 'كرم المائدة العراقية في كل تفصيل.',

    'menu.eyebrow': 'القائمة',
    'menu.title': 'قائمة الطعام',
    'menu.subtitle': 'اختر أطباقك وأضفها إلى السلة، ثم أكمل طلبك عبر واتساب.',
    'menu.all': 'الكل',
    'menu.categories': 'أقسام القائمة',
    'menu.add': 'أضف',
    'menu.addAria': 'أضف {name} إلى السلة',
    'menu.added': 'تمت الإضافة',
    'menu.inCart': 'في السلة: {qty}',
    'menu.from': 'من {price}',
    'currency.name': 'ريال سعودي',
    'cal.label': 'السعرات الحرارية',
    // \u2066…\u2069 (left-to-right isolate) keeps «750 kcal» in reading order inside Arabic text; \u00a0 keeps «100 غ» on one line
    'cal.per100g': '\u2066{kcal} kcal\u2069 لكل 100\u00a0غ',
    'cal.item': '\u2066{kcal} kcal\u2069',
    'cal.size': '\u2066{kcal} kcal\u2069 ({size})',
    'cal.tahini': '\u2066{kcal} kcal\u2069 لكل 100\u00a0غ مع الطحينة، \u2066{without} kcal\u2069 بدونها',
    'allergen.label': 'مسببات الحساسية',
    'allergen.none': 'لا مسببات حساسية ظاهرة',
    'allergen.sesame': 'السمسم',
    'allergen.milk': 'الحليب ومشتقاته',
    'allergen.egg': 'البيض',
    'allergen.gluten': 'الغلوتين (القمح)',
    'allergen.fish': 'الأسماك',
    'menu.addSizeAria': 'أضف {name} — {size} إلى السلة',
    'menu.sizes': 'الأحجام',

    'size.s': 'صغير',
    'size.m': 'وسط',
    'size.l': 'كبير',
    'size.p1': 'ربع كيلو',
    'size.p1Note': 'مناسب لفرد واحد',
    'size.p2': 'نصف كيلو',
    'size.fam': 'كيلو',
    'size.half': 'نصف',
    'size.whole': 'حبة',
    'size.fishWhole': 'سمج',
    'size.fishHalf': 'نص سمج',
    'size.chickenWhole': 'دجاجة',
    'size.chickenHalf': 'نص دجاجة',
    'addon.skewer': 'إضافة سيخ',
    'addon.priceTbd': 'السعر يُؤكَّد عبر واتساب',
    'addon.choose': 'إضافات اختيارية',

    'menuPage.metaTitle': 'منيو قوت العراق | أسعار المشاوي والأكل العراقي في الرياض',
    'menuPage.metaDescription':
      'منيو قوت العراق كامل بالأسعار: مشاوي وكباب عراقي، سمج مسكوف، دولمة، مقبلات وساندويتشات. اختر أطباقك واطلب عبر واتساب.',
    'menuPage.back': 'العودة إلى الرئيسية',

    'allergensPage.metaTitle': 'مسببات الحساسية في أطباق قوت العراق',
    'allergensPage.metaDescription':
      'دليل مسببات الحساسية في أطباق قوت العراق، مرتّبة حسب النوع: السمسم، الغلوتين (القمح)، الحليب ومشتقاته، البيض، والأسماك.',
    'allergensPage.eyebrow': 'معلومة تهمّك',
    'allergensPage.title': 'مسببات الحساسية',
    'allergensPage.subtitle':
      'الأصناف مرتّبة حسب نوع مُسبّب الحساسية، منقولة من قائمة المطعم. وأي صنف غير مذكور هنا لا تظهر عليه هذه المسببات.',
    'allergensPage.disclaimer':
      'تُحضَّر أطباقنا في مطبخ واحد يستخدم السمسم والطحينة والحليب والبيض والقمح والأسماك، لذا قد تحتوي أصناف أخرى على آثارٍ منها. لأي حساسية شديدة، يُرجى إبلاغنا قبل الطلب.',
    'allergensPage.source': 'المصدر: صفحة مسببات الحساسية في قائمة المطعم.',
    'allergensPage.backToMenu': 'العودة إلى القائمة',
    'allergensPage.link': 'مسببات الحساسية',
    'allergensPage.extra.bread': 'الخبز (يُقدَّم مع الساندويتشات)',
    'allergensPage.extra.laban': 'لبن خيار',

    'cats.title': 'أقسام القائمة',
    'cats.subtitle': 'اختر القسم الذي تشتهيه وتصفّح أطباقه كاملة في صفحة القائمة.',
    'cats.browse': 'تصفّح القسم',
    'cats.fullMenu': 'عرض القائمة كاملة',
    'cats.count.zero': 'لا توجد أطباق',
    'cats.count.one': 'طبق واحد',
    'cats.count.two': 'طبقان',
    'cats.count.few': '{count} أطباق',
    'cats.count.many': '{count} طبقاً',
    'cats.count.other': '{count} طبق',
    'cats.drinks.zero': 'لا توجد مشروبات',
    'cats.drinks.one': 'مشروب واحد',
    'cats.drinks.two': 'مشروبان',
    'cats.drinks.few': '{count} مشروبات',
    'cats.drinks.many': '{count} مشروباً',
    'cats.drinks.other': '{count} مشروب',

    'reco.eyebrow': 'مختارات مطبخنا',
    'reco.title': 'ترشيحاتنا ليك',
    'reco.subtitle': 'أطباق اخترناها لتكون بدايتك مع المائدة العراقية — من مشاوي الفحم إلى أطباق الطبخ الهادئ.',
    'reco.featured': 'اختيارنا الأول',
    'reco.tag': 'من ترشيحاتنا',
    'reco.fullMenu': 'تصفّح القائمة كاملة',

    'chef.title': 'توصيات الشيف',

    'gallery.eyebrow': 'المعرض',
    'about.videoLabel': 'فيلم قصير من مطبخ قوت العراق: دخان المشاوي، تجهيز العجين، خبز التنور، ومعلّم الشوي على الفحم',
    'gallery.title': 'لحظات من قوت العراق',
    'gallery.videoLabel': 'فيلم قصير عن قوت العراق: الواجهة، صالة الطعام، الجلسات، الدلال النحاسية وتفاصيل المكان',

    'location.eyebrow': 'زورونا',
    'location.title': 'موقعنا',
    'location.directions': 'الاتجاهات على خرائط Google',
    'location.viewMap': 'عرض على خرائط Google',
    'location.mapPending': 'رابط الخريطة يُضاف عند توفر العنوان',
    'location.delivery': 'توصيل حتى {km} كم حول المطعم خلال ساعات العمل، ورسوم التوصيل تُحدَّد على واتساب',

    'reviews.eyebrow': 'من ضيوف قوت العراق',
    'reviews.title': 'آراء عملائنا',
    'reviews.subtitle': 'كلمة ضيوفنا هي أصدق وصف لمائدتنا.',
    'reviews.google.title': 'ماذا يقول عملاؤنا على Google؟',
    'reviews.google.kicker': 'تقييمات حقيقية من خرائط Google',
    'reviews.basedOn': 'من {count} تقييم على Google',
    'reviews.stars': '{rating} من 5',
    'reviews.readAll': 'عرض كل التقييمات على Google',
    'reviews.viewOnGoogle': 'عرض التقييم على خرائط Google',
    'reviews.more': 'اقرأ المزيد',
    'reviews.less': 'عرض أقل',
    'reviews.loading': 'جارٍ تحميل التقييمات من Google…',
    'reviews.empty': 'لا توجد تقييمات لعرضها حالياً.',
    'reviews.error': 'تعذّر تحميل التقييمات الآن.',
    'reviews.retry': 'إعادة المحاولة',
    'reviews.note': 'يعرض Google هنا حتى 5 تقييمات يختارها بنفسه، وقد لا تكون الأحدث. كل التقييمات متاحة على خرائط Google.',
    'reviews.source': 'التقييمات من',

    'footer.about': 'مطعم مشويات عراقية فاخر يقدّم أصالة المطبخ العراقي في المملكة العربية السعودية.',
    'footer.explore': 'استكشف',
    'footer.contact': 'تواصل معنا',
    'footer.location': 'العنوان',
    'footer.hours': 'ساعات العمل',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'consent.label': 'الخصوصية',
    'consent.text': 'نستخدم أدوات تحليل لفهم استخدام الموقع وتحسينه. لا نجمع اسمك أو رقمك أو عنوانك.',
    'consent.accept': 'موافق',
    'consent.decline': 'لا، شكراً',
    'consent.manage': 'تفضيلات الخصوصية',
    'footer.phonePending': '[رقم الهاتف]',
    'footer.delivery': 'أرقام التوصيل',

    'cart.title': 'سلة الطلب',
    'cart.open': 'عرض السلة',
    'cart.close': 'إغلاق السلة',
    'cart.empty': 'سلتك فارغة',
    'cart.emptyHint': 'أضف أطباقك المفضلة من القائمة.',
    'cart.browse': 'تصفح القائمة',
    'cart.subtotal': 'المجموع الفرعي',
    'cart.delivery': 'التوصيل',
    'cart.deliveryTbd': 'يُحدَّد عند التأكيد',
    'cart.total': 'الإجمالي',
    'cart.checkout': 'إتمام الطلب',
    'cart.clear': 'إفراغ السلة',
    'cart.increase': 'زيادة الكمية',
    'cart.decrease': 'إنقاص الكمية',
    'cart.remove': 'إزالة',
    'cart.items': '{count} صنف',
    'cart.view': 'عرض السلة',

    'checkout.title': 'إتمام الطلب',
    'checkout.close': 'إغلاق',
    'checkout.step1': 'مراجعة الطلب',
    'checkout.step2': 'بيانات التوصيل',
    'checkout.next': 'التالي',
    'checkout.back': 'رجوع',
    'checkout.confirm': 'تأكيد وفتح واتساب',
    'checkout.name': 'الاسم الكامل',
    'checkout.phone': 'رقم الجوال',
    'checkout.phoneHint': 'مثال: 05XXXXXXXX',
    'checkout.address': 'عنوان التوصيل',
    'checkout.addressHint': 'الحي، الشارع، رقم المبنى، أقرب معلم',
    'checkout.addrType': 'طريقة إدخال العنوان',
    'checkout.addrType.text': 'العنوان التقليدي',
    'checkout.addrType.national': 'العنوان الوطني الموحد',
    'checkout.na.hint': 'تجد بيانات عنوانك الوطني في سُبل أونلاين أو توكلنا أو أبشر.',
    'checkout.na.building': 'رقم المبنى',
    'checkout.na.street': 'اسم الشارع',
    'checkout.na.secondary': 'الرقم الفرعي (الإضافي)',
    'checkout.na.district': 'الحي',
    'checkout.na.city': 'المدينة',
    'checkout.na.postal': 'الرمز البريدي',
    'checkout.na.unit': 'رقم الشقة أو الوحدة',
    'checkout.na.short': 'العنوان المختصر',
    'checkout.na.fourDigits': '4 أرقام',
    'checkout.na.fiveDigits': '5 أرقام',
    'checkout.na.shortHint': '4 حروف و4 أرقام، مثل RRRD2929',
    'checkout.err.na.building': 'رقم المبنى 4 أرقام.',
    'checkout.err.na.street': 'يرجى إدخال اسم الشارع.',
    'checkout.err.na.secondary': 'الرقم الفرعي 4 أرقام.',
    'checkout.err.na.district': 'يرجى إدخال اسم الحي.',
    'checkout.err.na.city': 'يرجى إدخال المدينة.',
    'checkout.err.na.postal': 'الرمز البريدي 5 أرقام.',
    'checkout.err.na.short': 'العنوان المختصر 4 حروف إنجليزية ثم 4 أرقام.',
    'checkout.notes': 'ملاحظات الطلب',
    'checkout.optional': '(اختياري)',
    'checkout.required': 'مطلوب',
    'checkout.err.name': 'يرجى إدخال الاسم الكامل.',
    'checkout.err.phone': 'يرجى إدخال رقم جوال سعودي صحيح (مثال: 05XXXXXXXX).',
    'checkout.err.address': 'يرجى إدخال عنوان توصيل واضح.',
    'checkout.done.title': 'رسالة طلبك جاهزة في واتساب',
    'checkout.done.text':
      'فتحنا واتساب ورسالة الطلب مكتوبة. لإرسال الطلب إلى المطعم اضغط زر «إرسال» داخل واتساب. لن يصل الطلب ما لم تُرسل الرسالة.',
    'checkout.done.reopen': 'فتح واتساب مرة أخرى',
    'checkout.done.clear': 'أرسلت الطلب — إفراغ السلة',
    'checkout.done.keep': 'العودة إلى الموقع',

    'wa.float': 'تواصل معنا عبر واتساب',
    'wa.greeting': 'مرحباً، أود الاستفسار عن مطعم قوت العراق.',

    'placeholder.photo': 'صورة مؤقتة',
    'alt.charcoal': '{name} — مشاوي على الفحم',
  },

  en: {
    'meta.title': 'Qoot Al Iraq | Iraqi Grill Restaurant & Delivery in Riyadh',
    'meta.description':
      'Authentic Iraqi grill restaurant in Riyadh: charcoal grills, Masgouf fish, Iraqi kebab and fresh Naimi lamb daily from our own farms. Visit us in Ad Dar Al Baida, or order delivery up to 15 km on WhatsApp.',
    'meta.ogImageAlt': 'Qoot Al Iraq, Iraqi grill restaurant in Riyadh: a table of grills, kubba and tannour bread',
    'preview.notice': 'Preview build — menu, prices and photography are temporary sample content.',
    'skip': 'Skip to content',

    'nav.home': 'Home',
    'nav.about': 'Our Story',
    'nav.recommendations': 'Recommendations',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.location': 'Location',
    'nav.reviews': 'Reviews',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.switchLang': 'العربية',
    'nav.switchLangLabel': 'التبديل إلى العربية',

    'hero.eyebrow': 'Authentic Iraqi cuisine · in the heart of the Kingdom',
    'hero.title': 'The Iraqi table,<br/><em>refined</em>',
    'hero.subtitle':
      'From the banks of the Tigris to your table — recipes passed down through generations, served with the warmth of Iraqi hospitality.',
    'hero.promise': 'Fresh Naimi lamb, every day, from our own farms',
    'hero.ctaMenu': 'Explore the menu',
    'hero.ctaOrder': 'Order on WhatsApp',
    'hero.scroll': 'Discover',

    'about.eyebrow': 'Our Story',
    'about.title': 'A Mesopotamian culinary heritage',
    'about.p1':
      'Iraqi cuisine is one of the oldest in the world — born between the Tigris and the Euphrates and shaped by centuries of Baghdad’s markets and courts. We bring that heritage to the Kingdom as it is: honest flavours and generous rituals.',
    'about.p2': '[Restaurant story — founders and beginnings — to be provided by the owner]',
    'about.pillar1.title': 'Ancestral recipes',
    'about.pillar1.text': 'Traditional dishes prepared the authentic Iraqi way.',
    'about.pillar2.title': 'Charcoal & tannour',
    'about.pillar2.text': 'Charcoal grills and tannour bread, as in Baghdad.',
    'about.pillar3.title': 'Iraqi hospitality',
    'about.pillar3.text': 'The generosity of the Iraqi table in every detail.',

    'menu.eyebrow': 'Menu',
    'menu.title': 'Our Menu',
    'menu.subtitle': 'Choose your dishes, add them to your order, then complete it on WhatsApp.',
    'menu.all': 'All',
    'menu.categories': 'Menu categories',
    'menu.add': 'Add',
    'menu.addAria': 'Add {name} to order',
    'menu.added': 'Added',
    'menu.inCart': 'In order: {qty}',
    'menu.from': 'From {price}',
    'currency.name': 'Saudi riyal',
    'cal.label': 'Calories',
    'cal.per100g': '{kcal} kcal per 100\u00a0g',
    'cal.item': '{kcal} kcal',
    'cal.size': '{kcal} kcal ({size})',
    'cal.tahini': '{kcal} kcal per 100\u00a0g with tahini, {without} kcal without',
    'allergen.label': 'Allergens',
    'allergen.none': 'No major allergens shown',
    'allergen.sesame': 'Sesame',
    'allergen.milk': 'Milk',
    'allergen.egg': 'Eggs',
    'allergen.gluten': 'Gluten (wheat)',
    'allergen.fish': 'Fish',
    'menu.addSizeAria': 'Add {name} — {size} to order',
    'menu.sizes': 'Sizes',

    'size.s': 'Small',
    'size.m': 'Medium',
    'size.l': 'Large',
    'size.p1': '¼ kg',
    'size.p1Note': 'Serves one',
    'size.p2': '½ kg',
    'size.fam': '1 kg',
    'size.half': 'Half',
    'size.whole': 'Whole',
    'size.fishWhole': 'Whole fish',
    'size.fishHalf': 'Half fish',
    'size.chickenWhole': 'Whole chicken',
    'size.chickenHalf': 'Half chicken',
    'addon.skewer': 'Extra skewer',
    'addon.priceTbd': 'price confirmed on WhatsApp',
    'addon.choose': 'Optional extras',

    'menuPage.metaTitle': 'Qoot Al Iraq Menu & Prices | Iraqi Grills in Riyadh',
    'menuPage.metaDescription':
      'Full Qoot Al Iraq menu with prices: Iraqi kebab and grills, Masgouf fish, dolma, mezze and sandwiches. Pick your dishes and order on WhatsApp.',
    'menuPage.back': 'Back to home',

    'allergensPage.metaTitle': 'Allergens in Qoot Al Iraq dishes',
    'allergensPage.metaDescription':
      'Allergen guide for Qoot Al Iraq dishes, grouped by type: sesame, gluten (wheat), milk, eggs and fish.',
    'allergensPage.eyebrow': 'Good to know',
    'allergensPage.title': 'Allergens',
    'allergensPage.subtitle':
      'Dishes grouped by allergen, taken from the restaurant’s menu. Any dish not listed here does not show these allergens.',
    'allergensPage.disclaimer':
      'Our dishes are prepared in one kitchen that uses sesame, tahini, milk, eggs, wheat and fish, so other items may contain traces. For any serious allergy, please let us know before ordering.',
    'allergensPage.source': 'Source: the allergens page of the restaurant’s menu.',
    'allergensPage.backToMenu': 'Back to the menu',
    'allergensPage.link': 'Allergens',
    'allergensPage.extra.bread': 'Bread (served with sandwiches)',
    'allergensPage.extra.laban': 'Yoghurt with cucumber',

    'cats.title': 'Menu Categories',
    'cats.subtitle': 'Choose a category and browse all of its dishes on the menu page.',
    'cats.browse': 'Browse category',
    'cats.fullMenu': 'View the full menu',
    'cats.count.one': '{count} dish',
    'cats.count.other': '{count} dishes',
    'cats.drinks.one': '{count} drink',
    'cats.drinks.other': '{count} drinks',

    'reco.eyebrow': 'From our kitchen',
    'reco.title': 'Our Recommendations',
    'reco.subtitle': 'Dishes we chose as your introduction to the Iraqi table — from the charcoal grill to slow-cooked classics.',
    'reco.featured': 'Our first pick',
    'reco.tag': 'Recommended',
    'reco.fullMenu': 'Browse the full menu',

    'chef.title': 'Chef’s Recommendations',

    'gallery.eyebrow': 'Gallery',
    'about.videoLabel': 'A short film from the Qoot Al Iraq kitchen: grill smoke, shaping the dough, tannour bread and the grill master over charcoal',
    'gallery.title': 'Moments at Qoot Al Iraq',
    'gallery.videoLabel': 'A short film of Qoot Al Iraq: the façade, the dining hall, the lounge seating, brass coffee pots and the details of the place',

    'location.eyebrow': 'Visit us',
    'location.title': 'Our Location',
    'location.directions': 'Directions on Google Maps',
    'location.viewMap': 'View on Google Maps',
    'location.mapPending': 'Map link added once the address is confirmed',
    'location.delivery': 'Delivery up to {km} km around the restaurant during opening hours; the delivery fee is confirmed on WhatsApp',

    'reviews.eyebrow': 'From our guests',
    'reviews.title': 'Customer Reviews',
    'reviews.subtitle': 'Our guests’ words describe our table best.',
    'reviews.google.title': 'What our customers say on Google',
    'reviews.google.kicker': 'Genuine reviews from Google Maps',
    'reviews.basedOn': 'Based on {count} Google reviews',
    'reviews.stars': '{rating} out of 5',
    'reviews.readAll': 'View all reviews on Google',
    'reviews.viewOnGoogle': 'View review on Google Maps',
    'reviews.more': 'Read more',
    'reviews.less': 'Show less',
    'reviews.loading': 'Loading reviews from Google…',
    'reviews.empty': 'No reviews to show right now.',
    'reviews.error': 'Reviews could not be loaded right now.',
    'reviews.retry': 'Try again',
    'reviews.note': 'Google provides up to 5 reviews here, selected by Google and not necessarily the newest. All reviews are on Google Maps.',
    'reviews.source': 'Reviews from',

    'footer.about': 'A fine Iraqi grill restaurant bringing authentic Iraqi cuisine to Saudi Arabia.',
    'footer.explore': 'Explore',
    'footer.contact': 'Contact',
    'footer.location': 'Address',
    'footer.hours': 'Opening hours',
    'footer.rights': 'All rights reserved.',
    'consent.label': 'Privacy',
    'consent.text': 'We use analytics tools to understand how the site is used and improve it. We never collect your name, number or address.',
    'consent.accept': 'Accept',
    'consent.decline': 'No, thanks',
    'consent.manage': 'Privacy preferences',
    'footer.phonePending': '[Phone number]',
    'footer.delivery': 'Delivery numbers',

    'cart.title': 'Your Order',
    'cart.open': 'View order',
    'cart.close': 'Close order',
    'cart.empty': 'Your order is empty',
    'cart.emptyHint': 'Add your favourite dishes from the menu.',
    'cart.browse': 'Browse the menu',
    'cart.subtotal': 'Subtotal',
    'cart.delivery': 'Delivery',
    'cart.deliveryTbd': 'Confirmed on WhatsApp',
    'cart.total': 'Total',
    'cart.checkout': 'Checkout',
    'cart.clear': 'Clear order',
    'cart.increase': 'Increase quantity',
    'cart.decrease': 'Decrease quantity',
    'cart.remove': 'Remove',
    'cart.items': '{count} items',
    'cart.view': 'View order',

    'checkout.title': 'Checkout',
    'checkout.close': 'Close',
    'checkout.step1': 'Review order',
    'checkout.step2': 'Delivery details',
    'checkout.next': 'Next',
    'checkout.back': 'Back',
    'checkout.confirm': 'Confirm & open WhatsApp',
    'checkout.name': 'Full name',
    'checkout.phone': 'Mobile number',
    'checkout.phoneHint': 'e.g. 05XXXXXXXX',
    'checkout.address': 'Delivery address',
    'checkout.addressHint': 'District, street, building number, nearest landmark',
    'checkout.addrType': 'How would you like to enter your address?',
    'checkout.addrType.text': 'Standard address',
    'checkout.addrType.national': 'Saudi National Address',
    'checkout.na.hint': 'Your National Address details are in SPL Online, Tawakkalna or Absher.',
    'checkout.na.building': 'Building number',
    'checkout.na.street': 'Street name',
    'checkout.na.secondary': 'Secondary (additional) number',
    'checkout.na.district': 'District',
    'checkout.na.city': 'City',
    'checkout.na.postal': 'Postal code',
    'checkout.na.unit': 'Apartment / unit number',
    'checkout.na.short': 'Short address',
    'checkout.na.fourDigits': '4 digits',
    'checkout.na.fiveDigits': '5 digits',
    'checkout.na.shortHint': '4 letters + 4 digits, e.g. RRRD2929',
    'checkout.err.na.building': 'The building number is 4 digits.',
    'checkout.err.na.street': 'Please enter the street name.',
    'checkout.err.na.secondary': 'The secondary number is 4 digits.',
    'checkout.err.na.district': 'Please enter the district.',
    'checkout.err.na.city': 'Please enter the city.',
    'checkout.err.na.postal': 'The postal code is 5 digits.',
    'checkout.err.na.short': 'The short address is 4 English letters followed by 4 digits.',
    'checkout.notes': 'Order notes',
    'checkout.optional': '(optional)',
    'checkout.required': 'required',
    'checkout.err.name': 'Please enter your full name.',
    'checkout.err.phone': 'Please enter a valid Saudi mobile number (e.g. 05XXXXXXXX).',
    'checkout.err.address': 'Please enter a clear delivery address.',
    'checkout.done.title': 'Your order message is ready in WhatsApp',
    'checkout.done.text':
      'We opened WhatsApp with your order pre-written. To send it to the restaurant, press “Send” inside WhatsApp — the order is not placed until you send the message.',
    'checkout.done.reopen': 'Open WhatsApp again',
    'checkout.done.clear': 'I sent it — clear order',
    'checkout.done.keep': 'Back to the site',

    'wa.float': 'Chat with us on WhatsApp',
    'wa.greeting': 'مرحباً، أود الاستفسار عن مطعم قوت العراق.',

    'placeholder.photo': 'Photo placeholder',
    'alt.charcoal': '{name}, charcoal-grilled',
  },
};

/** Returns a translator for the given locale. `{token}` placeholders are interpolated. */
export function useTranslations(lang) {
  const dict = ui[lang] ?? ui.ar;
  return (key, vars = {}) => {
    const str = dict[key] ?? ui.ar[key] ?? key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
  };
}

export function getDictionary(lang) {
  return ui[lang] ?? ui.ar;
}

/** Page paths per locale. The menu page lives at /menu/ and /en/menu/; a category is /menu/#<category-id>. */
export function pagePath(lang, page = 'home') {
  const base = locales[lang]?.path ?? '/';
  if (page === 'menu') return `${base}menu/`;
  if (page === 'allergens') return `${base}menu/allergens/`;
  return base;
}

export function menuUrl(lang, categoryId) {
  return categoryId ? `${pagePath(lang, 'menu')}#${categoryId}` : pagePath(lang, 'menu');
}

/** "4 أطباق" / "4 dishes" (or "19 مشروباً" / "19 drinks" for the drinks category) — follows the locale's plural rules. */
export function formatDishCount(count, lang = 'ar', categoryId = '') {
  const group = categoryId === 'drinks' ? 'cats.drinks' : 'cats.count';
  const key = `${group}.${new Intl.PluralRules(lang).select(count)}`;
  return useTranslations(lang)(getDictionary(lang)[key] ? key : `${group}.other`, { count });
}

/** Alt text of a dish photo: the dish name, plus "over charcoal" for grilled dishes (isCharcoalGrilled in menu.js). */
export function photoAlt(lang, name, charcoalGrilled = false) {
  return charcoalGrilled ? useTranslations(lang)('alt.charcoal', { name }) : name;
}

/** Plain-text price ("35 ر.س" / "SAR 35") — for the WhatsApp message and aria labels, where the symbol can't render. */
export function formatPrice(value, lang = 'ar') {
  const n = Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 });
  return lang === 'ar' ? `${n} ر.س` : `SAR ${n}`;
}

/**
 * Displayed price with the Saudi Riyal symbol (HTML string; render with set:html / innerHTML).
 * The symbol stands where «ر.س» / «SAR» was — left of the number in both languages
 * (after it in Arabic's right-to-left order, before it in English). Styles: .money / .riyal in global.css.
 */
export function formatPriceHtml(value, lang = 'ar') {
  const n = Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const symbol = `<span class="riyal" role="img" aria-label="${useTranslations(lang)('currency.name')}"></span>`;
  const amount = `<span class="money__num">${n}</span>`;
  return `<span class="money">${lang === 'ar' ? amount + symbol : symbol + amount}</span>`;
}
