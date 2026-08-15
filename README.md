# 🏪 بازار عمده | B2B Wholesale Marketplace

یک پلتفرم تحت وب برای ارتباط مستقیم **خریداران و فروشندگان عمده**، مدیریت محصولات، ثبت درخواست خرید، ارسال پیشنهاد قیمت، مذاکره و مدیریت معاملات B2B.

این پروژه با هدف ایجاد یک بازار آنلاین ساختاریافته برای کسب‌وکارهای عمده‌فروشی طراحی شده است تا فروشندگان بتوانند محصولات و ظرفیت فروش خود را معرفی کنند و خریداران نیز بتوانند نیازهای خرید خود را ثبت کرده و از فروشندگان مختلف پیشنهاد دریافت کنند.

---

# 📌 درباره پروژه

در بسیاری از معاملات عمده، فرآیند پیدا کردن تامین‌کننده، استعلام قیمت، مذاکره، ثبت سفارش و پیگیری مشتری همچنان از طریق تماس تلفنی، شبکه‌های اجتماعی و پیام‌رسان‌ها انجام می‌شود.

هدف این پروژه ایجاد یک فضای یکپارچه برای مدیریت این فرآیند است.

در این سیستم:

- فروشنده می‌تواند فروشگاه اختصاصی ایجاد کند.
- محصولات خود را ثبت و مدیریت کند.
- برای محصولات آگهی فروش ایجاد کند.
- درخواست‌های خرید مرتبط را مشاهده کند.
- برای خریداران پیشنهاد قیمت ارسال کند.
- مذاکرات و پیام‌ها را مدیریت کند.
- معاملات خود را پیگیری کند.
- مشتریان خود را در قالب CRM مدیریت کند.
- گزارش و تحلیل عملکرد فروش را مشاهده کند.

از طرف دیگر، خریداران نیز می‌توانند:

- محصولات مختلف را جستجو کنند.
- فروشندگان را بررسی کنند.
- درخواست خرید ثبت کنند.
- چند پیشنهاد قیمت دریافت کنند.
- پیشنهادها را مقایسه کنند.
- با فروشنده مذاکره کنند.
- معاملات خود را مدیریت کنند.

---

# 🎯 هدف پروژه

هدف اصلی، تبدیل فرآیند سنتی خرید و فروش عمده به یک فرآیند سریع‌تر، شفاف‌تر، قابل مدیریت‌تر، داده‌محور و قابل اعتمادتر است.

در نسخه‌های آینده، سامانه می‌تواند به یک پلتفرم کامل **Deal Making Platform** برای معاملات B2B تبدیل شود.

---

# 👥 انواع کاربران

## 🛒 خریدار | Buyer

خریدار می‌تواند:

- محصولات را جستجو کند.
- فروشندگان را مشاهده کند.
- درخواست خرید ثبت کند.
- پیشنهاد قیمت دریافت کند.
- پیشنهادها را مقایسه کند.
- با فروشندگان گفتگو کند.
- معاملات خود را مدیریت کند.
- فروشندگان مورد علاقه را ذخیره کند.

## 🏪 فروشنده | Seller

فروشنده می‌تواند:

- فروشگاه اختصاصی ایجاد کند.
- اطلاعات فروشگاه را مدیریت کند.
- محصولات ثبت کند.
- آگهی فروش ایجاد کند.
- درخواست‌های خرید مرتبط را مشاهده کند.
- پیشنهاد قیمت ارسال کند.
- Counter Offer ارسال یا دریافت کند.
- معاملات را مدیریت کند.
- مشتریان را مدیریت کند.
- پیام‌ها را مشاهده کند.
- آمار و گزارش فروش را بررسی کند.

## 🔄 خریدار و فروشنده | Both

ساختار سیستم به شکلی طراحی شده که یک کسب‌وکار می‌تواند همزمان خریدار و فروشنده باشد.

بنابراین یک شرکت برای خرید و فروش نیازی به ساخت دو حساب جداگانه ندارد.

---

# ✨ قابلیت‌های اصلی پروژه

## 🏠 صفحه اصلی

صفحه اصلی Marketplace شامل:

- Hero Slider
- معرفی سامانه
- جستجوی محصولات
- دسته‌بندی محصولات
- جدیدترین محصولات
- جدیدترین درخواست‌های خرید
- بخش ویژه خریداران
- بخش ویژه فروشندگان
- معرفی نحوه عملکرد سامانه
- CTA ثبت درخواست خرید
- CTA ایجاد فروشگاه
- Footer

Hero اصلی سایت با استفاده از **Swiper.js** ساخته شده است.

---

# 🔍 جستجو و مشاهده محصولات

مسیر:

```text
/products
```

قابلیت‌ها:

- مشاهده محصولات
- جستجوی محصول
- فیلتر بر اساس دسته‌بندی
- فیلتر بر اساس شهر
- مرتب‌سازی
- مرتب‌سازی بر اساس قیمت
- مشاهده قیمت عمده
- مشاهده حداقل سفارش
- مشاهده فروشنده
- مشاهده محل عرضه
- مشاهده وضعیت ارسال

---

# 📦 صفحه جزئیات محصول

مسیر:

```text
/products/[slug]
```

مثال:

```text
/products/tarom-hashemi-rice-10kg
```

اطلاعات قابل نمایش:

- نام محصول
- دسته‌بندی
- توضیح کوتاه
- توضیحات کامل
- قیمت عمده
- نوع قیمت
- حداقل سفارش
- موجودی
- واحد فروش
- محل عرضه
- شرایط ارسال
- مشخصات محصول
- SKU
- فروشنده
- امتیاز فروشنده
- تعداد معاملات موفق
- زمان پاسخگویی
- محصولات مشابه

همچنین امکان درخواست خرید، درخواست قیمت، ارسال پیام و مشاهده فروشگاه فروشنده در نظر گرفته شده است.

---

# 🏪 فروشگاه عمومی فروشنده

هر فروشنده دارای یک صفحه عمومی اختصاصی است.

مسیر:

```text
/store/[slug]
```

مثال:

```text
/store/pishro-kala
```

در این صفحه اطلاعات زیر نمایش داده می‌شود:

- نام فروشگاه
- لوگو
- تصویر Cover
- توضیحات فروشگاه
- وضعیت احراز
- سابقه فعالیت
- تعداد معاملات
- امتیاز
- زمان پاسخگویی
- محصولات فروشگاه
- مناطق ارسال
- اطلاعات تماس
- آدرس
- دسته‌بندی‌های فعالیت

فروشنده می‌تواند از داخل Dashboard روی «مشاهده فروشگاه» کلیک کند و فروشگاه عمومی خود را در یک Tab جدید مشاهده کند.

---

# 📊 داشبورد فروشنده

مسیر:

```text
/dashboard
```

داشبورد فروشنده شامل اطلاعات و KPIهای مهم کسب‌وکار است.

نمونه اطلاعات:

- فروش ماه جاری
- تعداد آگهی‌های فعال
- درخواست‌های خرید جدید
- مشتریان جدید
- نمودار فروش
- آخرین درخواست‌های خرید
- آخرین پیام‌ها
- پرفروش‌ترین محصولات

---

# 📦 مدیریت محصولات

مسیر:

```text
/dashboard/products
```

قابلیت‌ها:

- مشاهده محصولات
- افزودن محصول
- مدیریت موجودی
- مشاهده SKU
- مشاهده قیمت
- حداقل سفارش
- دسته‌بندی
- وضعیت موجودی
- ورود گروهی محصولات
- خروجی Excel

---

# 📢 آگهی‌های فروش

مسیر:

```text
/dashboard/listings
```

قابلیت‌ها:

- ایجاد آگهی فروش
- مشاهده آگهی‌های فعال
- مشاهده پیش‌نویس‌ها
- مشاهده آگهی‌های در انتظار تایید
- مشاهده آگهی‌های منقضی
- مشاهده تعداد بازدید
- مشاهده تعداد استعلام
- مدیریت وضعیت آگهی

---

# 🛒 درخواست‌های خرید

مسیر:

```text
/dashboard/purchase-requests
```

فروشنده می‌تواند درخواست‌های خرید خریداران را مشاهده کند.

اطلاعات هر درخواست:

- نام شرکت خریدار
- محصول
- مقدار
- مقصد
- بودجه
- Deadline
- وضعیت درخواست
- Match Score

امکان ارسال پیشنهاد قیمت نیز وجود دارد.

---

# 💰 پیشنهادها

مسیر:

```text
/dashboard/offers
```

قابلیت‌ها:

- پیشنهادهای ارسالی
- پیشنهادهای دریافتی
- Counter Offer
- پیشنهادهای تایید شده
- پیشنهادهای رد شده
- پیشنهادهای منقضی شده

هر پیشنهاد می‌تواند شامل قیمت واحد، مقدار، هزینه حمل، شرایط پرداخت، زمان تحویل و مدت اعتبار باشد.

---

# 🤝 معاملات

مسیر:

```text
/dashboard/deals
```

معاملات به صورت Pipeline قابل مشاهده هستند.

وضعیت‌های نمونه:

```text
جدید
در حال مذاکره
در انتظار پرداخت
آماده‌سازی
ارسال شده
تکمیل شده
```

اطلاعات معامله:

- خریدار
- محصول
- مقدار
- مبلغ
- وضعیت پرداخت
- وضعیت ارسال
- وضعیت معامله

---

# 👥 مدیریت مشتریان

مسیر:

```text
/dashboard/customers
```

این قسمت نقش CRM فروشنده را دارد.

اطلاعات مشتری:

- نام شرکت
- شهر
- مسئول خرید
- آخرین خرید
- مجموع خرید
- میانگین سفارش
- تعداد سفارش
- وضعیت مشتری

Labelهای نمونه:

```text
VIP
مشتری وفادار
جدید
نیاز به پیگیری
```

---

# 💬 پیام‌ها

مسیر:

```text
/dashboard/messages
```

سیستم پیام‌رسان برای ارتباط میان خریداران و فروشندگان طراحی شده است.

ساختار UI شامل:

- لیست گفتگوها
- صفحه Chat
- اطلاعات درخواست خرید
- اطلاعات معامله
- پیشنهاد قیمت داخل Chat

در نسخه Backend، این سیستم می‌تواند با WebSocket پیاده‌سازی شود.

---

# 📈 گزارش‌ها و تحلیل‌ها

مسیر:

```text
/dashboard/analytics
```

گزارش‌های قابل نمایش:

- کل فروش
- سود ناخالص
- میانگین سفارش
- Conversion Rate
- نمودار فروش
- سهم دسته‌بندی‌ها
- محصولات پرفروش
- عملکرد شهرها
- روند درخواست خرید
- Funnel فروش

---

# 🏪 پروفایل فروشگاه

مسیر:

```text
/dashboard/store-profile
```

فروشنده می‌تواند اطلاعات فروشگاه خود را مدیریت کند.

اطلاعات:

- نام فروشگاه
- لوگو
- Cover
- توضیحات
- اطلاعات شرکت
- شماره ثبت
- شناسه ملی
- دسته‌بندی فعالیت
- مناطق ارسال
- اطلاعات تماس
- آدرس
- مجوزها
- گالری

---

# ⚙️ تنظیمات

مسیر:

```text
/dashboard/settings
```

بخش‌های تنظیمات:

- حساب کاربری
- امنیت
- تغییر رمز عبور
- احراز هویت دو مرحله‌ای
- اعلان‌ها
- تیم و دسترسی‌ها
- صورتحساب
- تنظیمات سیستم
- حذف حساب

---

# 🔐 ورود و ثبت‌نام

مسیر:

```text
/auth
```

Login و Register در یک صفحه طراحی شده‌اند.

کاربر هنگام ثبت‌نام می‌تواند نوع حساب خود را انتخاب کند:

```text
خریدار
فروشنده
```

قابلیت‌های Auth:

- ورود با شماره موبایل
- ورود با Password
- نمایش / مخفی کردن Password
- ثبت‌نام
- انتخاب نوع کاربر
- فراموشی رمز عبور
- ورود با کد یکبار مصرف OTP

در آینده OTP از طریق سرویس SMS ارسال خواهد شد.

---

# 📝 وبلاگ و مجله

مسیر:

```text
/blogs
```

مجله سایت شامل:

- مقاله منتخب
- لیست مقالات
- جستجو
- دسته‌بندی
- فیلتر
- Newsletter

است.

---

# 📖 صفحه داخلی مقاله

مسیر:

```text
/blogs/[slug]
```

مثال:

```text
/blogs/wholesale-buying-guide
```

قابلیت‌ها:

- عنوان مقاله
- دسته‌بندی
- نویسنده
- تاریخ انتشار
- مدت زمان مطالعه
- محتوای بخش‌بندی‌شده
- Table of Contents
- Tagها
- اشتراک‌گذاری
- معرفی نویسنده
- مقالات مرتبط
- CTA ثبت درخواست خرید
- Dynamic Metadata

---

# 👥 لیست خریداران و فروشندگان

مسیر:

```text
/lists
```

در این صفحه تمام کسب‌وکارها در قالب یک جدول حرفه‌ای نمایش داده می‌شوند.

فیلترها:

- همه
- خریداران
- فروشندگان
- شهر
- وضعیت احراز
- مرتب‌سازی بر اساس امتیاز
- مرتب‌سازی بر اساس تعداد معاملات

اطلاعات جدول:

- کسب‌وکار
- نوع حساب
- مدیر
- موقعیت
- حوزه فعالیت
- تعداد معاملات
- حجم فعالیت
- Rating
- وضعیت
- مشاهده پروفایل

یک کسب‌وکار می‌تواند دارای Role زیر باشد:

```ts
buyer
seller
both
```

---

# ℹ️ صفحه درباره ما

مسیر:

```text
/about
```

این صفحه شامل معرفی پروژه، مشکل بازار عمده، راهکار سامانه، مزایای خریداران و فروشندگان، نحوه عملکرد سیستم، ارزش‌های پروژه، چشم‌انداز و CTA است.

---

# 📞 صفحه تماس با ما

مسیر:

```text
/contact
```

قابلیت‌ها:

- فرم تماس
- شماره تماس
- ایمیل
- ساعات پشتیبانی
- اطلاعات دفتر
- انتخاب موضوع پیام
- نقشه تعاملی

نقشه با استفاده از Leaflet، React Leaflet و OpenStreetMap پیاده‌سازی شده است.

---

# 🗺️ نقشه

برای نمایش موقعیت دفتر از:

```text
Leaflet
React Leaflet
OpenStreetMap
```

استفاده شده است.

به دلیل وابستگی Leaflet به Browser DOM، نقشه به صورت Client-side و با Dynamic Import لود می‌شود.

نمونه ساختار:

```tsx
const ContactMap = dynamic(
  () => import("@/components/contact/ContactMap"),
  {
    ssr: false,
  },
);
```

---

# 🧱 تکنولوژی‌های استفاده شده

## Next.js

Framework اصلی پروژه:

```text
Next.js
```

پروژه از معماری App Router استفاده می‌کند.

قابلیت‌های مورد استفاده:

- Server Components
- Client Components
- Dynamic Routes
- Nested Layouts
- Metadata API
- Dynamic Metadata
- Static Params
- Dynamic Import
- Routing

## React

برای ساخت Componentها و تعاملات UI استفاده شده است.

Hookهای فعلی پروژه شامل:

```text
useState
useMemo
```

هستند.

## TypeScript

تمام Componentها و مدل‌های داده با TypeScript نوشته شده‌اند.

مثال:

```ts
interface Product {
  id: number;
  title: string;
  slug: string;
  category: string;
  price: number | null;
}
```

## Tailwind CSS

استایل اصلی پروژه با Tailwind CSS پیاده‌سازی شده است.

مزایا:

- سرعت توسعه بالا
- Responsive Design
- طراحی Component-based
- کاهش CSS اضافی
- Design System منسجم

هویت بصری پروژه عمدتاً از رنگ‌های Dark Navy، Blue، White، Slate، Emerald، Orange و Red استفاده می‌کند.

## Swiper.js

برای اسلایدر Hero صفحه اصلی از Swiper.js استفاده شده است.

Moduleهای استفاده‌شده:

```text
Autoplay
Navigation
Pagination
A11y
```

## Leaflet

برای نمایش نقشه در صفحه تماس با ما از:

```text
leaflet
react-leaflet
```

استفاده شده است.

## Icons

برای آیکون‌های رابط کاربری از:

```text
lucide-react
react-icons
```

استفاده می‌شود.

## Package Manager

Package Manager پروژه:

```text
pnpm
```

است.

---

# 🗂️ ساختار کلی پروژه

```text
src/
│
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   ├── auth/
│   ├── about/
│   ├── contact/
│   ├── products/
│   │   ├── page.tsx
│   │   └── [slug]/
│   ├── blogs/
│   │   ├── page.tsx
│   │   └── [slug]/
│   ├── lists/
│   ├── store/
│   │   └── [slug]/
│   └── dashboard/
│       ├── layout.tsx
│       ├── page.tsx
│       ├── products/
│       ├── listings/
│       ├── purchase-requests/
│       ├── offers/
│       ├── deals/
│       ├── customers/
│       ├── messages/
│       ├── analytics/
│       ├── store-profile/
│       └── settings/
│
├── components/
│   ├── dashboard/
│   ├── home/
│   ├── products/
│   ├── blogs/
│   ├── lists/
│   ├── contact/
│   └── ui/
│
├── data/
├── types/
└── lib/
```

---

# 🧩 معماری Componentها

Componentهای Shared در مسیر:

```text
src/components
```

قرار دارند.

مثال:

```text
components/
│
├── dashboard/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   ├── StatCard.tsx
│   └── DashboardShell.tsx
│
├── products/
│   ├── ProductCard.tsx
│   └── ProductsClient.tsx
│
├── blogs/
│   ├── BlogCard.tsx
│   └── BlogsClient.tsx
│
├── lists/
│   └── BusinessesTable.tsx
│
└── contact/
    ├── ContactMap.tsx
    └── ContactMapLoader.tsx
```

---

# 📊 Mock Data

در مرحله فعلی پروژه Backend متصل نشده است.

برای توسعه UI از Mock Data استفاده می‌شود.

دیتاها در مسیر:

```text
src/data/
```

قرار دارند.

مثال:

```text
products.ts
blogs.ts
businesses.ts
store.ts
mock-data.ts
```

در آینده این فایل‌ها با API جایگزین خواهند شد.

---

# 🔌 Backend پیشنهادی

Backend نهایی پروژه می‌تواند با Stack زیر توسعه داده شود:

```text
NestJS
PostgreSQL
Prisma ORM
Redis
```

برای ارتباط Real-time:

```text
WebSocket
Socket.IO
```

برای ذخیره فایل:

```text
S3 Compatible Object Storage
```

برای Search پیشرفته:

```text
Meilisearch
```

یا:

```text
Elasticsearch
```

---

# 🗄️ Entityهای اصلی Backend

```text
User
Company
CompanyMember
Category
Product
ProductImage
Listing
PurchaseRequest
Offer
OfferRevision
Deal
Conversation
Message
Review
CustomerRelationship
CustomerNote
Favorite
Notification
CompanyDocument
```

---

# 🔄 فرآیند اصلی معامله

```text
Buyer
  ↓
Purchase Request
  ↓
Seller Offer
  ↓
Counter Offer
  ↓
Negotiation
  ↓
Offer Accepted
  ↓
Deal
  ↓
Payment
  ↓
Shipping
  ↓
Completed
  ↓
Review
```

---

# 🔐 سیستم اعتماد

در نسخه‌های آینده سیستم Trust می‌تواند شامل:

```text
Verified Business
Rating
Reviews
Successful Deals
Response Time
Business Documents
Trust Score
```

باشد.

---

# 🚀 نصب و اجرای پروژه

ابتدا Repository را Clone کنید:

```bash
git clone <repository-url>
```

وارد پروژه شوید:

```bash
cd wholesale-dashboard
```

Dependencyها را نصب کنید:

```bash
pnpm install
```

پروژه را در Development Mode اجرا کنید:

```bash
pnpm dev
```

سپس مرورگر را باز کنید:

```text
http://localhost:3000
```

---

# 📦 نصب Dependencyهای اصلی

```bash
pnpm add lucide-react
pnpm add react-icons
pnpm add swiper
pnpm add leaflet react-leaflet
pnpm add -D @types/leaflet
```

---

# 📜 Scripts

Development:

```bash
pnpm dev
```

Production Build:

```bash
pnpm build
```

Production Start:

```bash
pnpm start
```

Lint:

```bash
pnpm lint
```

---

# 🌐 Routeهای فعلی

## Public

```text
/
```

```text
/about
```

```text
/contact
```

```text
/auth
```

```text
/products
```

```text
/products/[slug]
```

```text
/store/[slug]
```

```text
/blogs
```

```text
/blogs/[slug]
```

```text
/lists
```

## Seller Dashboard

```text
/dashboard
/dashboard/products
/dashboard/listings
/dashboard/purchase-requests
/dashboard/offers
/dashboard/deals
/dashboard/customers
/dashboard/messages
/dashboard/analytics
/dashboard/store-profile
/dashboard/settings
```

---

# 📱 Responsive Design

صفحات پروژه به صورت Responsive طراحی شده‌اند.

Breakpointهای اصلی:

```text
Mobile
Tablet
Desktop
Large Desktop
```

Sidebar داشبورد در Desktop ثابت و در Mobile به صورت Drawer نمایش داده می‌شود.

---

# 🎨 Design System

هویت بصری پروژه بر اساس UI مدرن SaaS / Marketplace طراحی شده است.

رنگ‌های اصلی:

```text
Blue
Dark Navy
White
Slate
Emerald
Orange
Red
```

Componentها دارای:

- Rounded Corners
- Soft Shadows
- Hover Effects
- Responsive Layout
- Clean Typography

هستند.

---

# 🧠 قابلیت‌های آینده

## Smart Matching

تطبیق خودکار درخواست خرید با فروشندگان مرتبط بر اساس محصول، دسته‌بندی، شهر، مقدار، محدوده قیمت و سابقه فروشنده.

## Match Score

مثال:

```text
96% Match
```

## Trust Score

بر اساس:

```text
Verification
Reviews
Completed Deals
Response Time
Cancellation Rate
Business Age
```

## Price Intelligence

- قیمت بازار
- روند قیمت
- تغییر قیمت
- میانگین قیمت
- قیمت رقبا

## Demand Intelligence

- بیشترین کالاهای درخواستی
- شهرهای با تقاضای بالا
- تغییر تقاضا
- کالاهای Trending

## Smart Notifications

مثال:

```text
درخواست خرید جدیدی برای برنج ثبت شده است.
```

## Re-order Prediction

مثال:

```text
این مشتری احتمالاً طی ۷ روز آینده دوباره سفارش خواهد داد.
```

## Lead Scoring

امتیازدهی مشتریان و درخواست‌ها بر اساس احتمال تبدیل شدن به معامله.

## Advanced CRM

- Follow Up
- Customer Labels
- Customer Notes
- Purchase History
- Favorite Products
- Payment Preference
- Reorder Prediction

## Real-time Chat

ارتباط Real-time با استفاده از WebSocket و امکان ارسال Text، Image، File، Offer و Counter Offer در Chat.

---

# ⚠️ وضعیت فعلی پروژه

نسخه فعلی بیشتر روی:

```text
UI
UX
Frontend Architecture
Routing
Mock Data
Product Design
```

تمرکز دارد.

Backend، Authentication واقعی، Payment، Chat Real-time و Database هنوز به نسخه نهایی متصل نشده‌اند.

---

# 🛠️ Development Status

```text
Frontend          ✅ In Progress
UI Design         ✅ In Progress
Dashboard         ✅ Initial Version
Marketplace       ✅ Initial Version
Products          ✅ Initial Version
Store Profile     ✅ Initial Version
Blogs             ✅ Initial Version
Buyer/Seller List ✅ Initial Version
Contact Map       ✅ Initial Version

Backend           ⏳ Planned
Database          ⏳ Planned
Authentication    ⏳ Planned
OTP               ⏳ Planned
Real-time Chat    ⏳ Planned
Payment           ⏳ Planned
Smart Matching    ⏳ Planned
Trust Score       ⏳ Planned
```

---

# 🤝 Contribution

در صورت توسعه تیمی، پیشنهاد می‌شود برای هر قابلیت Branch جداگانه ایجاد شود.

مثال:

```text
feature/products
feature/auth
feature/dashboard
feature/chat
feature/offers
feature/deals
```

---

# 📌 نکات توسعه

- Componentهای قابل استفاده مجدد ایجاد شوند.
- Typeها در `types/` نگهداری شوند.
- Mock Data در `data/` قرار گیرد.
- منطق API در آینده داخل `services/` قرار گیرد.
- UI از Business Logic جدا باشد.
- از Duplicate Code جلوگیری شود.
- Server Component و Client Component آگاهانه انتخاب شوند.

---

# 📁 ساختار پیشنهادی برای اتصال Backend

```text
src/
│
├── services/
│   ├── auth.service.ts
│   ├── products.service.ts
│   ├── stores.service.ts
│   ├── listings.service.ts
│   ├── purchaseRequests.service.ts
│   ├── offers.service.ts
│   ├── deals.service.ts
│   ├── messages.service.ts
│   └── blogs.service.ts
│
├── types/
├── components/
├── app/
└── lib/
```

---

# 💡 Vision

هدف نهایی پروژه تنها ساخت یک سایت ثبت آگهی نیست.

چشم‌انداز پروژه تبدیل شدن به یک زیرساخت دیجیتال برای:

```text
Discovery
+
RFQ
+
Negotiation
+
Deal Management
+
CRM
+
Market Intelligence
```

در معاملات B2B است.

---

# 📄 License

License پروژه بر اساس تصمیم مالک پروژه تعیین خواهد شد.

---

# 👨‍💻 Project

```text
B2B Wholesale Marketplace
```

Built with:

```text
Next.js
React
TypeScript
Tailwind CSS
pnpm
Swiper
Leaflet
Lucide React
React Icons
```

---

<p align="center">
  ساخته شده برای ساده‌تر کردن ارتباط میان خریداران و فروشندگان عمده.
</p>
