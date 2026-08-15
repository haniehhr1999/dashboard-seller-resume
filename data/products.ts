import type { Product } from "../types/product";

export const products: Product[] = [
  {
    id: 1,

    title: "برنج طارم هاشمی ممتاز ۱۰ کیلویی",

    slug: "tarom-hashemi-rice-10kg",

    category: "مواد غذایی",

    subCategory: "برنج و غلات",

    shortDescription:
      "برنج طارم هاشمی درجه یک، مناسب فروشگاه‌ها، رستوران‌ها و مراکز پخش.",

    description:
      "برنج طارم هاشمی عرضه شده از مزارع شمال کشور تهیه شده و دارای عطر، طعم و کیفیت پخت بسیار مناسب است. این محصول برای سفارش‌های عمده فروشگاهی، رستورانی و شرکت‌های پخش ارائه می‌شود.",

    city: "مازندران",

    price: 1290000,

    priceType: "fixed",

    unit: "کیسه",

    stock: 840,

    minimumOrder: 10,

    brand: "شالیزار شمال",

    sku: "RICE-TH-10",

    shippingAvailable: true,

    verified: true,

    createdAt: "۱۴۰۵/۰۵/۲۳",

    seller: {
      id: 1,

      name: "بازرگانی شمال",

      slug: "bazargani-shomal",

      city: "مازندران",

      verified: true,

      rating: 4.8,

      successfulDeals: 1248,

      responseTime: "کمتر از ۲ ساعت",
    },

    specifications: [
      {
        title: "نوع برنج",
        value: "طارم هاشمی",
      },
      {
        title: "وزن بسته",
        value: "۱۰ کیلوگرم",
      },
      {
        title: "محل تولید",
        value: "مازندران",
      },
      {
        title: "درجه کیفیت",
        value: "ممتاز",
      },
      {
        title: "نوع بسته‌بندی",
        value: "کیسه لمینت",
      },
      {
        title: "مناسب برای",
        value: "فروشگاه و رستوران",
      },
    ],

    tags: [
      "برنج",
      "طارم",
      "هاشمی",
      "برنج شمال",
    ],
  },

  {
    id: 2,

    title: "روغن مایع آفتابگردان ۱۸ لیتری",

    slug: "sunflower-oil-18l",

    category: "مواد غذایی",

    subCategory: "روغن خوراکی",

    shortDescription:
      "روغن آفتابگردان عمده مناسب رستوران‌ها، فروشگاه‌ها و مراکز تهیه غذا.",

    description:
      "روغن آفتابگردان ۱۸ لیتری مناسب مصرف تجاری و عمده با امکان ارسال به سراسر کشور.",

    city: "تهران",

    price: 2310000,

    priceType: "daily",

    unit: "گالن",

    stock: 460,

    minimumOrder: 5,

    brand: "آفتاب",

    sku: "OIL-SF-18",

    shippingAvailable: true,

    verified: true,

    createdAt: "۱۴۰۵/۰۵/۲۲",

    seller: {
      id: 2,

      name: "پخش سپهر",

      slug: "pakhsh-sepehr",

      city: "تهران",

      verified: true,

      rating: 4.6,

      successfulDeals: 864,

      responseTime: "کمتر از ۱ ساعت",
    },

    specifications: [
      {
        title: "حجم",
        value: "۱۸ لیتر",
      },
      {
        title: "نوع روغن",
        value: "آفتابگردان",
      },
      {
        title: "نوع بسته‌بندی",
        value: "گالن",
      },
      {
        title: "مصرف",
        value: "خوراکی",
      },
    ],

    tags: [
      "روغن",
      "آفتابگردان",
      "رستورانی",
    ],
  },

  {
    id: 3,

    title: "شکر سفید کریستال ۵۰ کیلویی",

    slug: "white-sugar-50kg",

    category: "مواد غذایی",

    subCategory: "قند و شکر",

    shortDescription:
      "شکر سفید کریستال مناسب صنایع غذایی و مراکز پخش.",

    description:
      "شکر سفید صنعتی و مصرفی با بسته‌بندی ۵۰ کیلویی و امکان تامین تناژ بالا.",

    city: "اصفهان",

    price: null,

    priceType: "request",

    unit: "کیسه",

    stock: 1500,

    minimumOrder: 20,

    sku: "SUGAR-50",

    shippingAvailable: true,

    verified: false,

    createdAt: "۱۴۰۵/۰۵/۲۰",

    seller: {
      id: 3,

      name: "تجارت پارس",

      slug: "tejarat-pars",

      city: "اصفهان",

      verified: false,

      rating: 4.3,

      successfulDeals: 345,

      responseTime: "کمتر از ۴ ساعت",
    },

    specifications: [
      {
        title: "وزن",
        value: "۵۰ کیلوگرم",
      },
      {
        title: "نوع",
        value: "کریستال سفید",
      },
      {
        title: "بسته‌بندی",
        value: "کیسه",
      },
    ],

    tags: [
      "شکر",
      "قند",
      "مواد غذایی",
    ],
  },

  {
    id: 4,

    title: "عدس کانادایی درجه یک",

    slug: "canadian-lentil",

    category: "مواد غذایی",

    subCategory: "حبوبات",

    shortDescription:
      "عدس کانادایی با کیفیت صادراتی و امکان تامین عمده.",

    description:
      "عدس کانادایی تمیز و یکدست مناسب فروشگاه‌ها، شرکت‌های بسته‌بندی و مراکز پخش.",

    city: "تبریز",

    price: 98000,

    priceType: "negotiable",

    unit: "کیلوگرم",

    stock: 12000,

    minimumOrder: 100,

    shippingAvailable: true,

    verified: true,

    createdAt: "۱۴۰۵/۰۵/۱۸",

    seller: {
      id: 4,

      name: "بازرگانی آذران",

      slug: "azaran",

      city: "تبریز",

      verified: true,

      rating: 4.7,

      successfulDeals: 690,

      responseTime: "حدود ۲ ساعت",
    },

    specifications: [
      {
        title: "کشور تولید",
        value: "کانادا",
      },
      {
        title: "کیفیت",
        value: "درجه یک",
      },
      {
        title: "نوع عرضه",
        value: "فله",
      },
    ],

    tags: ["عدس", "حبوبات"],
  },

  {
    id: 5,

    title: "خرمای مضافتی ممتاز",

    slug: "premium-mazafati-dates",

    category: "کشاورزی",

    subCategory: "خرما و خشکبار",

    shortDescription:
      "خرمای مضافتی صادراتی با بسته‌بندی کارتنی.",

    description:
      "خرمای مضافتی درجه یک مناسب فروش داخلی و صادرات.",

    city: "کرمان",

    price: 175000,

    priceType: "fixed",

    unit: "کارتن",

    stock: 2500,

    minimumOrder: 20,

    shippingAvailable: true,

    verified: true,

    createdAt: "۱۴۰۵/۰۵/۱۵",

    seller: {
      id: 5,

      name: "نخل جنوب",

      slug: "nakhl-jonoub",

      city: "کرمان",

      verified: true,

      rating: 4.9,

      successfulDeals: 920,

      responseTime: "کمتر از ۲ ساعت",
    },

    specifications: [
      {
        title: "نوع",
        value: "مضافتی",
      },
      {
        title: "درجه",
        value: "ممتاز",
      },
      {
        title: "محل تولید",
        value: "بم",
      },
    ],

    tags: ["خرما", "مضافتی", "خشکبار"],
  },

  {
    id: 6,

    title: "پلی اتیلن سنگین HDPE",

    slug: "hdpe-polyethylene",

    category: "مواد اولیه",

    subCategory: "پلیمر",

    shortDescription:
      "مواد اولیه پلی اتیلن سنگین برای صنایع پلاستیک.",

    description:
      "پلی اتیلن سنگین مناسب تولیدکنندگان محصولات پلاستیکی و صنایع بسته‌بندی.",

    city: "تهران",

    price: null,

    priceType: "daily",

    unit: "تن",

    stock: 150,

    minimumOrder: 1,

    shippingAvailable: true,

    verified: true,

    createdAt: "۱۴۰۵/۰۵/۱۴",

    seller: {
      id: 6,

      name: "پلیمر پارس",

      slug: "polymer-pars",

      city: "تهران",

      verified: true,

      rating: 4.7,

      successfulDeals: 534,

      responseTime: "کمتر از ۳ ساعت",
    },

    specifications: [
      {
        title: "نوع",
        value: "HDPE",
      },
      {
        title: "نوع عرضه",
        value: "کیسه ۲۵ کیلویی",
      },
      {
        title: "کاربرد",
        value: "صنایع پلاستیک",
      },
    ],

    tags: ["پلیمر", "HDPE", "مواد اولیه"],
  },
];

export function getProductBySlug(
  slug: string,
) {
  return products.find(
    (product) => product.slug === slug,
  );
}