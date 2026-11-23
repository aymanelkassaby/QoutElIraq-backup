# دليل تشغيل التحليلات — قوت العراق

الموقع فيه 3 أدوات بتشتغل مع بعض:

| الأداة | دورها |
|---|---|
| **Google Tag Manager (GTM)** | "الموزّع": بيستقبل كل أحداث الموقع وبيبعتها لـ GA4. |
| **Google Analytics 4 (GA4)** | "التقارير": عدد الزوار، مصادرهم، والـ funnel لحد الطلب على واتساب. |
| **Microsoft Clarity** | "الكاميرا": تسجيلات لجلسات الزوار، وخرائط الضغطات (heatmaps) والاسكرول. |

> **الحالة دلوقتي:** الكود جاهز في الموقع، بس **مقفول** لأن مفيش IDs لسه.
> أول ما تضيف الـ IDs في Cloudflare وتعمل نشر، التتبع وشريط الموافقة هيشتغلوا لوحدهم.
> طول ما مفيش IDs، الموقع شغال **بالظبط زي الأول**: مفيش شريط، ومفيش أي سكريبت تتبع.

---

## 1) إزاي النظام شغال (باختصار)

- **مفيش تتبع من غير موافقة.** أول ما الزائر يدخل يظهرله شريط صغير: «موافق / لا، شكراً».
  - **موافق:** بيتحمّل GTM (ومعاه GA4) و Clarity.
  - **لا:** مفيش أي حاجة بتتحمّل، والاختيار بيتحفظ.
  - يقدر يغيّر رأيه في أي وقت من زرار «تفضيلات الخصوصية» تحت في الفوتر.
  - لو المتصفح باعت إشارة "Global Privacy Control"، بنعتبرها رفض لحد ما الزائر يوافق بنفسه.
- **Google Consent Mode** بيبدأ بكل حاجة "denied"، وبعد الموافقة بيبقى `analytics_storage = granted` بس (مفيش إعلانات).
- **GA4 متركّب جوه GTM مش في الكود.** كده الـ page_view بيتحسب مرة واحدة ومفيش تكرار.
- **Clarity متركّب في الكود مباشرة** (مش من GTM)، علشان نتحكم في الإخفاء (masking) والموافقة. **ما تضيفوش تاني من GTM** علشان ما يتكررش.
- **الخصوصية:** مفيش أي حاجة من اللي العميل بيكتبها (الاسم، الجوال، العنوان، الملاحظات) بتتبعت لـ GA4 أو Clarity. فورم بيانات العميل عليه `data-clarity-mask="True"`، يعني Clarity مش بيسجّل أي حاجة جواه.

### الملفات

| الملف | فيه إيه |
|---|---|
| `src/data/analytics-config.js` | **المكان الوحيد** اللي بيتقري منه الـ IDs (مع التأكد من شكلها). |
| `astro.config.mjs` | تعريف المتغيرين `PUBLIC_GTM_ID` و `PUBLIC_CLARITY_ID`. |
| `src/components/Analytics.astro` | تحميل GTM و Clarity بعد الموافقة + Consent Mode. |
| `src/components/ConsentBanner.astro` | شريط الموافقة. |
| `src/scripts/analytics.js` | كل الأحداث اللي بتتبعت لـ `dataLayer`. |
| `src/scripts/checkout.js` | إشارات بسيطة لخطوات الطلب (رقم الخطوة، أسماء الخانات الغلط). **رسالة الواتساب ما اتغيرتش.** |
| `src/components/CheckoutModal.astro` | `data-clarity-mask` على فورم بيانات العميل. |
| `src/components/Footer.astro` | زرار «تفضيلات الخصوصية» (بيظهر بس لما التحليلات تشتغل). |
| `.env.example` | أسماء المتغيرات. |

---

## 2) إنشاء GA4

1. ادخل **https://analytics.google.com** بحساب جوجل **بتاع المطعم** (مش حسابك الشخصي لو ينفع).
2. **Admin** (الترس تحت على الشمال) ← **Create** ← **Account** ← اكتب اسم الحساب: `Qoot Al Iraq`.
3. **Property name:** `qootaliraq.com`. **Time zone:** Saudi Arabia. **Currency:** Saudi Riyal (SAR).
4. Business details: اختار Restaurants / Food، وحجم المطعم.
5. لما يسألك عن المنصة اختار **Web**:
   - Website URL: `https://qootaliraq.com`
   - Stream name: `Qoot website`
   - سيب **Enhanced measurement** شغال (ده اللي بيجيب page_view و scroll و session_start و first_visit و user_engagement لوحدهم).
6. هيظهرلك **Measurement ID** شكله `G-XXXXXXXXXX`. **انسخه.** ده هتحطه في GTM (مش في الموقع).
7. (مستحسن) جوه الـ stream: **Enhanced measurement ⚙ ← اقفل "Form interactions"**، لأن عندنا أحداث فورم أدق، وكده مفيش تكرار.

## 3) إنشاء GTM

1. ادخل **https://tagmanager.google.com** ← **Create Account**.
2. Account name: `Qoot Al Iraq` — Country: Saudi Arabia.
3. Container name: `qootaliraq.com` — Target platform: **Web** ← Create.
4. هيظهرلك ID شكله **`GTM-XXXXXXX`**. **ده اللي هتحطه في الموقع.**
5. لو ظهرلك كود تركيب: **تجاهله**، الموقع بيركّبه لوحده.

## 4) ربط GA4 بـ GTM

جوه الـ container (Workspace):

### أ) الـ Google tag (بيبعت page_view)
1. **Tags ← New ← Tag Configuration ← Google Tag**
2. **Tag ID:** الـ `G-XXXXXXXXXX` بتاع GA4.
3. **Triggering:** `Initialization - All Pages`
4. اسمه: `GA4 – Google tag` ← Save.

### ب) متغيرات الـ dataLayer
**Variables ← User-Defined Variables ← New ← Data Layer Variable**. اعمل واحد لكل اسم من دول (Data Layer Variable Name = نفس الاسم):

`menu_category` · `link_location` · `error_fields` · `error_count` · `address_type` · `currency` · `value` · `items_count` · `products_count` · `redirect_method`

### ج) Trigger لكل أحداث الموقع
1. **Triggers ← New ← Custom Event**
2. **Event name** (وعلّم على **Use regex matching**):
   ```
   ^(menu_view|menu_category_click|view_item_list|add_to_cart|remove_from_cart|view_cart|begin_checkout|checkout_review|checkout_form_start|checkout_validation_error|checkout_form_submit|whatsapp_order_click|whatsapp_redirect|whatsapp_contact_click)$
   ```
3. اسمه: `Site events` ← Save.

### د) Tag واحد يبعت الأحداث دي كلها لـ GA4
1. **Tags ← New ← Google Analytics: GA4 Event**
2. **Measurement ID:** نفس `G-XXXXXXXXXX`.
3. **Event Name:** `{{Event}}` (المتغير الجاهز "Event"، لو مش ظاهر فعّله من Variables ← Configure).
4. **More Settings ← Ecommerce ← علّم Send Ecommerce data ← Data source: Data Layer**
   (ده اللي بيبعت الأصناف والأسعار مع add_to_cart و begin_checkout وغيرهم).
5. **Event Parameters:** ضيف كل متغير من (ب): الاسم في Parameter Name، والقيمة `{{...}}`.
6. **Triggering:** `Site events` ← اسمه `GA4 – Site events` ← Save.

### هـ) الموافقة في GTM
**Admin ← Container Settings ← Enable consent overview**. الـ Google tag بيحترم `analytics_storage` لوحده، ومش محتاج حاجة زيادة.

### و) النشر
**Submit ← Publish**. (من غير Publish مفيش حاجة هتشتغل على الموقع الحقيقي.)

### ز) في GA4 بعد يوم من الشغل
- **Admin ← Events ← whatsapp_order_click ← Mark as key event.** ده "التحويل" الأساسي.
  (مش purchase. شوف قسم 10.)
- **Admin ← Custom definitions ← Create custom dimension** (Scope: Event) لكل واحد من:
  `menu_category`, `link_location`, `error_fields`, `address_type`, `redirect_method`
  و **custom metrics** لـ `items_count`, `products_count`, `error_count`.
  من غير الخطوة دي، الأرقام دي بتتسجل بس مش بتظهر في التقارير.

## 5) إنشاء Microsoft Clarity

1. ادخل **https://clarity.microsoft.com** ← Sign in (بحساب مايكروسوفت أو جوجل بتاع المطعم).
2. **New project** ← Name: `Qoot Al Iraq` ← Website URL: `https://qootaliraq.com` ← Category: Food / Restaurant.
3. لما يعرض طرق التركيب: **ما تركّبش من GTM**. خد الـ **Project ID** بس:
   - **Settings ← Overview ← Project ID** (حروف وأرقام، مثلاً `abcd1234ef`).
   - أو من كود التركيب: الكلمة اللي بعد `clarity.ms/tag/`.
4. **Settings ← Masking:** اختار **Balanced** (أو Strict لو عاوز أقصى أمان). الفورم أصلاً مخفي من الكود.
5. **Settings ← Setup ← Cookie consent:** سيبه شغال. الموقع بيبعت الموافقة لـ Clarity بنفسه (`consentv2`).
6. (اختياري) **Settings ← Setup ← Google Analytics integration:** اربطه بـ GA4، علشان تفتح تسجيلات Clarity من تقارير GA4.

## 6) فين تحط الـ IDs

### الموقع الحقيقي (Cloudflare Pages)
1. **dash.cloudflare.com ← Workers & Pages ← qouteliraq ← Settings ← Variables and Secrets**
2. **Add** (Type: Text، Environment: **Production**):
   - `PUBLIC_GTM_ID` = `GTM-XXXXXXX`
   - `PUBLIC_CLARITY_ID` = الـ Project ID بتاع Clarity
3. **مهم:** المتغيرات دي بتدخل الموقع **وقت البناء**. لازم تعمل نشر جديد بعد ما تضيفها:
   **Deployments ← آخر deployment ← ⋯ ← Retry deployment**، أو اعمل أي push.

### على جهازك (للتجربة)
اعمل ملف `.env` جنب `.env.example` (ما بيترفعش على git):
```
PUBLIC_GTM_ID=GTM-XXXXXXX
PUBLIC_CLARITY_ID=abcd1234ef
```
وبعدها `npm run build` و `npm run preview`.

> **ملحوظة:** GA4 **مالوش** متغير في الموقع. الـ `G-…` بيتحط في GTM بس (قسم 4)، علشان الأحداث ما تتبعتش مرتين.
> لو حطيت ID شكله غلط (مثلاً GTM من غير `GTM-`)، الموقع بيتجاهله وما بيحمّلش الأداة دي.

## 7) تجربة الأحداث

1. **GTM Preview:** في GTM اضغط **Preview** ← اكتب `https://qootaliraq.com` ← Connect.
   هيفتح الموقع ومعاه **Tag Assistant**.
2. في الموقع: اضغط **موافق** في الشريط. (من غير موافقة مش هيظهر حاجة، وده الطبيعي.)
3. امشي في الرحلة: افتح المنيو ← دوس على قسم ← ضيف صنف ← افتح السلة ← «إتمام الطلب» ← «التالي» ← اكتب في الفورم ← اضغط تأكيد وانت سايب خانة فاضية (خطأ) ← كمّل صح ← هيفتح واتساب (**ما تبعتش الرسالة**).
4. في Tag Assistant: كل حدث لازم يظهر مرة واحدة، و `GA4 – Site events` يكون **Fired**.
5. **GA4 DebugView:** في GA4: **Admin ← DebugView**. الأحداث بتظهر هنا طول ما الـ Preview شغال.
6. **تأكد من الخصوصية:** افتح أي حدث في DebugView. مش المفروض تلاقي اسم أو رقم أو عنوان، وخانة `error_fields` فيها **أسماء الخانات** بس (مثلاً `phone,address`).
7. **Clarity:** بعد ساعتين تقريباً هتلاقي الجلسة في **Recordings**. افتحها واتأكد إن خانات الفورم ظاهرة نجوم/مخفية.

## 8) الـ Funnel في GA4

**Explore ← Funnel exploration ← Steps:**

| # | الخطوة | الحدث |
|---|---|---|
| 1 | زيارة الموقع | `session_start` |
| 2 | شاف المنيو | `menu_view` |
| 3 | ضاف للسلة | `add_to_cart` |
| 4 | بدأ الطلب | `begin_checkout` |
| 5 | راجع الطلب | `checkout_review` |
| 6 | داس على طلب الواتساب | `whatsapp_order_click` |
| 7 | طلب مؤكَّد | *(مستقبلاً — قسم 10)* |

- **Open funnel** = ممكن يدخل من أي خطوة. **Closed** = لازم يبدأ من الأول. للبداية استخدم **Closed**.
- **Breakdown ← Session source / medium:** هيوريك أنهي مصدر (إنستجرام، جوجل، تيك توك…) بيجيب طلبات أكتر.
- الـ funnel بيوريك لكل خطوة: عدد اللي وصلوا، اللي خرجوا (abandonment)، ونسبة التحويل.
- **نسبة الموقع ← واتساب:** عدد مستخدمي `whatsapp_order_click` ÷ إجمالي المستخدمين (Reports ← Engagement ← Events).

**تقارير جاهزة مفيدة:**
- Reports ← Acquisition ← Traffic acquisition: مصادر الزيارات.
- Reports ← Engagement ← Pages and screens: أكتر الصفحات زيارة.
- Reports ← Engagement ← Landing page: الصفحات اللي الناس بتدخل منها.
- Reports ← Tech ← Overview: موبايل / كمبيوتر.
- Reports ← Retention / User attributes: زوار جداد وزوار راجعين.
- Reports ← Monetization ← Ecommerce purchases: الأصناف المضافة للسلة (من add_to_cart).

## 9) استخدام Clarity

- **Recordings:** فيديو لكل جلسة. فلتر بـ **Device** أو **Page** (مثلاً `/menu/`)، أو بـ **Smart events** زي "Rage clicks" و "Dead clicks". دول بيكشفوا الأزرار اللي بتلخبط الناس.
- **Heatmaps:** اختار الصفحة (`/menu/` مثلاً) ← **Click** (فين بيدوسوا) و **Scroll** (لحد فين بينزلوا).
- **Dashboard:** نظرة عامة: عدد الجلسات، Rage clicks، Quick backs، ومدة البقاء.
- البيانات بتاخد لحد ساعتين علشان تظهر.

## 10) الأحداث الموجودة وإيه اللي محتاج شغل بعدين

### ✅ موجودة ومُجرَّبة (على نسخة الجهاز)

| الحدث | إمتى | بيبعت إيه |
|---|---|---|
| `page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement` | تلقائي من GA4 (Enhanced measurement) | عدد الزوار، الجداد/الراجعين، المصادر، الأجهزة، صفحات الدخول |
| `menu_view` | فتح صفحة المنيو | — |
| `menu_category_click` | الضغط على قسم (شريط المنيو أو كروت الصفحة الرئيسية) | `menu_category`, `link_location` |
| `view_item_list` | قسم في المنيو فضل في نص الشاشة ثانية | أصناف القسم وأسعارها |
| `add_to_cart` | إضافة صنف (زرار الحجم، أو + في السلة) | الصنف، الحجم، السعر، الكمية، `value`، `SAR` |
| `remove_from_cart` | − أو حذف في السلة / مراجعة الطلب | نفس اللي فوق |
| `view_cart` | فتح السلة | كل الأصناف + الإجمالي |
| `begin_checkout` | فتح «إتمام الطلب» | كل الأصناف + الإجمالي |
| `checkout_review` | الضغط على «التالي» بعد مراجعة الطلب | `value`, `items_count`, `products_count` |
| `checkout_form_start` | أول كتابة في فورم البيانات | — |
| `checkout_validation_error` | تأكيد وفيه خانات غلط | `error_fields` (أسماء الخانات بس)، `error_count` |
| `checkout_form_submit` | تأكيد صحيح | `address_type` (عنوان عادي / وطني) |
| `whatsapp_order_click` | نفس اللحظة: طلب الواتساب | `value`, `currency`, `items_count`, `products_count` |
| `whatsapp_redirect` | فتح واتساب (تاب جديد / نفس التاب / «إعادة فتح واتساب») | نفس اللي فوق + `redirect_method` |
| `whatsapp_contact_click` *(إضافي)* | زرار الواتساب العائم أو لينك الفوتر (تواصل، مش طلب) | `link_location` |

**تحذير:** إن العميل فتح واتساب **مش معناه إنه طلب**. لازم يضغط إرسال جوه واتساب، والمطعم يأكد.
علشان كده **مفيش `purchase`**، ومش المفروض يتعمل غير لما يبقى في تأكيد حقيقي.

### ⏳ محتاجة شغل بعدين
- **`view_item` و `select_item`:** الموقع مالوش صفحة لكل صنف (كل الأصناف في صفحة المنيو). لو اتعمل صفحة/نافذة تفاصيل للصنف، بيتضافوا هناك.
- **الطلب المؤكَّد (خطوة 7):** فكرة تنفيذها:
  1. الموقع يحط **رقم طلب قصير** (مثلاً `Q-4821`) في رسالة الواتساب ويبعته مع `whatsapp_order_click` كـ `transaction_id`. (ده هيغيّر شكل الرسالة، فمحتاج موافقتك الأول.)
  2. صفحة بسيطة للموظفين (محمية بباسورد) فيها «تأكيد طلب Q-4821 بمبلغ …».
  3. الصفحة دي تبعت `purchase` لـ GA4 عن طريق **Measurement Protocol** من Cloudflare Worker، بالرقم والمبلغ بس، من غير أي بيانات عميل.
  4. ساعتها `purchase` يبقى خطوة 7 في الـ funnel، والإيراد الحقيقي يظهر في GA4.

## حدود لازم تعرفها
- **الأرقام هتبقى أقل من الحقيقة شوية:** اللي بيرفض أو ما بيختارش ما بيتحسبش. ده الطبيعي مع نظام الموافقة.
- الأحداث اللي حصلت **قبل** ما الزائر يوافق في نفس الصفحة بتتبعت بعد الموافقة. لو رفض، ما بيتبعتش حاجة خالص.
- لو المتصفح منع التاب الجديد وواتساب اتفتح في نفس الصفحة (`redirect_method = same_tab`)، ممكن نادراً الحدث ما يلحقش يتبعت.
- التجربة اللي اتعملت كانت على نسخة الجهاز بـ IDs تجريبية (`GTM-TESTONLY`). **وصول البيانات لـ GA4 و Clarity الحقيقيين لسه محتاج تجربة بعد ما تحط الـ IDs الحقيقية** (قسم 7).
