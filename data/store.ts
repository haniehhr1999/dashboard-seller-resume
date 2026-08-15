import { StoreProfile } from "../types/store";

export const currentStore: StoreProfile = {
  id: 1,

  slug: "pishro-kala",

  name: "پخش کالا پیشرو",

  type: "فروشنده عمده",

  description:
    "پخش کالا پیشرو با بیش از ۸ سال سابقه در تامین و توزیع انواع کالاهای مصرفی، غذایی، بهداشتی و شوینده در سراسر کشور فعالیت می‌کند.",

  verified: true,

  rating: 4.8,

  reviewsCount: 236,

  yearsActive: 8,

  successfulDeals: 12458,

  responseTime: "کمتر از ۲ ساعت",

  phone: "۰۹۱۲۱۲۳۴۵۶۷",

  email: "info@pishrokala.ir",

  website: "www.pishrokala.ir",

  address: "تهران، خیابان شریعتی، خیابان ظفر، پلاک ۱۲۳",

  categories: [
    "مواد غذایی",
    "نوشیدنی",
    "شوینده و نظافت",
    "بهداشتی",
  ],

  shippingRegions: [
    "تهران",
    "البرز",
    "اصفهان",
    "قم",
    "خراسان رضوی",
  ],

  products: [
    {
      id: 1,
      name: "برنج طارم هاشمی ۱۰ کیلویی",
      category: "برنج و غلات",
      price: "۱,۲۹۰,۰۰۰ تومان",
      unit: "کیسه",
      minOrder: "۱۰ کیسه",
    },

    {
      id: 2,
      name: "روغن مایع آفتابگردان ۱۸ لیتری",
      category: "روغن خوراکی",
      price: "۲,۳۱۰,۰۰۰ تومان",
      unit: "گالن",
      minOrder: "۵ گالن",
    },

    {
      id: 3,
      name: "شکر سفید ۵۰ کیلویی",
      category: "قند و شکر",
      price: "۱,۲۹۰,۰۰۰ تومان",
      unit: "کیسه",
      minOrder: "۵ کیسه",
    },
  ],
};