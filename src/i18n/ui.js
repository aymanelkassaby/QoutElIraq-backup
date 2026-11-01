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
    'meta.title': 'قوت العراق | مطعم عراقي فاخر في السعودية',
    'meta.description':
      'قوت العراق — تجربة طعام عراقية فاخرة في المملكة العربية السعودية. مسكوف على الحطب، قوزي، دولمة، وأطباق بغدادية أصيلة. اطلب الآن عبر واتساب.',
    'preview.notice': 'نسخة معاينة — القائمة والأسعار والصور بيانات تجريبية مؤقتة.',
    'skip': 'تخطَّ إلى المحتوى',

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

    'hero.eyebrow': 'مطبخ بغدادي أصيل · في قلب المملكة',
    'hero.title': 'مائدة العراق،<br/>بروحٍ فاخرة',
    'hero.subtitle':
      'من ضفاف دجلة إلى مائدتكم: وصفات توارثتها الأجيال، تُقدَّم بعناية وكرم الضيافة العراقية.',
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
    'about.pillar2.title': 'نار الحطب والتنور',
    'about.pillar2.text': 'مسكوف على الحطب وخبز التنور كما في بغداد.',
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

    'reco.eyebrow': 'مختارات مطبخنا',
    'reco.title': 'ترشيحاتنا ليك',
    'reco.subtitle': 'أطباق اخترناها لتكون بدايتك مع المائدة العراقية — من مشاوي الحطب إلى أطباق الطبخ الهادئ.',
    'reco.featured': 'اختيارنا الأول',
    'reco.tag': 'من ترشيحاتنا',
    'reco.fullMenu': 'تصفّح القائمة كاملة',

    'chef.eyebrow': 'من مطبخ الشيف',
    'chef.title': 'توصيات الشيف',
    'chef.quote': '[كلمة الشيف — تُضاف لاحقاً]',
    'chef.name': '[اسم الشيف]',
    'chef.role': 'الشيف التنفيذي',

    'gallery.eyebrow': 'المعرض',
    'gallery.title': 'لحظات من قوت العراق',

    'location.eyebrow': 'زورونا',
    'location.title': 'موقعنا',
    'location.directions': 'الاتجاهات على خرائط Google',
    'location.mapPending': 'رابط الخريطة يُضاف عند توفر العنوان',

    'reviews.eyebrow': 'آراء الضيوف',
    'reviews.title': 'ماذا يقول ضيوفنا',
    'reviews.placeholder': 'مثال مؤقت',

    'insta.eyebrow': 'تابعونا',
    'insta.title': 'قوت العراق على إنستغرام',
    'insta.follow': 'تابعنا على إنستغرام',
    'insta.pending': '[حساب إنستغرام — يُضاف لاحقاً]',

    'footer.about': 'مطعم عراقي فاخر يقدّم أصالة المطبخ البغدادي في المملكة العربية السعودية.',
    'footer.explore': 'استكشف',
    'footer.contact': 'تواصل معنا',
    'footer.location': 'العنوان',
    'footer.hours': 'ساعات العمل',
    'footer.rights': 'جميع الحقوق محفوظة.',
    'footer.phonePending': '[رقم الهاتف]',
    'footer.emailPending': '[البريد الإلكتروني]',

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
  },

  en: {
    'meta.title': 'Qout Al Iraq | Fine Iraqi Dining in Saudi Arabia',
    'meta.description':
      'Qout Al Iraq — a fine Iraqi dining experience in Saudi Arabia. Wood-fired masgouf, quzi, dolma and authentic Baghdadi dishes. Order via WhatsApp.',
    'preview.notice': 'Preview build — menu, prices and photography are temporary sample content.',
    'skip': 'Skip to content',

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

    'hero.eyebrow': 'Authentic Baghdadi cuisine · in the heart of the Kingdom',
    'hero.title': 'The Iraqi table,<br/><em>refined</em>',
    'hero.subtitle':
      'From the banks of the Tigris to your table — recipes passed down through generations, served with the warmth of Iraqi hospitality.',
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
    'about.pillar2.title': 'Wood fire & tannour',
    'about.pillar2.text': 'Wood-fired masgouf and tannour bread, as in Baghdad.',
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

    'reco.eyebrow': 'From our kitchen',
    'reco.title': 'Our Recommendations',
    'reco.subtitle': 'Dishes we chose as your introduction to the Iraqi table — from the wood-fire grill to slow-cooked classics.',
    'reco.featured': 'Our first pick',
    'reco.tag': 'Recommended',
    'reco.fullMenu': 'Browse the full menu',

    'chef.eyebrow': 'From the chef’s kitchen',
    'chef.title': 'Chef’s Recommendations',
    'chef.quote': '[A word from the chef — to be added]',
    'chef.name': '[Chef name]',
    'chef.role': 'Executive Chef',

    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'Moments at Qout Al Iraq',

    'location.eyebrow': 'Visit us',
    'location.title': 'Our Location',
    'location.directions': 'Directions on Google Maps',
    'location.mapPending': 'Map link added once the address is confirmed',

    'reviews.eyebrow': 'Guest reviews',
    'reviews.title': 'What our guests say',
    'reviews.placeholder': 'Placeholder',

    'insta.eyebrow': 'Follow us',
    'insta.title': 'Qout Al Iraq on Instagram',
    'insta.follow': 'Follow on Instagram',
    'insta.pending': '[Instagram account — to be added]',

    'footer.about': 'A fine Iraqi restaurant bringing authentic Baghdadi cuisine to Saudi Arabia.',
    'footer.explore': 'Explore',
    'footer.contact': 'Contact',
    'footer.location': 'Address',
    'footer.hours': 'Opening hours',
    'footer.rights': 'All rights reserved.',
    'footer.phonePending': '[Phone number]',
    'footer.emailPending': '[Email address]',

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

export function formatPrice(value, lang = 'ar') {
  const n = Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 });
  return lang === 'ar' ? `${n} ر.س` : `SAR ${n}`;
}
