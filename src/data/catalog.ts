import type {
  Address,
  Article,
  Order,
  Product,
  QuestionItem,
  ReviewItem,
  SupportTicket,
  UserProfile,
  WalletTransaction,
} from '../types/store';

export const IMAGES = {
  heroFlagship:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWWjzloSf1RM4W8SJjLn_fy-yRNuXwBC43qf6D6aBlWbEk7dretdztSI4PECJ0NoEboB77UN-DCb97gF5Bnu-11fh1C3mqj_gDTt07qP0VfNlnoof-C3KFv3_XceITWykWMoyfWONnwMzvqxKe5PcxGR8D4z0VjAGpxInrsgXXCGxDAY3hqyeDXu7MkgYJgYB3aL59HhsH9O0b7pwhx1_vOJCdNfNwcA2ckjihZy_rngPOlOzkIRv-JyM10V9T',
  promoAccessories:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2pJ6zkUQoHxdhQc3e8VrjkkZSweav-NxuEg3QHdyry7oqrtrLImjOYGvk9pxJcGmncFMH9YgmZ2o--aSo94kLMGVGN4XSeE9-yQKgfKxZsDu4QZle98Dijz85g_989AxyqftvL_NhzydVIzthEnAc4eBfTGG8tag2aGU-aAhJ2y7iI8x_nGHEBOwgmOTZipCOL9SJDrLMdNyk8HwqK_9KLPRoIulzCgi_rZI5QT5D4u6_uNOf-UhHqHKkSqeNqfapaxo',
  iphone17Pro:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbNndpcuN1dPZ8vmBmUlFir5LkwPLvmKk3K7BJp3eEvzfY_TxGb9e1ivbYRxpwlgGma2lCcoGYuRzwedCNLAt7ffl6_ewqgAiBs_JYi4UPxkeRsRejg2r9lwi_Vs4lH8gO9pn3zmGUiYSwyn6WFBjHtqxPr8C2wI2pfRMvSUg-jq9mCk_Y5SB8cBUMdCboY_wqD89e9GmPqzfoZB2jSmBCrPMOf_O5wcDR9WzzDl4YJfZEjVAd2mM68QYvmWk',
  pocoX8Pro:
    'https://lh3.googleusercontent.com/aida/ALJJyrBiuGqNrzxoRoPdqhCHxpChS8xlMfP2D32K2MHE0CehH3sMQ_K9iZaf7nFNRprO9kAY403UMfIBHFcW3AYUcJA7hHHm4QdUDUYD64xVZfsPrs7w6emhGoveP9fLZEWAuiEtjZSTocfsz8UCN3PC4OhLnLGTJCI5Ix41qd82DIqHi6YI1GQhF8sXWfiYk8riKCU5-6PUHnLHHTfgjBp39iPjZVHCpI8B0oNM4tE4xGgx-NBp3uY5aD0kCjNVmg',
  galaxyS26Ultra:
    'https://lh3.googleusercontent.com/aida/ALJJyrBsBko-swf-CWWcc6UTOnucbVKNjkhtjvF-jHcV9_Ii86mHVtfk64kZcOes6ILH6sY0Pt-RVLOD5MaT6OXOQnJtKLj6YMzQ6ztlLjRvcqo9jmgTr7cUrUPuy6HyNT_FtB7uxstmNDp3foKfBAUTYYH-Eo1UIbbXQV-rWzP4iSfZyu_JTS0xaAE6yT4b8lVpaUeUFDhTXMccqI3MODgqiYc7WRt-afmrSK4npFy4Ig2fMzh5ak8Ncd8myDw3OJSZnTPp',
  xiaomi15Ultra:
    'https://lh3.googleusercontent.com/aida/ALJJyrCKuJN14Y_qbRMMWCO0vv2iuubcfob6iV34Ofdk_YowwFtBAlAKyNVABkH6jtmK8SNFwAc09vIYkxZvkPmK97RsSM_wBDyFtEeZrmBo_K8V0EeukhAyWRHeu9kxCaXVVlDGFs7JqQsb02iaYy10eQsozwXp-a8fyhQFdAfFuRzg8nzkJdogyE7RBVD6pLgEv9U62byIU1NsU1anePIonuMsha-jdbCR9CkWkUs_VFefzUTrpMlRokrfTO0ahbBAmg',
  honorMagic7:
    'https://lh3.googleusercontent.com/aida/ALJJyrAL_c5Ylsv8xL7PxByDz39XoQF0aTOswdBLa_PRoL15P_emI7nqQxElgDfYw79hQsQ3ZXePXzGG3UqdJZuh_aNctsgLEWQ0n52VZwlt_v0FozwEJ1GQuM5OGnoQ792usiiaUJsNFkTBCvxEqkUkCcMHXGiP_VkKYD3TdHt1le0Nl8TLOR7db31YRzrI_Mb2dHhUivTNygzbAu5yTCaVUi3_6HqraEDqv4euemvK9mIp9vCeN0B9SalRpfcak9Q1',
  galaxyA56:
    'https://lh3.googleusercontent.com/aida/ALJJyrDduhbgnyiZsoYPM21n9Gc1lPibrJ7iu6KRjgW7qPkOHaadHAbD2joRGQGSuzZTQkkelMRAxJD5PJomnowwPbpOD6Hid8Cgn1Y8yZjo9JGyhlz5bS612XdJOkQbfIzmwvDOcMYjXdQ5S6TONNpmaXYhupZG5U0pijwT9WAqJzXOzwRcWL5JW3b-tw_y326SsfStQ2h9J6ypDr4LHLVoNJ757HwTloLn1gaVRTIVdbZc4JtgrMMsM5Uc8vB-',
} as const;

export const BRANDS = [
  { id: 'Apple', label: 'Apple', icon: 'apple' as const, colorClass: 'text-navy' },
  { id: 'Samsung', label: 'Samsung', icon: 'smartphone' as const, colorClass: 'text-light-primary' },
  { id: 'Xiaomi', label: 'Xiaomi', icon: 'phone' as const, colorClass: 'text-warning' },
  { id: 'Redmi', label: 'Redmi', icon: 'settings' as const, colorClass: 'text-discount' },
  { id: 'Poco', label: 'Poco', icon: 'zap' as const, colorClass: 'text-navy' },
  { id: 'Honor', label: 'Honor', icon: 'sparkles' as const, colorClass: 'text-light-primary' },
  { id: 'Motorola', label: 'Motorola', icon: 'layers' as const, colorClass: 'text-navy' },
  { id: 'Nothing', label: 'Nothing', icon: 'circle' as const, colorClass: 'text-light-on-surface-variant' },
  { id: 'All', label: 'سایر برندها', icon: 'grid' as const, colorClass: 'text-light-primary' },
];

export const CITIES = ['تهران', 'مشهد', 'اصفهان', 'شیراز', 'تبریز', 'کرج', 'اهواز', 'رشت'];

export const PRODUCTS: Product[] = [
  {
    id: 'iphone-17-pro-max-256',
    name: 'گوشی موبایل اپل مدل iPhone 17 Pro Max ZAA',
    shortName: 'Apple iPhone 17 Pro Max',
    brand: 'Apple',
    image: IMAGES.iphone17Pro,
    price: 578749000,
    oldPrice: 613402000,
    discountPercent: 6,
    offerLabel: 'فروش ویژه',
    stockLabel: 'تنها ۲ عدد باقی مانده',
    stockTone: 'warning',
    rankLabel: 'رتبه ۲ فروش',
    badge: 'رجیستر شده',
    rating: 4.9,
    shortSpecs: '۲۵۶ گیگابایت | رم ۱۲ گیگابایت | رجیستر شده',
    description:
      'پرچم‌دار نسل جدید اپل با تراشه ۳ نانومتری A19 Pro، فریم تیتانیومی مقاوم و دوربین سه‌گانه ۴۸ مگاپیکسلی با زوم اپتیکال ۵ برابری. پارت نامبر ZAA دو سیم‌کارت همراه با رجیستری قانونی همتا.',
    sections: ['amazing', 'bestsellers', 'flagship'],
    specs: {
      chipset: 'Apple A19 Pro (۳ نانومتری)',
      camera: 'سه‌گانه ۴۸ مگاپیکسل + زوم ۵ برابری',
      battery: '۴۶۸۵ میلی‌آمپر | شارژ سریع ۴۰ وات',
      display: '۶.۹ اینچ LTPO Super Retina XDR ۱۲۰ هرتز',
      memory: '۲۵۶ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['تیتانیوم صحرایی', 'تیتانیوم مشکی', 'تیتانیوم طبیعی'],
    },
  },
  {
    id: 'poco-x8-pro-512',
    name: 'گوشی موبایل شیائومی مدل Poco X8 Pro 5G',
    shortName: 'Poco X8 Pro 5G',
    brand: 'Poco',
    image: IMAGES.pocoX8Pro,
    price: 175299000,
    oldPrice: 189530000,
    discountPercent: 8,
    offerLabel: 'پیشنهاد امروز',
    stockLabel: 'تنها ۳ عدد باقی مانده',
    stockTone: 'warning',
    rankLabel: 'رتبه ۳ فروش',
    badge: 'رجیستر شده',
    rating: 4.7,
    shortSpecs: '۵۱۲ گیگابایت | رم ۱۲ گیگابایت | دو سیم‌کارت',
    description:
      'انتخاب اول گیمرها با سیستم خنک‌کننده بخار پیشرفته، نمایشگر AMOLED ۱۲۰ هرتزی و شارژ سریع ۹۰ وات. طراحی باریک و خوش‌دست در کنار حافظه پرسرعت UFS 4.0.',
    sections: ['amazing', 'bestsellers'],
    specs: {
      chipset: 'Dimensity 8400 Ultra (۴ نانومتری)',
      camera: 'دوگانه ۵۰ مگاپیکسل OIS + اولتراواید ۸',
      battery: '۵۵۰۰ میلی‌آمپر | شارژ سریع ۹۰ وات',
      display: '۶.۶۷ اینچ AMOLED ۱۲۰ هرتز',
      memory: '۵۱۲ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['آبی یخی', 'مشکی گرافیتی', 'زرد پوکو'],
    },
  },
  {
    id: 'galaxy-s26-ultra-256',
    name: 'گوشی موبایل سامسونگ مدل Galaxy S26 Ultra',
    shortName: 'Samsung Galaxy S26 Ultra',
    brand: 'Samsung',
    image: IMAGES.galaxyS26Ultra,
    price: 134900000,
    oldPrice: 145000000,
    discountPercent: 7,
    offerLabel: 'تخفیف پرچم‌دار',
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    rankLabel: 'رتبه ۴ فروش',
    badge: 'رجیستر شده',
    rating: 4.8,
    shortSpecs: '۲۵۶ گیگابایت | رم ۱۲ گیگابایت | قلم S-Pen',
    description:
      'قوی‌ترین کهکشانی سامسونگ با پردازنده Snapdragon 8 Elite for Galaxy، مجموعه کامل ابزارهای هوش مصنوعی Galaxy AI، قلم S-Pen داخلی و دوربین ۲۰۰ مگاپیکسلی.',
    sections: ['amazing', 'bestsellers', 'flagship'],
    specs: {
      chipset: 'Snapdragon 8 Elite for Galaxy',
      camera: 'چهارگانه ۲۰۰ مگاپیکسل + زوم ۱۰ برابری',
      battery: '۵۰۰۰ میلی‌آمپر | شارژ سریع ۴۵ وات',
      display: '۶.۹ اینچ Dynamic AMOLED 2X ۱۲۰ هرتز',
      memory: '۲۵۶ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['مشکی تیتانیوم', 'خاکستری تیتانیوم', 'آبی یخی'],
    },
  },
  {
    id: 'xiaomi-15-ultra-512',
    name: 'گوشی موبایل شیائومی مدل Xiaomi 15 Ultra 5G',
    shortName: 'Xiaomi 15 Ultra 5G',
    brand: 'Xiaomi',
    image: IMAGES.xiaomi15Ultra,
    price: 96400000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'رجیستر شده',
    rating: 4.8,
    shortSpecs: 'حافظه ۵۱۲ گیگابایت | رم ۱۶ گیگابایت | دوربین لایکا',
    description:
      'غول عکاسی موبایل با همکاری مهندسی لایکا، سنسور اصلی ۱ اینچی و لنز تله‌فوتو پریسکوپی ۲۰۰ مگاپیکسلی. نمایشگر LTPO با روشنایی فوق‌العاده برای استفاده در نور مستقیم خورشید.',
    sections: ['newest', 'flagship'],
    specs: {
      chipset: 'Snapdragon 8 Elite (۳ نانومتری)',
      camera: 'چهارگانه ۵۰/۲۰۰ مگاپیکسل لایکا + سنسور ۱ اینچی',
      battery: '۵۴۱۰ میلی‌آمپر | شارژ سریع ۹۰ وات',
      display: '۶.۷۳ اینچ LTPO AMOLED ۲K',
      memory: '۵۱۲ گیگابایت | رم ۱۶ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['مشکی چرم مصنوعی', 'سفید سرامیکی', 'نقره‌ای کروم'],
    },
  },
  {
    id: 'honor-magic-7-pro',
    name: 'گوشی موبایل آنر مدل Magic 7 Pro 5G',
    shortName: 'Honor Magic 7 Pro',
    brand: 'Honor',
    image: IMAGES.honorMagic7,
    price: 78900000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'رجیستر شده',
    rating: 4.7,
    shortSpecs: 'حافظه ۵۱۲ گیگابایت | رم ۱۲ گیگابایت | نقره‌ای',
    description:
      'پرچم‌دار مدرن آنر با باتری پرظرفیت ۵۸۵۰ میلی‌آمپرساعتی سیلیکون-کربن، شارژ سیمی ۱۰۰ وات، مقاومت IP69 و سیستم تشخیص چهره سه‌بعدی.',
    sections: ['newest', 'flagship'],
    specs: {
      chipset: 'Snapdragon 8 Elite',
      camera: 'سه‌گانه ۵۰ + ۲۰۰ مگاپیکسل تله‌فوتو',
      battery: '۵۸۵۰ میلی‌آمپر | شارژ سریع ۱۰۰ وات',
      display: '۶.۸ اینچ LTPO OLED ۱۲۰ هرتز',
      memory: '۵۱۲ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['نقره‌ای قمری', 'مشکی ابریشمی', 'آبی آسمانی'],
    },
  },
  {
    id: 'galaxy-a56-256',
    name: 'گوشی موبایل سامسونگ مدل Galaxy A56 5G',
    shortName: 'Samsung Galaxy A56 5G',
    brand: 'Samsung',
    image: IMAGES.galaxyA56,
    price: 34200000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    rankLabel: 'رتبه ۱ فروش',
    badge: 'گارانتی ۱۸ ماهه',
    rating: 4.6,
    shortSpecs: 'حافظه ۲۵۶ گیگابایت | رم ۸ گیگابایت | سرمه‌ای',
    description:
      'پرفروش‌ترین میان‌رده سامسونگ با بدنه آلومینیومی، گواهی IP67، نمایشگر Super AMOLED شفاف و پشتیبانی نرم‌افزاری بلندمدت تا ۶ نسل.',
    sections: ['newest', 'bestsellers', 'budget'],
    specs: {
      chipset: 'Exynos 1580 (۴ نانومتری)',
      camera: 'سه‌گانه ۵۰ مگاپیکسل OIS',
      battery: '۵۰۰۰ میلی‌آمپر | شارژ سریع ۴۵ وات',
      display: '۶.۷ اینچ Super AMOLED ۱۲۰ هرتز',
      memory: '۲۵۶ گیگابایت | رم ۸ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['سرمه‌ای', 'گرافیتی', 'زیتونی'],
    },
  },
  {
    id: 'poco-x8-pro-256',
    name: 'گوشی موبایل شیائومی مدل Poco X8 Pro 5G',
    shortName: 'Poco X8 Pro 256GB',
    brand: 'Poco',
    image: IMAGES.pocoX8Pro,
    price: 28950000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'رجیستر شده',
    rating: 4.5,
    shortSpecs: 'حافظه ۲۵۶ گیگابایت | رم ۱۲ گیگابایت | آبی یخی',
    description:
      'نسخه اقتصادی‌تر پوکو X8 پرو با همان نمایشگر و سخت‌افزار پرسرعت گیمینگ؛ مناسب دانشجوها، تولیدکنندگان محتوا و کاربران پرمصرف.',
    sections: ['newest', 'budget'],
    specs: {
      chipset: 'Dimensity 8400 Ultra',
      camera: 'دوگانه ۵۰ مگاپیکسل OIS',
      battery: '۵۵۰۰ میلی‌آمپر | شارژ سریع ۹۰ وات',
      display: '۶.۶۷ اینچ AMOLED ۱۲۰ هرتز',
      memory: '۲۵۶ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['آبی یخی', 'مشکی'],
    },
  },
  {
    id: 'iphone-17-pro-max-512',
    name: 'گوشی موبایل اپل مدل iPhone 17 Pro Max 512GB',
    shortName: 'iPhone 17 Pro Max 512GB',
    brand: 'Apple',
    image: IMAGES.iphone17Pro,
    price: 645000000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'رجیستر شده',
    rating: 4.9,
    shortSpecs: 'تراشه A19 Pro | بدنه تیتانیوم | ۵۱۲ گیگابایت',
    description:
      'نسخه ۵۱۲ گیگابایتی آیفون ۱۷ پرو مکس ویژه عکاسان، تدوینگران و علاقه‌مندان به فیلم‌برداری ProRes Log با فضای ذخیره‌سازی بالا.',
    sections: ['flagship'],
    specs: {
      chipset: 'Apple A19 Pro (۳ نانومتری)',
      camera: 'سه‌گانه ۴۸ مگاپیکسل + زوم ۵ برابری',
      battery: '۴۶۸۵ میلی‌آمپر | شارژ سریع ۴۰ وات',
      display: '۶.۹ اینچ LTPO Super Retina XDR ۱۲۰ هرتز',
      memory: '۵۱۲ گیگابایت | رم ۱۲ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['تیتانیوم صحرایی', 'تیتانیوم مشکی'],
    },
  },
  {
    id: 'galaxy-a56-128',
    name: 'گوشی موبایل سامسونگ مدل Galaxy A56 128GB',
    shortName: 'Galaxy A56 128GB',
    brand: 'Samsung',
    image: IMAGES.galaxyA56,
    price: 31800000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'گارانتی ۱۸ ماهه',
    rating: 4.5,
    shortSpecs: '۱۲۸ گیگابایت | رم ۸ گیگابایت | گارانتی ۱۸ ماهه',
    description:
      'ارزش خرید عالی برای استفاده روزمره با صفحه‌نمایش باکیفیت، مقاومت در برابر آب و باتری دو روزه.',
    sections: ['budget'],
    specs: {
      chipset: 'Exynos 1580',
      camera: 'سه‌گانه ۵۰ مگاپیکسل OIS',
      battery: '۵۰۰۰ میلی‌آمپر | شارژ سریع ۴۵ وات',
      display: '۶.۷ اینچ Super AMOLED ۱۲۰ هرتز',
      memory: '۱۲۸ گیگابایت | رم ۸ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['سرمه‌ای', 'مشکی'],
    },
  },
  {
    id: 'poco-x8-pro-256-eco',
    name: 'گوشی موبایل شیائومی مدل Poco X8 Pro 8/256',
    shortName: 'Poco X8 Pro 8/256',
    brand: 'Redmi',
    image: IMAGES.pocoX8Pro,
    price: 26400000,
    stockLabel: 'موجود در انبار',
    stockTone: 'success',
    badge: 'اقتصادی گیمینگ',
    rating: 4.5,
    shortSpecs: '۲۵۶ گیگابایت | رم ۸ گیگابایت | اقتصادی گیمینگ',
    description:
      'گزینه‌ای هوشمندانه در بازه اقتصادی با نرخ نوسازی ۱۲۰ هرتزی و شارژ سریع مناسب بازی و وب‌گردی سنگین.',
    sections: ['budget'],
    specs: {
      chipset: 'Dimensity 8400 Ultra',
      camera: 'دوگانه ۵۰ مگاپیکسل',
      battery: '۵۵۰۰ میلی‌آمپر | شارژ سریع ۹۰ وات',
      display: '۶.۶۷ اینچ AMOLED ۱۲۰ هرتز',
      memory: '۲۵۶ گیگابایت | رم ۸ گیگابایت',
      warranty: '۱۸ ماهه شرکتی + رجیستری همتا',
      colors: ['آبی یخی', 'مشکی'],
    },
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'midrange-guide-1405',
    category: 'راهنمای خرید گوشی',
    title: 'بهترین گوشی‌های میان‌رده تا ۴۰ میلیون تومان در سال ۱۴۰۵',
    excerpt: 'بررسی ارزش خرید سری A سامسونگ در برابر گوشی‌های پوکو و ردمی.',
    readTime: 'مطالعه ۵ دقیقه',
    date: '۲۵ آذر ۱۴۰۵',
    paragraphs: [
      'در بازه قیمتی ۲۵ تا ۴۰ میلیون تومان، رقابت اصلی بین دو رویکرد متفاوت است: پایداری و پشتیبانی نرم‌افزاری سامسونگ در برابر قدرت سخت‌افزاری و سرعت شارژ شیائومی و پوکو.',
      'اگر اولویت شما دوربین متعادل، مقاومت در برابر آب (IP67) و دریافت آپدیت‌های اندروید تا چندین سال است، سری Galaxy A56 5G یکی از بی‌دردسرترین انتخاب‌های بازار ایران است.',
      'در مقابل، کاربران گیمر و کسانی که به دنبال نمایشگر روشن‌تر، رم بالاتر و شارژر ۹۰ واتی درون جعبه هستند، با خرید Poco X8 Pro 5G ارزش خرید بسیار بالاتری نسبت به هزینه پرداختی دریافت می‌کنند.',
    ],
    takeaways: [
      'برای استفاده روزمره و عکاسی پایدار: Galaxy A56 5G (نسخه ۲۵۶ گیگابایت)',
      'برای بازی‌های سنگین و سرعت شارژ بالا: Poco X8 Pro 5G',
      'پیش از خرید حتماً از وجود گارانتی ۱۸ ماهه و کد فعال‌سازی همتا مطمئن شوید.',
    ],
  },
  {
    id: 'camera-compare-flagship',
    category: 'مقایسه گوشی‌ها',
    title: 'مقایسه دوربین iPhone 17 Pro Max و Galaxy S26 Ultra',
    excerpt: 'کدام پرچم‌دار در عکاسی شب و فیلم‌برداری سینمایی عملکرد بهتری دارد؟',
    readTime: 'مطالعه ۷ دقیقه',
    date: '۲۱ آذر ۱۴۰۵',
    paragraphs: [
      'هر دو پرچم‌دار سال ۲۰۲۶ در اوج بلوغ عکاسی موبایلی قرار دارند اما امضای رنگی و کاربری هر کدام متفاوت است.',
      'آیفون ۱۷ پرو مکس در فیلم‌برداری ۴K Dolby Vision و مدیریت داینامیک‌رنج در نورهای متغیر همچنان مرجع اصلی تولیدکنندگان محتوا به شمار می‌رود. رنگ پوست در عکس‌های پرتره طبیعی و نزدیک به واقعیت است.',
      'در سوی دیگر، گلکسی S26 اولترا با سنسور ۲۰۰ مگاپیکسلی و لنزهای تله‌فوتوی قدرتمند تا زوم ۱۰ برابری، در عکاسی از سوژه‌های دور، جزئیات معماری و عکاسی شب با نوردهی هوشمند برتری محسوسی دارد.',
    ],
    takeaways: [
      'فیلم‌برداری حرفه‌ای و ثبات رنگ: iPhone 17 Pro Max',
      'زوم طولانی و ثبت جزئیات بالا در روز و شب: Galaxy S26 Ultra',
      'هر دو دستگاه دارای لرزش‌گیر اپتیکال نسل جدید هستند.',
    ],
  },
  {
    id: 'xiaomi-15-ultra-review',
    category: 'بررسی تخصصی موبایل',
    title: 'نقد و بررسی شیائومی ۱۵ اولترا؛ غول عکاسی با لنز لایکا',
    excerpt: 'آزمایش واقعی باتری، نمایشگر LTPO و کیفیت زوم اپتیکال.',
    readTime: 'مطالعه ۶ دقیقه',
    date: '۱۷ آذر ۱۴۰۵',
    paragraphs: [
      'شیائومی ۱۵ اولترا نشان می‌دهد که مرز بین دوربین‌های کامپکت حرفه‌ای و گوشی هوشمند تا چه اندازه باریک شده است. سنسور ۱ اینچی اصلی در کنار پروفایل‌های رنگی Authentic و Vibrant لایکا تصاویری با عمق و کنتراست خیره‌کننده ثبت می‌کند.',
      'در تست واقعی روزمره با روشنایی خودکار و اتصال 5G، باتری ۵۴۱۰ میلی‌آمپری به راحتی بیش از یک روز کامل کاری را پوشش می‌دهد و با شارژر ۹۰ واتی در کمتر از ۴۵ دقیقه به شارژ کامل می‌رسد.',
    ],
    takeaways: [
      'مجهز به سنسور ۱ اینچی لایکا و نمایشگر ۲K LTPO',
      'عملکرد خنک و پایدار با تراشه Snapdragon 8 Elite',
      'گزینه‌ای ایده‌آل برای علاقه‌مندان به عکاسی خیابانی و پرتره',
    ],
  },
  {
    id: 'hamta-registry-guide',
    category: 'اخبار تکنولوژی',
    title: 'نکات طلایی استعلام رجیستری و اصالت گوشی پیش از خرید',
    excerpt: 'چگونه پارت‌نامبر اصلی و کد فعال‌سازی همتا را به‌درستی بررسی کنیم؟',
    readTime: 'مطالعه ۴ دقیقه',
    date: '۱۰ آذر ۱۴۰۵',
    paragraphs: [
      'نخستین گام پیش از پرداخت هزینه یا باز کردن پلمپ گوشی، تطبیق شماره سریال IMEI درج‌شده روی جعبه با سامانه همتا از طریق کد دستوری #۷۷۷۷* است.',
      'همچنین توجه به پارت‌نامبر دستگاه (مانند ZAA برای آیفون‌های دو سیم‌کارت) و وجود کارت گارانتی معتبر ۱۸ ماهه باعث می‌شود از اصالت سخت‌افزاری، سلامت باتری و فعال‌سازی بی‌دردسر سیم‌کارت اطمینان حاصل کنید.',
    ],
    takeaways: [
      'همیشه کد IMEI جعبه و داخل گوشی را با هم تطبیق دهید.',
      'از تحویل گرفتن گوشی بدون فاکتور رسمی و کد فعال‌سازی همتا خودداری کنید.',
      'تمامی سفارش‌های امیر موبایل پیش از ارسال از نظر اصالت پلمپ بررسی می‌شوند.',
    ],
  },
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'امیرحسین رضایی',
  phone: '09123456789',
  email: 'amir.rezaei@mail.ir',
  nationalId: '0018452391',
};

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'AM-405812',
    date: '۲۷ آذر ۱۴۰۵',
    status: 'shipped',
    statusLabel: 'ارسال‌شده (در مسیر تحویل)',
    title: 'Samsung Galaxy S26 Ultra 256GB — مشکی تیتانیوم',
    subtitle: 'کد رهگیری: ۵۵۴۹۱۰۲۹۸۸۴۱۱ | گارانتی ۱۸ ماهه',
    total: 134900000,
    image: IMAGES.galaxyS26Ultra,
    trackingCode: '۵۵۴۹۱۰۲۹۸۸۴۱۱',
    step: 3,
  },
  {
    id: 'AM-398210',
    date: '۱۲ آذر ۱۴۰۵',
    status: 'delivered',
    statusLabel: 'تحویل‌شده',
    title: 'Xiaomi Poco X8 Pro 512GB — آبی یخی',
    subtitle: 'تحویل داده‌شده به گیرنده در تهران',
    total: 175299000,
    image: IMAGES.pocoX8Pro,
    step: 4,
  },
  {
    id: 'AM-406104',
    date: '۲۸ آذر ۱۴۰۵',
    status: 'pending',
    statusLabel: 'در انتظار پرداخت',
    title: 'Samsung Galaxy A56 5G 256GB — سرمه‌ای',
    subtitle: 'رزرو در انتظار تکمیل پرداخت اینترنتی',
    total: 34200000,
    image: IMAGES.galaxyA56,
    step: 1,
  },
];

export const INITIAL_ADDRESSES: Address[] = [
  {
    id: 'addr-default',
    title: 'منزل (پیش‌فرض)',
    city: 'تهران',
    fullAddress: 'تهران، سعادت‌آباد، بلوار دریا، خیابان صراف‌های جنوبی، پلاک ۲۴، واحد ۶',
    postalCode: '1998845111',
    recipient: 'امیرحسین رضایی',
    isDefault: true,
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    productName: 'Xiaomi Poco X8 Pro 512GB',
    status: 'approved',
    rating: 5,
    text: 'سرعت شارژ ۹۰ وات و کیفیت صفحه نمایش در این رده قیمتی فوق‌العاده است. ارسال امیر موبایل هم همان روز انجام شد.',
    date: '۱۵ آذر ۱۴۰۵',
  },
];

export const INITIAL_QUESTIONS: QuestionItem[] = [
  {
    id: 'q-1',
    question: 'آیا آیفون ۱۷ پرو مکس پارت نامبر ZAA دارای کد رجیستری همتا روی جعبه است؟',
    answer:
      'بله، تمامی گوشی‌های اپل با رجیستری قانونی همتا و کد فعال‌سازی اختصاصی به نام خریدار ارسال می‌شوند.',
    date: '۲۰ آذر ۱۴۰۵',
  },
];

export const INITIAL_WALLET_TX: WalletTransaction[] = [
  {
    id: 'TX-8821',
    title: 'افزایش اعتبار آنلاین کیف پول',
    date: '۲۲ آذر ۱۴۰۵',
    amount: 10000000,
    type: 'credit',
  },
  {
    id: 'TX-8790',
    title: 'کش‌بک خرید سفارش AM-398210',
    date: '۱۳ آذر ۱۴۰۵',
    amount: 2500000,
    type: 'credit',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TK-9041',
    subject: 'درخواست فاکتور رسمی برای سفارش AM-398210',
    body: 'لطفاً نسخه PDF فاکتور رسمی سفارش ارسال شود.',
    date: '۱۴ آذر ۱۴۰۵',
    status: 'closed',
    reply: 'فاکتور رسمی مهرشده صادر و به ایمیل شما ارسال شد.',
  },
];

export const INITIAL_WISHLIST_IDS = ['iphone-17-pro-max-256', 'xiaomi-15-ultra-512'];
export const INITIAL_COMPARE_IDS = ['iphone-17-pro-max-256', 'galaxy-s26-ultra-256'];
