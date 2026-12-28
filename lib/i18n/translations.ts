import { SupportedLanguage } from './types';

export interface Translations {
  common: {
    siteName: string;
    tagline: string;
    pricing: string;
    getStarted: string;
    orderNow: string;
    contactSupport: string;
    whatsappChat: string;
    searchPlaceholder: string;
    viewAll: string;
    live: string;
    popular: string;
    bestValue: string;
    included: string;
    connections: string;
    guarantee: string;
    instantActivation: string;
    currency: string;
    language: string;
    copy: string;
    copied: string;
    close: string;
    loading: string;
  };
  nav: {
    home: string;
    football: string;
    liveTv: string;
    movies: string;
    series: string;
    resellers: string;
    installationGuides: string;
    pricing: string;
    faq: string;
    about: string;
    contact: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleGradient: string;
    titleLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappCta: string;
    statChannels: string;
    statChannelsLabel: string;
    statVod: string;
    statVodLabel: string;
    statUptime: string;
    statUptimeLabel: string;
    statActivation: string;
    statActivationLabel: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  moroccoHighlight: {
    badge: string;
    title: string;
    description: string;
    sportsNote: string;
    paymentsTitle: string;
    ctaButton: string;
    cih: string;
    attijari: string;
    cashplus: string;
    wafacash: string;
    barid: string;
    cmi: string;
    paypal: string;
    crypto: string;
  };
  sports: {
    title: string;
    subtitle: string;
    liveBadge: string;
    exclusiveBadge: string;
    viewSchedule: string;
    watchLive: string;
    botola: string;
    botolaSub: string;
    ucl: string;
    uclSub: string;
    laliga: string;
    laligaSub: string;
    epl: string;
    eplSub: string;
  };
  liveChannels: {
    badge: string;
    title: string;
    subtitle: string;
    tabAll: string;
    tabSports: string;
    tabEntertainment: string;
    tabNews: string;
    tabMorocco: string;
    tabMovies: string;
    tabKids: string;
    exploreAll: string;
  };
  catalog: {
    moviesTitle: string;
    moviesBadge: string;
    moviesSubtitle: string;
    seriesTitle: string;
    seriesBadge: string;
    seriesSubtitle: string;
    action: string;
    drama: string;
    sciFi: string;
    comedy: string;
    trending: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    currencyNote: string;
    moroccoPaymentsDesc: string;
    month1: string;
    month3: string;
    month6: string;
    month12: string;
    perMonth: string;
    billedQuarterly: string;
    billedBiannually: string;
    billedAnnually: string;
    simultaneousDevices: string;
    selectPlan: string;
    compareTitle: string;
    compareSubtitle: string;
    stepsTitle: string;
    stepsSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  features: {
    title: string;
    subtitle: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    f4Title: string;
    f4Desc: string;
  };
  devices: {
    title: string;
    subtitle: string;
    firestick: string;
    androidTv: string;
    appleTv: string;
    smartTv: string;
    pcMac: string;
    magBox: string;
    codeLabel: string;
    installApp: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    rev1Text: string;
    rev1Author: string;
    rev1Loc: string;
    rev2Text: string;
    rev2Author: string;
    rev2Loc: string;
    rev3Text: string;
    rev3Author: string;
    rev3Loc: string;
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  checkout: {
    title: string;
    planSummary: string;
    billingPeriod: string;
    fullName: string;
    fullNamePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    deviceType: string;
    appPlayer: string;
    paymentMethod: string;
    submitCta: string;
    submitting: string;
    trustText: string;
    successTitle: string;
    successSubtitle: string;
    orderId: string;
    serverUrl: string;
    username: string;
    m3uUrl: string;
    openWhatsapp: string;
  };
  footer: {
    aboutText: string;
    location: string;
    product: string;
    support: string;
    legal: string;
    terms: string;
    privacy: string;
    refund: string;
    disclaimer: string;
    cookie: string;
    rights: string;
    disclaimerNotice: string;
    trustFast: string;
    trustDevices: string;
    trustServers: string;
    trustSupport: string;
    trustSupportSub: string;
    iboGuide: string;
  };
  homeConversion: {
    freeTrialCta: string;
    whatsappHelp: string;
    howItWorksBadge: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    cableBadge: string;
    cableTitle: string;
    cableOldLabel: string;
    cableOldPrice: string;
    cableNewLabel: string;
    cableNewPrice: string;
    cableSavings: string;
    cableCta: string;
    guaranteeBadge: string;
    networkBadge: string;
    networkTitle: string;
    networkDesc: string;
    networkSports: string;
    paymentsTitle: string;
    paymentsCta: string;
    faqBadge: string;
    faqTitle: string;
    faqSubtitle: string;
    faqViewAll: string;
    faqs: { q: string; a: string }[];
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  ar: {
    common: {
      siteName: 'iptvltd',
      tagline: 'البث التلفزيوني المميز وبدون تقطيع في المغرب والعالم',
      pricing: 'الأسعار',
      getStarted: 'اشترك الآن',
      orderNow: 'اطلب اشتراكك الآن',
      contactSupport: 'تواصل مع الدعم الفني',
      whatsappChat: 'تواصل عبر واتساب',
      searchPlaceholder: 'ابحث عن القنوات والمباريات والأفلام...',
      viewAll: 'عرض الكل',
      live: 'مباشر',
      popular: 'الأكثر طلباً',
      bestValue: 'أفضل توفير',
      included: 'مشمول',
      connections: 'أجهزة متزامنة',
      guarantee: 'ضمان الجودة وبدون تقطيع',
      instantActivation: 'تفعيل فوري خلال 5 دقائق',
      currency: 'العملة',
      language: 'اللغة',
      copy: 'نسخ',
      copied: 'تم النسخ!',
      close: 'إغلاق',
      loading: 'جاري التحميل...',
    },
    nav: {
      home: 'الرئيسية',
      football: 'مباريات اليوم',
      liveTv: 'القنوات المباشرة',
      movies: 'الأفلام',
      series: 'المسلسلات',
      resellers: 'الموزعين',
      installationGuides: 'طرق التشغيل',
      pricing: 'الأسعار',
      faq: 'الأسئلة الشائعة',
      about: 'من نحن',
      contact: 'اتصل بنا',
    },
    hero: {
      badge: '🌍 #1 iptvltd • بث 4K فائق السرعة مضاد للتقطيع',
      titleLine1: 'وفّر 85% من فواتير القنوات —',
      titleGradient: 'شاهد +25,000 قناة مباشرة و4K خلال 5 دقائق',
      titleLine2: 'للرياضة والأفلام والمسلسلات على كل أجهزتك',
      description:
        'الدوري الإنجليزي، دوري الأبطال، NFL وNBA وUFC PPV مع +120,000 فيلم ومسلسل على Fire TV وSamsung وLG وApple TV والهواتف — بدون عقود مع تجربة مجانية 24 ساعة.',
      primaryCta: 'اختر باقتك الآن (ابتداءً من $10.99)',
      secondaryCta: 'استعراض القنوات',
      whatsappCta: 'تفعيل فوري عبر واتساب',
      statChannels: '+25,000',
      statChannelsLabel: 'قناة فضائية حية',
      statVod: '+120,000',
      statVodLabel: 'فيلم ومسلسل 4K',
      statUptime: '99.9%',
      statUptimeLabel: 'ثبات الخوادم Anti-Freeze',
      statActivation: '5 دقائق',
      statActivationLabel: 'متوسط سرعة التفعيل',
      trust1: 'تفعيل فوري ومؤكد خلال 5 دقائق',
      trust2: 'خوادم عالمية فائقة السرعة (أمريكا، بريطانيا، أوروبا)',
      trust3: 'ضمان استرجاع الأموال لمدة 7 أيام ودعم 24/7',
    },
    moroccoHighlight: {
      badge: 'شبكة سيرفرات عالمية عالية السرعة ⚡',
      title: 'مصمم لأعلى استقرار في أمريكا وبريطانيا وأوروبا والعالم',
      description:
        'سيرفرات iptvltd مزودة بتقنية Anti-Freeze المتطورة وعقد CDN متعددة لضمان بث 60FPS مستقر بدون تقطيع أثناء أهم المباريات والأفلام.',
      sportsNote: 'تغطية شاملة لدوري أبطال أوروبا، الدوري الإنجليزي، الليغا، NFL، NBA وUFC PPV بجودة 4K.',
      paymentsTitle: 'طرق الدفع العالمية الآمنة المعتمدة:',
      ctaButton: 'احصل على التفعيل الفوري عبر واتساب',
      cih: 'بطاقة بنكية (Visa / Mastercard)',
      attijari: 'PayPal & Venmo',
      cashplus: 'Apple Pay & Google Pay',
      wafacash: 'Cash App & Zelle',
      barid: 'تحويل بنكي سريع',
      cmi: 'بطاقة الخصم والائتمان',
      paypal: 'PayPal',
      crypto: 'العملات الرقمية (USDT / BTC)',
    },
    sports: {
      title: 'البث الرياضي المباشر بجودة 4K و FHD',
      subtitle: 'تابع جميع البطولات العالمية والمحلية دون تأخير أو تقطيع',
      liveBadge: 'مباشر اليوم',
      exclusiveBadge: '4K حصري',
      viewSchedule: 'جدول المباريات الكامل',
      watchLive: 'مشاهدة البث',
      botola: 'البطولة الاحترافية المغربية Inwi',
      botolaSub: 'الرجاء، الوداد، الجيش الملكي وجميع الأندية المغربية',
      ucl: 'دوري أبطال أوروبا',
      uclSub: 'أقوى مواجهات أندية النخبة الأوروبية',
      laliga: 'الدوري الإسباني (LaLiga)',
      laligaSub: 'كلاسيكو الأرض ومباريات ريال مدريد وبرشلونة',
      epl: 'الدوري الإنجليزي الممتاز',
      eplSub: 'قمم البريميرليغ بأعلى جودة وصوت محيطي',
    },
    liveChannels: {
      badge: 'دليل البث المباشر',
      title: 'قنوات عالمية ومغربية وعربية شاملة',
      subtitle: 'اختر باقتك المفضلة وتنقل بين الرياضة، الأخبار، الترفيه، وقنوات الأطفال',
      tabAll: 'جميع القنوات',
      tabSports: 'رياضة (Sports)',
      tabEntertainment: 'ترفيه ومنوعات',
      tabNews: 'أخبار',
      tabMorocco: 'قنوات المغرب 🇲🇦',
      tabMovies: 'سينما وأفلام',
      tabKids: 'أطفال وكارتون',
      exploreAll: 'استعراض الدليل الإلكتروني الكامل (EPG)',
    },
    catalog: {
      moviesTitle: 'مكتبة الأفلام 4K',
      moviesBadge: 'أكثر من 60,000 فيلم بجودة 4K',
      moviesSubtitle: 'أحدث الأفلام الحصرية وأفلام هوليوود والسينما العالمية بدقة 4K HDR ومترجمة',
      seriesTitle: 'مكتبة المسلسلات الكاملة',
      seriesBadge: 'مواسم كاملة • أكثر من 15,000 مسلسل',
      seriesSubtitle: 'مكتبة مسلسلات متكاملة مع جميع الحلقات المترجمة والمدبلجة وصوت محيطي',
      action: 'أكشن وإثارة',
      drama: 'دراما',
      sciFi: 'خيال علمي',
      comedy: 'كوميديا',
      trending: 'الأكثر مشاهدة الآن',
    },
    pricing: {
      badge: 'أسعار شفافة بالدرهم المغربي • بدون أي رسوم خفية',
      title: 'اختر خطة الاشتراك المناسبة لك',
      subtitle:
        'تشمل جميع الاشتراكات قنوات 4K و FHD وباقة beIN Sports، مكتبة VOD متجددة يومياً، ودعم فني متاح 24/7 لمساعدتك على الإعداد فوراً.',
      currencyNote: 'الأسعار موضحة بالدولار الأمريكي ($) بدون رسوم خفية.',
      moroccoPaymentsDesc: 'نوفر لك جميع تسهيلات الدفع في المغرب دون حاجة لحساب بالعملة الصعبة',
      month1: 'شهر واحد',
      month3: '3 أشهر',
      month6: '6 أشهر',
      month12: '12 شهر (سنة كاملة VIP)',
      perMonth: 'شهرياً',
      billedQuarterly: 'كل 3 أشهر',
      billedBiannually: 'كل 6 أشهر',
      billedAnnually: 'اشتراك سنوي كامل (أعلى توفير)',
      simultaneousDevices: 'يدعم أجهزة متعددة متزامنة',
      selectPlan: 'اختر هذه الباقة',
      compareTitle: 'مقارنة مواصفات الباقات',
      compareSubtitle: 'تفاصيل دقيقة لمساعدتك على اختيار المدة الأنسب لاحتياجاتك الترفيهية.',
      stepsTitle: 'خطوات تفعيل سهلة وسريعة في 3 خطوات',
      stepsSubtitle: 'يعمل على أجهزة التلفاز الذكية، فايرستيك، الهواتف، والكمبيوتر.',
      step1Title: 'اختر باقة اشتراكك',
      step1Desc: 'حدد المدة المناسبة (1، 3، 6 أو 12 شهراً) وفق عدد الأجهزة والميزانية.',
      step2Title: 'أكد طلبك عبر الواتساب أو الموقع',
      step2Desc: 'أدخل معلوماتك واختر التطبيق المفضل لديك (IBO Player، IPTV Smarters، إلخ).',
      step3Title: 'استلم بيانات السيرفر وشاهد فوراً',
      step3Desc: 'يصلك كود Xtream ورابط M3U خلال دقائق مع شرح مفصل بالفيديو لكيفية التشغيل.',
    },
    features: {
      title: 'لماذا يختار الآلاف iptvltd؟',
      subtitle: 'بنية تحتية متطورة وخوادم مخصصة لأفضل تجربة مشاهدة',
      f1Title: 'تفعيل فوري وآلي',
      f1Desc: 'احصل على بيانات حسابك ورابط القائمة M3U عبر واتساب والبريد خلال 5 إلى 15 دقيقة فقط.',
      f2Title: 'توافق شامل مع جميع الأجهزة',
      f2Desc: 'يدعم Firestick، Smart TV (سامسونج، إل جي)، هواتف أندرويد وآيفون، وأجهزة الحاسوب.',
      f3Title: 'سيرفرات فائقة ومضادة للتقطيع (Anti-Freeze)',
      f3Desc: 'سيرفرات تيار عالية السرعة مع سيرفرات بديلة تضمن استقرار البث أثناء مباريات الذروة.',
      f4Title: 'دعم فني مغربي حقيقي 24/7',
      f4Desc: 'فريق دعم تقني يتحدث العربية والفرنسية والدارجة المغربية جاهز لحل أي استفسار فوراً.',
    },
    devices: {
      title: 'متوافق مع كل شاشاتك وأجهزتك المفضلة',
      subtitle: 'انقر على جهازك لتحميل تطبيق IBO Player مباشرة أو الحصول على كود التثبيت',
      firestick: 'أمازون فاير ستيك (Fire TV Stick)',
      androidTv: 'أجهزة أندرويد وتلفزيونات Google TV',
      appleTv: 'أبل تي في (Apple TV) والآيفون',
      smartTv: 'شاشات سامسونج وإل جي الذكية',
      pcMac: 'أجهزة ويندوز وماك بوك',
      magBox: 'أجهزة MAG و Formuler',
      codeLabel: 'كود Downloader: 481220',
      installApp: 'تحميل التطبيق',
    },
    testimonials: {
      title: 'آراء مشتركي iptvltd في المغرب والخارج',
      subtitle: 'تقييمات موثقة من مشتركينا عبر مختلف الأجهزة والشبكات',
      rev1Text: 'أفضل سيرفر جربته في المغرب مع اتصالات المغرب فايبر. مباريات دوري الأبطال والبطولة بدون أي تقطيع ودقة 4K رائعة جداً. تعامل وتفعيل سريع على الواتساب.',
      rev1Author: 'حمزة التازي',
      rev1Loc: '🇲🇦 الدار البيضاء، المغرب',
      rev2Text: 'خدمة ممتازة وسريعة على تلفزيون سامسونج مع IBO Player. القنوات الرياضية والفرنسية تعمل بثبات عالي، والدفع عبر CIH سلس جداً.',
      rev2Author: 'ياسين بلمنصور',
      rev2Loc: '🇲🇦 الرباط / فرنسا',
      rev3Text: 'سيرفر ممتاز ومثالي للمغاربة المقيمين في إيطاليا. قنوات beIN Sports وقناة 2M تعمل بجودة عالية والدعم الفني دائم التجاوب.',
      rev3Author: 'رشيد المنصوري',
      rev3Loc: '🇮🇹 ميلانو، إيطاليا',
    },
    cta: {
      title: 'جاهز للانتقال إلى تجربة بث فضائي استثنائية؟',
      subtitle: 'اختر باقتك الآن بالدرهم المغربي، واستلم كود التفعيل خلال دقائق مع ضمان عدم التقطيع ودعم فني على مدار الساعة.',
      button: 'عرض باقات الأسعار والتفعيل الفوري',
    },
    checkout: {
      title: 'إتمام طلب اشتراك iptvltd',
      planSummary: 'تفاصيل الباقة المختارة:',
      billingPeriod: 'فترة الاشتراك:',
      fullName: 'الاسم الكامل:',
      fullNamePlaceholder: 'مثال: محمد سعيد',
      email: 'البريد الإلكتروني (لتلقي بيانات الاشتراك):',
      emailPlaceholder: 'you@example.com',
      phone: 'رقم الهاتف / الواتساب المغربي:',
      phonePlaceholder: '06XX-XXXXXX أو +2126XXXXXXXX',
      deviceType: 'نوع الجهاز الأساسي لديك:',
      appPlayer: 'تطبيق التشغيل المفضل لديك:',
      paymentMethod: 'طريقة الدفع المفضلة لديك:',
      submitCta: 'تأكيد الطلب والتفعيل عبر واتساب الآن',
      submitting: 'جاري تجهيز الطلب...',
      trustText: 'تفعيل فوري ومؤكد • دعم فني دائم • ضمان الجودة',
      successTitle: 'تهانينا! تم تسجيل طلبك بنجاح',
      successSubtitle: 'تم إرسال تفاصيل الطلب إلى فريق الدعم عبر واتساب لتسليمك السيرفر فوراً:',
      orderId: 'رقم الطلب:',
      serverUrl: 'رابط الخادم (Server URL):',
      username: 'اسم المستخدم المؤقت:',
      m3uUrl: 'رابط قائمة التشغيل M3U:',
      openWhatsapp: 'متابعة المحادثة على واتساب',
    },
    footer: {
      aboutText:
        'iptvltd الخدمة الرائدة للبث الفضائي والتلفزيوني عبر الإنترنت بجودة 4K فائقة وبدون تقطيع مع أحدث القنوات، الأفلام، والمسلسلات.',
      location: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212, الولايات المتحدة الأمريكية',
      product: 'خدماتنا',
      support: 'الدعم والمساعدة',
      legal: 'الشروط القانونية',
      terms: 'شروط الخدمة',
      privacy: 'سياسة الخصوصية',
      refund: 'سياسة الاسترجاع',
      disclaimer: 'إخلاء المسؤولية',
      cookie: 'سياسة ملفات الارتباط',
      rights: 'جميع الحقوق محفوظة © iptvltd 2026',
      disclaimerNotice:
        'ملاحظة: هذا الموقع يقدم خدمات اشتراكات تجريبية وتقنية عبر الإنترنت. لا نقوم ببث محتوى على سيرفراتنا الخاصة ونحترم حقوق الملكية الفكرية.',
      trustFast: 'تفعيل فوري وآلي عبر واتساب',
      trustDevices: 'دعم جميع الشاشات والأجهزة',
      trustServers: 'خوادم Anti-Freeze فائقة السرعة',
      trustSupport: 'دعم فني متواصل 24/7',
      trustSupportSub: 'مساعدة مستمرة عبر واتساب',
      iboGuide: 'دليل تشغيل IBO Player',
    },
    homeConversion: {
      freeTrialCta: 'تجربة مجانية 24 ساعة',
      whatsappHelp: 'لديك سؤال؟ تواصل مع الدعم 24/7 على واتساب',
      howItWorksBadge: 'جاهز في أقل من 5 دقائق',
      howItWorksTitle: 'ابدأ المشاهدة في 3 خطوات بسيطة',
      howItWorksSubtitle: 'بدون فني تركيب أو عقود سنوية — شغّل تلفازك أو جهازك واستمتع فوراً.',
      step1Title: '1. اختر الباقة وعدد الأجهزة',
      step1Desc: 'حدّد من 1 إلى 5 أجهزة متزامنة والمدة المناسبة لك ابتداءً من $10.99.',
      step2Title: '2. استلم بياناتك خلال 5 دقائق',
      step2Desc: 'نرسل لك رابط M3U وبيانات Xtream Codes فوراً عبر البريد الإلكتروني وواتساب.',
      step3Title: '3. افتح التطبيق وشاهد بجودة 4K',
      step3Desc: 'يعمل بسلاسة مع IBO Player وTiviMate وSmarters على جميع الشاشات.',
      cableBadge: 'مقارنة التوفير الشهري',
      cableTitle: 'لماذا تدفع لأكثر من 5 اشتراكات شهرية؟',
      cableOldLabel: 'الباقات التقليدية + منصات الأفلام والرياضة',
      cableOldPrice: '+$180 / شهرياً',
      cableNewLabel: 'iptvltd الشامل (باقة السنة)',
      cableNewPrice: '$5.58 / شهرياً',
      cableSavings: 'وفّر أكثر من 90% كل شهر',
      cableCta: 'فعّل باقتك الآن',
      guaranteeBadge: 'ضمان استرجاع الأموال لمدة 7 أيام • تفعيل آلي فوري • بدون تجديد تلقائي مفاجئ',
      networkBadge: 'شبكة سيرفرات عالمية عالية السرعة ⚡',
      networkTitle: 'مصمم لأعلى استقرار في أمريكا وبريطانيا وأوروبا والعالم',
      networkDesc: 'استمتع ببث فائق الاستقرار مدعوم بعقد CDN متعددة في أمريكا وبريطانيا وأوروبا. بدون تقطيع وقت الذروة وبجودة 60FPS للرياضة و4K HDR للأفلام.',
      networkSports: 'شاهد NFL وNBA ودوري أبطال أوروبا والدوري الإنجليزي وUFC PPV بجودة 4K.',
      paymentsTitle: 'طرق الدفع المعتمدة',
      paymentsCta: 'احصل على التفعيل الفوري عبر واتساب',
      faqBadge: 'أسئلة سريعة قبل الطلب',
      faqTitle: 'إجابات فورية على أهم الأسئلة',
      faqSubtitle: 'كل ما تحتاج معرفته قبل تفعيل اشتراكك أو طلب التجربة المجانية.',
      faqViewAll: 'عرض جميع الأسئلة الشائعة',
      faqs: [
        { q: 'هل يتقطع البث أثناء المباريات الكبرى مثل دوري الأبطال والبريميرليغ؟', a: 'لا. تعتمد خوادمنا على تقنية Anti-Freeze وتوزيع الحمل عبر سيرفرات بسرعة 10Gbps لضمان استقرار 99.9% طوال المباريات.' },
        { q: 'ما هي الأجهزة والتطبيقات المتوافقة؟', a: 'يعمل الاشتراك على Fire TV وSamsung Tizen وLG webOS وApple TV وAndroid TV وWindows وMac والهواتف عبر تطبيقات IBO Player وTiviMate وIPTV Smarters.' },
        { q: 'هل يمكنني تجربة الخدمة مجاناً قبل الشراء؟', a: 'نعم، يمكنك طلب تجربة مجانية لمدة 24 ساعة لاختبار جودة القنوات والـ VOD على جهازك قبل الدفع.' },
        { q: 'كم يستغرق استلام كود التفعيل بعد الطلب؟', a: 'يتم إرسال بيانات التفعيل ورابط M3U عبر البريد الإلكتروني وواتساب خلال 5 إلى 15 دقيقة فقط.' },
        { q: 'كيف يعمل نظام الأجهزة المتزامنة (1 إلى 5 أجهزة)؟', a: 'تختار عدد الشاشات التي تعمل في نفس الوقت (من 1 إلى 5 أجهزة) لتشاهد أنت وعائلتك في وقت واحد من أي مكان.' },
      ],
    },
  },
  fr: {
    common: {
      siteName: 'iptvltd',
      tagline: 'Streaming Live TV & VOD Haute Définition en Europe, Amérique du Nord & dans le Monde',
      pricing: 'Tarifs',
      getStarted: 'Commencer',
      orderNow: 'Commander Maintenant',
      contactSupport: 'Support Client',
      whatsappChat: 'Assistance WhatsApp',
      searchPlaceholder: 'Rechercher chaînes, films, séries...',
      viewAll: 'Voir Tout',
      live: 'En Direct',
      popular: 'Plus Populaire',
      bestValue: 'Meilleure Offre',
      included: 'Inclus',
      connections: 'Connexions simultanées',
      guarantee: 'Anti-coupure & 4K garanti',
      instantActivation: 'Activation en 5-15 min',
      currency: 'Devise',
      language: 'Langue',
      copy: 'Copier',
      copied: 'Copié !',
      close: 'Fermer',
      loading: 'Chargement...',
    },
    nav: {
      home: 'Accueil',
      football: 'Football & Matchs',
      liveTv: 'Chaînes TV',
      movies: 'Films',
      series: 'Séries',
      resellers: 'Revendeurs',
      installationGuides: 'Guides',
      pricing: 'Tarifs',
      faq: 'FAQ',
      about: 'À Propos',
      contact: 'Contact',
    },
    hero: {
      badge: '🌍 #1 iptvltd • Streaming 4K Ultra HD Anti-Coupure',
      titleLine1: 'Réduisez Vos Factures TV de 85% —',
      titleGradient: '+25 000 Chaînes & Films 4K en 5 Minutes',
      titleLine2: 'Sports en Direct, Cinéma & Séries sur Tous Vos Écrans',
      description:
        'Ligue des Champions, Premier League, LaLiga, NBA, NFL, UFC PPV et +120 000 VOD sur Fire TV, Samsung, LG, Apple TV et mobile — sans engagement avec essai gratuit 24h.',
      primaryCta: 'Voir les Offres (dès $10.99)',
      secondaryCta: 'Voir les Chaînes',
      whatsappCta: 'Activation WhatsApp Immédiate',
      statChannels: '+25 000',
      statChannelsLabel: 'Chaînes en direct',
      statVod: '+120 000',
      statVodLabel: 'Films & Séries 4K',
      statUptime: '99.9%',
      statUptimeLabel: 'Stabilité Anti-Freeze',
      statActivation: '5 Minutes',
      statActivationLabel: 'Temps moyen d’activation',
      trust1: 'Activation rapide garantie en moins de 5 minutes',
      trust2: 'Serveurs CDN haut débit Europe, UK & Amérique du Nord',
      trust3: 'Garantie satisfait ou remboursé 7 jours & Support 24/7',
    },
    moroccoHighlight: {
      badge: 'Réseau CDN Ultra-Faible Latence 🌍',
      title: 'Infrastructure 4K Optimisée pour l’Europe, le Royaume-Uni et l’Amérique du Nord',
      description:
        'Nos serveurs intègrent un routage Anycast multi-nœuds avec basculement automatique pour éviter tout ralentissement lors des grands événements sportifs en 60 FPS.',
      sportsNote: 'Diffusion intégrale de la Ligue des Champions, Premier League, LaLiga, NFL, NBA et UFC PPV en 4K HDR.',
      paymentsTitle: 'Modes de paiement sécurisés acceptés :',
      ctaButton: 'Obtenir un Accès Instantané via WhatsApp',
      cih: 'Carte Bancaire (Visa / Mastercard)',
      attijari: 'PayPal & Venmo',
      cashplus: 'Apple Pay & Google Pay',
      wafacash: 'Cash App & Zelle',
      barid: 'Virement Sécurisé',
      cmi: 'Carte de Débit / Crédit',
      paypal: 'PayPal',
      crypto: 'Crypto USDT / BTC',
    },
    sports: {
      title: 'Le Meilleur du Sport en Direct 4K & FHD',
      subtitle: 'Tous les championnats majeurs et compétitions sans aucun décalage',
      liveBadge: 'Match du Jour',
      exclusiveBadge: '4K Exclusif',
      viewSchedule: 'Programme TV Sport',
      watchLive: 'Regarder en Direct',
      botola: 'Botola Pro Inwi',
      botolaSub: 'Raja, Wydad, AS FAR et tous les clubs marocains',
      ucl: 'UEFA Champions League',
      uclSub: 'L’élite du football européen en direct',
      laliga: 'LaLiga EA Sports',
      laligaSub: 'Real Madrid, FC Barcelone et tous les matchs espagnols',
      epl: 'Premier League',
      eplSub: 'Le championnat anglais le plus disputé au monde',
    },
    liveChannels: {
      badge: 'Bouquet Chaînes',
      title: 'Chaînes Marocaines, Françaises et Internationales',
      subtitle: 'Accédez instantanément à vos chaînes sport, cinéma, jeunesse et documentaires préférées',
      tabAll: 'Toutes les Chaînes',
      tabSports: 'Sports',
      tabEntertainment: 'Divertissement',
      tabNews: 'Actualités',
      tabMorocco: 'Chaînes Maroc 🇲🇦',
      tabMovies: 'Cinéma & Séries',
      tabKids: 'Jeunesse',
      exploreAll: 'Consulter l’EPG et la liste intégrale',
    },
    catalog: {
      moviesTitle: 'Catalogue Films 4K',
      moviesBadge: 'Plus de 60 000 films en 4K',
      moviesSubtitle: 'Nouveautés cinéma, films d’action, blockbusters et grands classiques en 4K HDR',
      seriesTitle: 'Catalogue Séries Complètes',
      seriesBadge: 'Saisons complètes • +15 000 séries',
      seriesSubtitle: 'Saisons intégrales des meilleures séries mondiales en VF, VOSTFR et arabe',
      action: 'Action & Aventure',
      drama: 'Drame',
      sciFi: 'Science-Fiction',
      comedy: 'Comédie',
      trending: 'Tendances du Moment',
    },
    pricing: {
      badge: 'Tarification Transparente en Dollars ($) • Sans Frais Cachés',
      title: 'Choisissez Votre Formule d’Abonnement',
      subtitle:
        'Toutes nos formules incluent les flux 4K UHD, beIN Sports, la bibliothèque VOD complète et une assistance 7j/7 pour la configuration.',
      currencyNote: 'Montants indiqués en Dollars Américains ($) sans frais cachés.',
      moroccoPaymentsDesc: 'Toutes les facilités de paiement au Maroc sans carte internationale requise',
      month1: '1 Mois',
      month3: '3 Mois',
      month6: '6 Mois',
      month12: '12 Mois (VIP Annuel)',
      perMonth: 'par mois',
      billedQuarterly: 'facturé par trimestre',
      billedBiannually: 'facturé par semestre',
      billedAnnually: 'facturé annuellement (Meilleure offre)',
      simultaneousDevices: 'Appareils compatibles',
      selectPlan: 'Sélectionner ce Plan',
      compareTitle: 'Tableau Comparatif des Forfaits',
      compareSubtitle: 'Comparez nos abonnements pour trouver la durée idéale.',
      stepsTitle: 'Installation Rapide en 3 Étapes',
      stepsSubtitle: 'Compatible avec Smart TV, Fire TV Stick, Android Box, PC et smartphones.',
      step1Title: 'Choisissez votre formule',
      step1Desc: 'Sélectionnez 1, 3, 6 ou 12 mois selon votre besoin et votre budget.',
      step2Title: 'Confirmez votre commande',
      step2Desc: 'Indiquez votre appareil et application préférée (IBO Player, Smart IPTV, etc.).',
      step3Title: 'Recevez vos accès et regardez',
      step3Desc: 'Vos codes Xtream et lien M3U vous sont livrés en quelques minutes avec un guide pas à pas.',
    },
    features: {
      title: 'Pourquoi Choisir iptvltd ?',
      subtitle: 'Une infrastructure robuste pensée pour le confort de streaming',
      f1Title: 'Activation Automatisée Immédiate',
      f1Desc: 'Recevez vos identifiants par e-mail et WhatsApp en 5 à 15 minutes chrono.',
      f2Title: 'Compatibilité Multi-Écrans',
      f2Desc: 'Fonctionne parfaitement sur Fire TV Stick, Smart TV Samsung/LG, Box Android, Apple TV et PC.',
      f3Title: 'Technologie Anti-Coupure (Anti-Freeze)',
      f3Desc: 'Serveurs haute disponibilité et bande passante sécurisée pour éviter les gels d’image.',
      f4Title: 'Assistance Client Réactive 24/7',
      f4Desc: 'Des techniciens à votre écoute en français et en arabe par WhatsApp pour configurer votre lecteur.',
    },
    devices: {
      title: 'Compatible avec tous vos Écrans & Appareils',
      subtitle: 'Cliquez sur votre appareil pour installer directement l’application ou obtenir le code d’installation',
      firestick: 'Amazon Fire TV / Firestick',
      androidTv: 'Android TV & Google TV',
      appleTv: 'Apple TV (tvOS) & iOS',
      smartTv: 'Smart TV Samsung & LG',
      pcMac: 'Windows & macOS',
      magBox: 'Boîtiers MAG & Formuler',
      codeLabel: 'Code Downloader : 481220',
      installApp: 'Installer l’App',
    },
    testimonials: {
      title: 'Avis de nos Abonnés au Maroc et à l’Étranger',
      subtitle: 'Retours d’expérience vérifiés sur nos flux et notre support client',
      rev1Text: 'Franchement le meilleur serveur testé avec la fibre Maroc Telecom. Matchs de Ligue des Champions et Botola en 4K sans aucune coupure. Réponse rapide sur WhatsApp.',
      rev1Author: 'Hamza Tazi',
      rev1Loc: '🇲🇦 Casablanca, Maroc',
      rev2Text: 'Excellent service sur Smart TV Samsung avec IBO Player. Les chaînes françaises et beIN Sports marchent parfaitement. Paiement simple via CIH.',
      rev2Author: 'Yassine B.',
      rev2Loc: '🇲🇦 Rabat / France',
      rev3Text: 'Très bon service IPTV pour la communauté marocaine en Italie. Chaînes 2M et beIN très stables, et équipe toujours réactive.',
      rev3Author: 'Rachid Mansouri',
      rev3Loc: '🇮🇹 Milan, Italie',
    },
    cta: {
      title: 'Prêt à Passer à la Vitesse Supérieure ?',
      subtitle: 'Choisissez votre forfait en Dollars ($), recevez vos codes en 5 minutes et profitez d’un streaming 4K garanti sans coupure.',
      button: 'Voir nos Offres & Activer Maintenant',
    },
    checkout: {
      title: 'Commander votre Abonnement iptvltd',
      planSummary: 'Récapitulatif de la formule :',
      billingPeriod: 'Période :',
      fullName: 'Nom & Prénom :',
      fullNamePlaceholder: 'Ex: Karim El Mansouri',
      email: 'Adresse e-mail (pour vos accès) :',
      emailPlaceholder: 'votre.email@exemple.com',
      phone: 'Numéro de téléphone / WhatsApp :',
      phonePlaceholder: '06XX-XXXXXX ou +2126XXXXXXXX',
      deviceType: 'Votre appareil principal :',
      appPlayer: 'Application de lecture préférée :',
      paymentMethod: 'Mode de paiement souhaité :',
      submitCta: 'Valider et Activer via WhatsApp',
      submitting: 'Préparation de la commande...',
      trustText: 'Paiement sécurisé • Activation rapide • Support VIP',
      successTitle: 'Commande Enregistrée avec Succès !',
      successSubtitle: 'Vos coordonnées ont été transmises à notre service technique sur WhatsApp :',
      orderId: 'N° de Commande :',
      serverUrl: 'URL Serveur :',
      username: 'Identifiant temporaire :',
      m3uUrl: 'Lien M3U Playlist :',
      openWhatsapp: 'Finaliser l’activation sur WhatsApp',
    },
    footer: {
      aboutText:
        'iptvltd est le service de référence pour le divertissement numérique en direct et à la demande, offrant un streaming fluide et une qualité d’image incomparable.',
      location: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212, États-Unis',
      product: 'Produits',
      support: 'Support',
      legal: 'Mentions Légales',
      terms: 'Conditions Générales',
      privacy: 'Politique de Confidentialité',
      refund: 'Politique de Remboursement',
      disclaimer: 'Avertissement Légal',
      cookie: 'Cookies',
      rights: 'Tous droits réservés © iptvltd 2026',
      disclaimerNotice:
        'Avis : Ce site fournit des services de configuration et d’abonnement technique. Nous n’hébergeons aucun contenu multimédia sur nos serveurs.',
      trustFast: 'Activation instantanée par WhatsApp',
      trustDevices: 'Compatible tous écrans & appareils',
      trustServers: 'Serveurs CDN haute vitesse Anti-Coupure',
      trustSupport: 'Support technique 24/7',
      trustSupportSub: 'Assistance continue par WhatsApp',
      iboGuide: 'Guide d’installation IBO Player',
    },
    homeConversion: {
      freeTrialCta: 'Essai Gratuit 24 Heures',
      whatsappHelp: 'Une question ? Assistance instantanée 24/7 sur WhatsApp',
      howItWorksBadge: 'Prêt en Moins de 5 Minutes',
      howItWorksTitle: 'Commencez à Regarder en 3 Étapes Simples',
      howItWorksSubtitle: 'Sans technicien, sans câble et sans engagement annuel — installez et regardez immédiatement.',
      step1Title: '1. Choisissez Votre Formule',
      step1Desc: 'Sélectionnez de 1 à 5 connexions simultanées et votre durée dès $10.99.',
      step2Title: '2. Identifiants en 5 Minutes',
      step2Desc: 'Recevez votre lien M3U et vos accès Xtream Codes par Email et WhatsApp.',
      step3Title: '3. Ouvrez l’App & Profitez en 4K',
      step3Desc: 'Compatible IBO Player, TiviMate et IPTV Smarters sur tous vos écrans.',
      cableBadge: 'Comparatif Économies',
      cableTitle: 'Pourquoi Payer 5 Abonnements Différents ?',
      cableOldLabel: 'TV Câble + Plateformes Sport & Cinéma',
      cableOldPrice: '$180+ / mois',
      cableNewLabel: 'Tout-en-un iptvltd (Offre 12 Mois)',
      cableNewPrice: '$5.58 / mois',
      cableSavings: 'Économisez jusqu’à 90% par mois',
      cableCta: 'Activer Mon Accès',
      guaranteeBadge: 'Garantie Satisfait ou Remboursé 7 Jours • Activation Automatique • Sans Renouvellement Caché',
      networkBadge: 'Réseau CDN Ultra-Faible Latence 🌍',
      networkTitle: 'Conçu pour la 4K Ultra HD en Europe, Royaume-Uni et Amérique du Nord',
      networkDesc: 'Profitez d’une stabilité exceptionnelle grâce à nos serveurs dédiés 10Gbps : zéro coupure aux heures de pointe, sport en direct 60FPS et lecture 4K HDR fluide.',
      networkSports: 'Regardez Ligue des Champions, Premier League, NFL, NBA & UFC PPV en 4K.',
      paymentsTitle: 'Moyens de Paiement Acceptés',
      paymentsCta: 'Accès Instantané via WhatsApp',
      faqBadge: 'Questions Fréquentes',
      faqTitle: 'Tout Savoir Avant de Commander',
      faqSubtitle: 'Réponses rapides sur la stabilité 4K, les appareils compatibles et l’activation.',
      faqViewAll: 'Voir toutes les FAQ',
      faqs: [
        { q: 'Y a-t-il des coupures pendant les grands matchs en direct ?', a: 'Non. Notre technologie Anti-Freeze répartit la charge sur plusieurs serveurs 10Gbps avec basculement automatique pour une disponibilité de 99.9%.' },
        { q: 'Quels appareils et applications sont compatibles ?', a: 'Fire TV, Samsung Tizen, LG webOS, Apple TV, Android TV, Windows, Mac et smartphones via IBO Player, TiviMate, IPTV Smarters ou XCIPTV.' },
        { q: 'Puis-je tester le service avant d’acheter ?', a: 'Oui ! Demandez un essai gratuit de 24 heures sur notre page Essai Gratuit pour vérifier la qualité sur votre TV.' },
        { q: 'En combien de temps vais-je recevoir mes codes ?', a: 'Vos identifiants Xtream Codes et votre lien M3U sont livrés par Email et WhatsApp en 5 à 15 minutes.' },
        { q: 'Comment fonctionnent les offres 1 à 5 connexions ?', a: 'Choisissez le nombre d’écrans simultanés souhaité (de 1 à 5 appareils) pour regarder sur plusieurs TV en même temps.' },
      ],
    },
  },
  en: {
    common: {
      siteName: 'iptvltd',
      tagline: 'Premium Live TV & Streaming, Made Simple Across the USA & Worldwide',
      pricing: 'Pricing',
      getStarted: 'Get Started',
      orderNow: 'Order Now',
      contactSupport: 'Contact Support',
      whatsappChat: 'WhatsApp Support',
      searchPlaceholder: 'Search movies, series, channels...',
      viewAll: 'View All',
      live: 'Live',
      popular: 'Most Popular',
      bestValue: 'Best Value',
      included: 'Included',
      connections: 'Concurrent Connections',
      guarantee: 'Anti-Freeze & 4K Guaranteed',
      instantActivation: '5-Minute Rapid Setup',
      currency: 'Currency',
      language: 'Language',
      copy: 'Copy',
      copied: 'Copied!',
      close: 'Close',
      loading: 'Loading...',
    },
    nav: {
      home: 'Home',
      football: 'Live Sports & Scores',
      liveTv: 'Live TV',
      movies: 'Movies',
      series: 'Series',
      resellers: 'Resellers',
      installationGuides: 'Guides',
      pricing: 'Pricing',
      faq: 'FAQ',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      badge: '🌍 #1 Rated 4K Streaming • Anti-Freeze Technology',
      titleLine1: 'Cut Cable Bills by 85% —',
      titleGradient: 'Stream 25,000+ Live Channels & 4K Movies in 5 Minutes',
      titleLine2: 'Live Sports, PPV, Movies & Series on Every Screen',
      description:
        'Watch NFL, NBA, Premier League, Champions League, UFC PPV & 120,000+ 4K VOD titles on Fire TV, Samsung, LG, Apple TV, Android & mobile — zero contract with a 24-hour free trial.',
      primaryCta: 'See Plans & Pricing (From $10.99)',
      secondaryCta: 'Explore Channels',
      whatsappCta: 'Instant 24/7 Setup Support',
      statChannels: '25,000+',
      statChannelsLabel: 'Live TV Channels',
      statVod: '120,000+',
      statVodLabel: '4K Movies & Series',
      statUptime: '99.9%',
      statUptimeLabel: 'Anti-Freeze Server Uptime',
      statActivation: '5 Mins',
      statActivationLabel: 'Average Activation Time',
      trust1: 'Instant activation via Email & WhatsApp in 5 minutes',
      trust2: 'Dedicated US, UK & Global 10Gbps Anti-Freeze CDN nodes',
      trust3: '7-Day Money-Back Guarantee • Zero auto-renewal surprises',
    },
    moroccoHighlight: {
      badge: 'Dedicated North American Edge Servers 🇺🇸',
      title: 'High-Speed Ultra-Low Latency Streaming Across the USA',
      description:
        'Enjoy buffer-free streaming during major game days with high-bandwidth Anycast CDN routing and redundant multi-server failover architecture.',
      sportsNote: 'Comprehensive live coverage of NFL, NBA, MLB, NHL, Champions League, Premier League, and UFC PPV events.',
      paymentsTitle: 'Instant & Secure US and Global Payment Methods Supported:',
      ctaButton: 'Get Instant Access Code via WhatsApp or Email',
      cih: 'Credit / Debit Card',
      attijari: 'PayPal & Venmo',
      cashplus: 'Apple & Google Pay',
      wafacash: 'Cash App & Zelle',
      barid: 'Bank Wire / ACH',
      cmi: 'Debit Card',
      paypal: 'PayPal',
      crypto: 'Cryptocurrency (USDT / BTC)',
    },
    sports: {
      title: 'Live Sports Streaming in 4K & 60 FPS',
      subtitle: 'Watch every major American and international league, PPV fight, and championship without buffering',
      liveBadge: 'Live Matchday',
      exclusiveBadge: '4K Ultra HD',
      viewSchedule: 'Full EPG Guide',
      watchLive: 'Watch Live',
      botola: 'NFL & Super Bowl',
      botolaSub: 'Every regular season fixture, RedZone & postseason live',
      ucl: 'UEFA Champions League',
      uclSub: 'European elite football matches live in 4K',
      laliga: 'NBA & Basketball',
      laligaSub: 'Full season pass, NBA playoffs & Finals',
      epl: 'Premier League',
      eplSub: 'Full English football coverage in crystal-clear 4K UHD',
    },
    liveChannels: {
      badge: 'Channel Lineup',
      title: 'Complete US, UK, Sports & Worldwide Channels',
      subtitle: 'Explore live sports, cinema, breaking news, documentaries, and kids entertainment',
      tabAll: 'All Channels',
      tabSports: 'Sports',
      tabEntertainment: 'Entertainment',
      tabNews: 'News',
      tabMorocco: 'International (AR)',
      tabMovies: 'Movies & VOD',
      tabKids: 'Kids & Family',
      exploreAll: 'Open Complete XML EPG Schedule',
    },
    catalog: {
      moviesTitle: 'Movies Catalog 4K',
      moviesBadge: 'Over 60,000+ Movies in 4K',
      moviesSubtitle: 'Latest Hollywood releases, award-winning dramas, and 4K HDR cinema ready to stream',
      seriesTitle: 'TV Series Catalog',
      seriesBadge: 'Complete Seasons • 15,000+ Series',
      seriesSubtitle: 'Complete TV series catalog with multi-language audio, subtitles, and surround sound',
      action: 'Action & Adventure',
      drama: 'Drama',
      sciFi: 'Sci-Fi',
      comedy: 'Comedy',
      trending: 'Trending Now',
    },
    pricing: {
      badge: 'Transparent Pricing in USD ($) • No Contracts • Cancel Anytime',
      title: 'Choose Your Streaming Plan',
      subtitle:
        'All plans include 4K UHD streams, all US and global sports, daily VOD updates, and 24/7 dedicated customer support.',
      currencyNote: 'Prices displayed in US Dollars ($) or switch to your preferred currency.',
      moroccoPaymentsDesc: 'Convenient instant payment methods with 256-bit bank-grade encryption',
      month1: '1 Month',
      month3: '3 Months',
      month6: '6 Months',
      month12: '12 Months (VIP Annual)',
      perMonth: 'per month',
      billedQuarterly: 'billed quarterly',
      billedBiannually: 'billed biannually',
      billedAnnually: 'billed annually (Best Long-Term Value)',
      simultaneousDevices: 'Supported Connections',
      selectPlan: 'Select This Plan',
      compareTitle: 'Compare Plan Specifications',
      compareSubtitle: 'Side-by-side feature comparison to help you find the right fit.',
      stepsTitle: 'Simple 3-Step Setup Process',
      stepsSubtitle: 'Works seamlessly on Fire TV Stick, Samsung & LG Smart TVs, Apple TV, Android, and PC.',
      step1Title: 'Select your duration',
      step1Desc: 'Pick 1, 3, 6, or 12 months based on your desired savings and connections.',
      step2Title: 'Confirm your order',
      step2Desc: 'Enter your device and preferred player (IBO Player, TiviMate, Smarters Pro).',
      step3Title: 'Receive credentials and stream',
      step3Desc: 'Get your M3U playlist link & Xtream Codes credentials delivered within 5–15 minutes.',
    },
    features: {
      title: 'Why Choose iptvltd?',
      subtitle: 'Engineered for smooth streaming, reliability, and high picture fidelity',
      f1Title: 'Automated Rapid Provisioning',
      f1Desc: 'Get your playlist URL and Xtream credentials delivered via WhatsApp and email in 5 to 15 minutes.',
      f2Title: 'Broad Device Compatibility',
      f2Desc: 'Stream effortlessly on Amazon Firestick, Samsung & LG Smart TVs, Apple TV, Android boxes, and PCs.',
      f3Title: 'Anti-Freeze Technology',
      f3Desc: 'High-bandwidth edge streaming nodes prevent buffering during peak sports games.',
      f4Title: '24/7 Technical Support',
      f4Desc: 'Real support engineers ready to help with app setup, device configuration, and EPG mapping.',
    },
    devices: {
      title: 'Stream on Any Device You Own',
      subtitle: 'Click your device to install the official IBO Player app directly or use our fast Downloader code',
      firestick: 'Amazon Fire TV / Stick',
      androidTv: 'Android TV & Google TV',
      appleTv: 'Apple TV (tvOS) & iOS',
      smartTv: 'Samsung & LG Smart TVs',
      pcMac: 'Windows & macOS',
      magBox: 'MAG & Formuler Boxes',
      codeLabel: 'Downloader Code: 481220',
      installApp: 'Get App',
    },
    testimonials: {
      title: 'Trusted by Thousands of Subscribers Across the USA',
      subtitle: 'Verified feedback from subscribers streaming seamlessly across Smart TVs and streaming devices',
      rev1Text: 'By far the best streaming service I have used in the US. NFL Sunday Ticket and Premier League matches stream in crystal-clear 4K with zero lag. Very responsive support.',
      rev1Author: 'Michael Reynolds',
      rev1Loc: '🇺🇸 New York, NY',
      rev2Text: 'Outstanding experience on my Samsung 4K TV with IBO Player. Both US sports channels and movie VOD catalog load instantly. Clean setup in under 10 minutes.',
      rev2Author: 'David S.',
      rev2Loc: '🇺🇸 Los Angeles, CA',
      rev3Text: 'Switched from cable and saving hundreds each month. TiviMate runs like a dream with their EPG guide. Customer support is fantastic.',
      rev3Author: 'Brandon Miller',
      rev3Loc: '🇺🇸 Austin, TX',
    },
    cta: {
      title: 'Ready to Upgrade Your Streaming Experience?',
      subtitle: 'Select your subscription plan in US Dollars, receive credentials in minutes, and enjoy buffer-free 4K streaming.',
      button: 'View Subscription Plans & Activate Now',
    },
    checkout: {
      title: 'Checkout — iptvltd Subscription',
      planSummary: 'Selected Plan Details:',
      billingPeriod: 'Billing Period:',
      fullName: 'Full Name:',
      fullNamePlaceholder: 'e.g. John Smith',
      email: 'Email Address (for line delivery):',
      emailPlaceholder: 'your.email@example.com',
      phone: 'Phone Number / WhatsApp:',
      phonePlaceholder: '+1 (555) 000-0000',
      deviceType: 'Primary Device:',
      appPlayer: 'Preferred Player Application:',
      paymentMethod: 'Preferred Payment Method:',
      submitCta: 'Confirm Order & Instant Activation',
      submitting: 'Processing order...',
      trustText: 'Encrypted Checkout • Instant Line Provisioning • 24/7 Assistance',
      successTitle: 'Order Placed Successfully!',
      successSubtitle: 'Your order details have been forwarded to our automated provisioning team:',
      orderId: 'Order ID:',
      serverUrl: 'Server URL:',
      username: 'Temporary Username:',
      m3uUrl: 'M3U Playlist URL:',
      openWhatsapp: 'Continue on WhatsApp for Instant Setup',
    },
    footer: {
      aboutText:
        'iptvltd provides an effortless high-definition entertainment experience featuring premium live TV, blockbuster movies, top-rated series, and reliable multi-device streaming across the USA and worldwide.',
      location: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212, USA',
      product: 'Product',
      support: 'Support',
      legal: 'Legal',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      refund: 'Refund Policy',
      disclaimer: 'Disclaimer',
      cookie: 'Cookie Policy',
      rights: 'All rights reserved © iptvltd 2026',
      disclaimerNotice:
        'Notice: This website provides technical playlist setup guidance and subscription services. We do not host copyrighted streams on our servers.',
      trustFast: 'Instant activation via WhatsApp & Email',
      trustDevices: 'Supports all screens & devices',
      trustServers: 'Ultra-fast North American CDN servers',
      trustSupport: '24/7 Dedicated Support',
      trustSupportSub: 'Continuous assistance on WhatsApp & Helpdesk',
      iboGuide: 'IBO Player Setup Guide',
    },
    homeConversion: {
      freeTrialCta: 'Start 24-Hour Free Trial',
      whatsappHelp: 'Questions before ordering? Chat 24/7 with Support on WhatsApp',
      howItWorksBadge: 'Up & Running in 5 Minutes',
      howItWorksTitle: 'Start Streaming in 3 Simple Steps',
      howItWorksSubtitle: 'No technician visits, no hardware rentals, and zero annual lock-in contracts.',
      step1Title: '1. Choose Plan & Connections',
      step1Desc: 'Select 1 to 5 simultaneous devices and a 1, 3, 6, or 12-month pass starting at $10.99.',
      step2Title: '2. Receive Credentials in 5 Mins',
      step2Desc: 'Get your M3U playlist & Xtream Codes login delivered automatically via Email & WhatsApp.',
      step3Title: '3. Open Player & Watch in 4K',
      step3Desc: 'Sign in once on IBO Player, TiviMate, or Smarters Pro and enjoy 25,000+ channels.',
      cableBadge: 'Monthly Savings Breakdown',
      cableTitle: 'Why Pay for Cable + 5 Separate Streaming Apps?',
      cableOldLabel: 'Cable TV + Sports & Streaming Bundles',
      cableOldPrice: '$180+ / mo',
      cableNewLabel: 'iptvltd All-in-One (12-Month Plan)',
      cableNewPrice: '$5.58 / mo',
      cableSavings: 'Save Over 90% Every Single Month',
      cableCta: 'Claim Annual Rate ($67)',
      guaranteeBadge: '7-Day Money-Back Guarantee • Instant 5-Min Activation • Zero Auto-Renewal Traps',
      networkBadge: 'Ultra-Low Latency US, UK & Global Network ⚡',
      networkTitle: 'Engineered for North America, UK & Global 4K Ultra HD Streaming',
      networkDesc: 'Experience unmatched streaming stability powered by our dedicated US, UK & European edge server nodes. Zero buffering during peak hours, true 60FPS live sports broadcasts, and ultra-crisp 4K HDR playback.',
      networkSports: 'Watch NFL Sunday Ticket, NBA League Pass, Super Bowl, UFC PPV, Premier League & UEFA Champions League in 4K.',
      paymentsTitle: 'Accepted Payment Methods',
      paymentsCta: 'Get Instant Access via WhatsApp',
      faqBadge: 'Quick Answers Before You Order',
      faqTitle: 'Frequently Asked Questions',
      faqSubtitle: 'Everything you need to know about buffering protection, compatible TVs, and instant delivery.',
      faqViewAll: 'Browse All FAQs',
      faqs: [
        { q: 'Does iptvltd buffer during live NFL, NBA, or Premier League games?', a: 'No. Our 10Gbps Anti-Freeze CDN uses multi-server automatic failover across North America, the UK, and Europe so big live events stay smooth at 60FPS.' },
        { q: 'Which devices and IPTV apps are supported?', a: 'Works on Amazon Firestick / Fire TV, Samsung Tizen, LG webOS, Apple TV, Google/Android TV, Roku, Windows, Mac, iOS, and Android using IBO Player, TiviMate, or IPTV Smarters Pro.' },
        { q: 'Can I test a 24-hour free trial before paying?', a: 'Yes! Visit our 24-Hour Free Trial page to test live 4K channels and VOD on your own device before choosing a plan.' },
        { q: 'How quickly will I get my login details?', a: 'Most orders are provisioned within 5 to 15 minutes and sent straight to your email and WhatsApp with step-by-step setup instructions.' },
        { q: 'How do 1 to 5 simultaneous connections work?', a: 'Pick 1, 2, 3, 4, or 5 connections at pricing checkout so multiple TVs or family members can stream different channels at the exact same time.' },
      ],
    },
  },
  es: {
    common: {
      siteName: 'iptvltd',
      tagline: 'Streaming de TV en Vivo en Marruecos y Todo el Mundo',
      pricing: 'Precios',
      getStarted: 'Empezar',
      orderNow: 'Pedir Ahora',
      contactSupport: 'Soporte Técnico',
      whatsappChat: 'Atención WhatsApp',
      searchPlaceholder: 'Buscar canales, películas, series...',
      viewAll: 'Ver Todo',
      live: 'En Vivo',
      popular: 'Más Popular',
      bestValue: 'Mejor Ahorro',
      included: 'Incluido',
      connections: 'Conexiones simultáneas',
      guarantee: '4K y Anti-Freeze Garantizado',
      instantActivation: 'Activación en 5-15 min',
      currency: 'Moneda',
      language: 'Idioma',
      copy: 'Copiar',
      copied: '¡Copiado!',
      close: 'Cerrar',
      loading: 'Cargando...',
    },
    nav: {
      home: 'Inicio',
      football: 'Fútbol y Partidos',
      liveTv: 'TV en Vivo',
      movies: 'Películas',
      series: 'Series',
      resellers: 'Revendedores',
      installationGuides: 'Guías',
      pricing: 'Precios',
      faq: 'FAQ',
      about: 'Nosotros',
      contact: 'Contacto',
    },
    hero: {
      badge: '🌍 #1 iptvltd • Streaming 4K Ultra HD Anti-Cortes',
      titleLine1: 'Ahorra un 85% en TV por Cable —',
      titleGradient: '+25.000 Canales en Vivo y Cine 4K en 5 Minutos',
      titleLine2: 'Deportes en Directo, Estrenos y Series en Cualquier Pantalla',
      description:
        'LaLiga, Champions League, Premier League, NFL, NBA, UFC PPV y +120.000 VOD en Fire TV, Samsung, LG, Apple TV y móvil — sin contratos y con prueba gratis de 24 horas.',
      primaryCta: 'Ver Planes (desde $10.99)',
      secondaryCta: 'Explorar Canales',
      whatsappCta: 'Activación Inmediata por WhatsApp',
      statChannels: '+25.000',
      statChannelsLabel: 'Canales en Directo',
      statVod: '+120.000',
      statVodLabel: 'Películas y Series 4K',
      statUptime: '99.9%',
      statUptimeLabel: 'Estabilidad Anti-Freeze',
      statActivation: '5 Minutos',
      statActivationLabel: 'Tiempo medio de activación',
      trust1: 'Activación inmediata en menos de 5 minutos',
      trust2: 'Servidores CDN de alta velocidad en EE. UU., Reino Unido y Europa',
      trust3: 'Garantía de reembolso de 7 días y soporte 24/7',
    },
    moroccoHighlight: {
      badge: 'Red CDN Global de Baja Latencia ⚡',
      title: 'Servidores 4K Optimizados para EE. UU., Europa y Latinoamérica',
      description:
        'Infraestructura redundante con tecnología Anti-Freeze y balanceo automático para disfrutar fútbol y PPV a 60FPS sin interrupciones.',
      sportsNote: 'Emisión en directo de Champions League, LaLiga, Premier League, NFL, NBA y UFC PPV en 4K.',
      paymentsTitle: 'Métodos de pago seguros admitidos:',
      ctaButton: 'Obtener Acceso Instantáneo por WhatsApp',
      cih: 'Tarjeta Visa / Mastercard',
      attijari: 'PayPal y Venmo',
      cashplus: 'Apple Pay y Google Pay',
      wafacash: 'Cash App y Zelle',
      barid: 'Transferencia Bancaria',
      cmi: 'Tarjeta de Débito / Crédito',
      paypal: 'PayPal',
      crypto: 'Crypto USDT / BTC',
    },
    sports: {
      title: 'El Mejor Deporte en Vivo en 4K',
      subtitle: 'Sigue LaLiga, Champions League y Botola Pro sin retardo',
      liveBadge: 'Partido en Directo',
      exclusiveBadge: '4K Exclusivo',
      viewSchedule: 'Guía de Programación',
      watchLive: 'Ver en Directo',
      botola: 'Botola Pro Inwi',
      botolaSub: 'Raja, Wydad y todos los partidos de Marruecos',
      ucl: 'UEFA Champions League',
      uclSub: 'La élite del fútbol europeo',
      laliga: 'LALIGA EA Sports',
      laligaSub: 'El Clásico, Real Madrid y FC Barcelona',
      epl: 'Premier League',
      eplSub: 'Toda la liga inglesa en 4K UHD',
    },
    liveChannels: {
      badge: 'Parrilla de Canales',
      title: 'Canales de Marruecos, España e Internacionales',
      subtitle: 'Acceso a canales de fútbol, cine, noticias y entretenimiento infantil',
      tabAll: 'Todos',
      tabSports: 'Deportes',
      tabEntertainment: 'Entretenimiento',
      tabNews: 'Noticias',
      tabMorocco: 'Marruecos 🇲🇦',
      tabMovies: 'Cine',
      tabKids: 'Infantil',
      exploreAll: 'Ver lista completa y EPG',
    },
    catalog: {
      moviesTitle: 'Catálogo de Películas 4K',
      moviesBadge: 'Más de 60.000 películas en 4K',
      moviesSubtitle: 'Estrenos taquilleros, películas de acción y cine en 4K HDR',
      seriesTitle: 'Catálogo de Series',
      seriesBadge: 'Temporadas completas • +15.000 series',
      seriesSubtitle: 'Temporadas completas con doblaje y subtítulos en español y árabe',
      action: 'Acción y Aventura',
      drama: 'Drama',
      sciFi: 'Ciencia Ficción',
      comedy: 'Comedia',
      trending: 'Tendencias Ahora',
    },
    pricing: {
      badge: 'Precios Claros en Dólares (USD) • Sin Comisiones Ocultas',
      title: 'Selecciona tu Plan de Suscripción',
      subtitle: 'Todos los planes incluyen 4K UHD, catálogo VOD y soporte 24/7.',
      currencyNote: 'Precios mostrados en Dólares Estadounidenses ($) sin cargos ocultos.',
      moroccoPaymentsDesc: 'Múltiples métodos de pago locales e internacionales sin complicaciones',
      month1: '1 Mes',
      month3: '3 Meses',
      month6: '6 Meses',
      month12: '12 Meses (Anual VIP)',
      perMonth: 'al mes',
      billedQuarterly: 'facturado cada 3 meses',
      billedBiannually: 'facturado cada 6 meses',
      billedAnnually: 'facturado anualmente (Mejor Ahorro)',
      simultaneousDevices: 'Conexiones simultáneas',
      selectPlan: 'Elegir Este Plan',
      compareTitle: 'Comparativa de Planes',
      compareSubtitle: 'Detalle de características de cada plan.',
      stepsTitle: 'Instalación Fácil en 3 Pasos',
      stepsSubtitle: 'Compatible con Fire TV Stick, Smart TV, Android Box y PC.',
      step1Title: 'Elige tu plan',
      step1Desc: 'Selecciona 1, 3, 6 o 12 meses.',
      step2Title: 'Confirma tu pedido',
      step2Desc: 'Introduce tus datos y tu reproductor preferido (IBO Player, Smarters).',
      step3Title: 'Recibe tus claves y disfruta',
      step3Desc: 'Tus credenciales se envían en 5 a 15 minutos con guía paso a paso.',
    },
    features: {
      title: '¿Por qué Elegir iptvltd?',
      subtitle: 'Tecnología robusta para una experiencia de visualización superior',
      f1Title: 'Activación Instantánea',
      f1Desc: 'Recibe tus datos por WhatsApp y correo en 5-15 minutos.',
      f2Title: 'Compatibilidad Total',
      f2Desc: 'Funciona en Firestick, Smart TV Samsung/LG, Apple TV, Android y PC.',
      f3Title: 'Tecnología Anti-Freeze',
      f3Desc: 'Servidores de alto ancho de banda que eliminan el búfer durante los partidos.',
      f4Title: 'Soporte 24/7',
      f4Desc: 'Atención personalizada para configurar tus dispositivos.',
    },
    devices: {
      title: 'Transmite en Cualquier Dispositivo',
      subtitle: 'Haz clic en tu dispositivo para descargar la app oficial IBO Player o usa el código Downloader',
      firestick: 'Amazon Fire TV / Stick',
      androidTv: 'Android TV & Google TV',
      appleTv: 'Apple TV & iOS',
      smartTv: 'Smart TV Samsung & LG',
      pcMac: 'Windows & macOS',
      magBox: 'MAG & Formuler',
      codeLabel: 'Código Downloader: 481220',
      installApp: 'Descargar App',
    },
    testimonials: {
      title: 'Opiniones de Nuestros Suscriptores en Marruecos y el Mundo',
      subtitle: 'Comentarios verificados de clientes disfrutando de streaming en 4K',
      rev1Text: 'El mejor servidor que he probado en Marruecos con fibra Maroc Telecom. La Champions League y la Botola van fluidas en 4K sin ningún corte. Excelente soporte por WhatsApp.',
      rev1Author: 'Hamza Tazi',
      rev1Loc: '🇲🇦 Casablanca, Marruecos',
      rev2Text: 'Excelente experiencia en Smart TV Samsung con IBO Player. Los canales marroquíes y de deportes funcionan de maravilla. Pago rápido con CIH.',
      rev2Author: 'Yassine B.',
      rev2Loc: '🇲🇦 Rabat / Francia',
      rev3Text: 'Servicio genial para marroquíes en España e Italia. Muy estable y soporte técnico siempre atento.',
      rev3Author: 'Rachid Mansouri',
      rev3Loc: '🇮🇹 Milán, Italia',
    },
    cta: {
      title: '¿Listo para Mejorar tu Experiencia de Streaming?',
      subtitle: 'Elige tu plan en Dólares ($), recibe tus datos en minutos y disfruta de calidad 4K sin cortes.',
      button: 'Ver Planes y Activar Ahora',
    },
    checkout: {
      title: 'Finalizar Pedido — iptvltd',
      planSummary: 'Detalles del plan:',
      billingPeriod: 'Período:',
      fullName: 'Nombre y Apellidos:',
      fullNamePlaceholder: 'Ej: John Smith',
      email: 'Correo Electrónico:',
      emailPlaceholder: 'tu.correo@ejemplo.com',
      phone: 'Teléfono / WhatsApp:',
      phonePlaceholder: '+1 (555) 000-0000',
      deviceType: 'Dispositivo principal:',
      appPlayer: 'Aplicación reproductora preferida:',
      paymentMethod: 'Método de pago preferido:',
      submitCta: 'Confirmar y Activar por WhatsApp',
      submitting: 'Procesando pedido...',
      trustText: 'Pago seguro • Activación rápida • Garantía de calidad',
      successTitle: '¡Pedido Registrado con Éxito!',
      successSubtitle: 'Los datos de tu suscripción han sido enviados a nuestro equipo:',
      orderId: 'N° de Pedido:',
      serverUrl: 'URL del Servidor:',
      username: 'Usuario Temporal:',
      m3uUrl: 'Enlace M3U:',
      openWhatsapp: 'Continuar en WhatsApp',
    },
    footer: {
      aboutText:
        'iptvltd es el servicio de referencia para disfrutar de televisión en vivo y entretenimiento digital con la más alta calidad.',
      location: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212, EE. UU.',
      product: 'Productos',
      support: 'Soporte',
      legal: 'Aviso Legal',
      terms: 'Términos de Servicio',
      privacy: 'Política de Privacidad',
      refund: 'Política de Reembolso',
      disclaimer: 'Exención de Responsabilidad',
      cookie: 'Cookies',
      rights: 'Todos los derechos reservados © iptvltd 2026',
      disclaimerNotice:
        'Aviso: Este sitio web no almacena contenidos con derechos de autor en sus servidores.',
      trustFast: 'Activación instantánea por WhatsApp',
      trustDevices: 'Compatible con todas las pantallas',
      trustServers: 'Servidores ultrarrápidos Anti-Freeze',
      trustSupport: 'Soporte técnico 24/7',
      trustSupportSub: 'Asistencia continua por WhatsApp',
      iboGuide: 'Guía de instalación IBO Player',
    },
    homeConversion: {
      freeTrialCta: 'Prueba Gratis 24 Horas',
      whatsappHelp: '¿Dudas antes de pedir? Habla 24/7 con Soporte en WhatsApp',
      howItWorksBadge: 'Listo en Menos de 5 Minutos',
      howItWorksTitle: 'Empieza a Ver en 3 Simples Pasos',
      howItWorksSubtitle: 'Sin técnicos, sin cables adicionales y sin permanencia.',
      step1Title: '1. Elige Plan y Conexiones',
      step1Desc: 'Escoge de 1 a 5 dispositivos simultáneos y la duración desde $10.99.',
      step2Title: '2. Credenciales en 5 Minutos',
      step2Desc: 'Recibe tu enlace M3U y acceso Xtream Codes por Email y WhatsApp.',
      step3Title: '3. Abre tu App y Disfruta 4K',
      step3Desc: 'Compatible con IBO Player, TiviMate e IPTV Smarters en todas las pantallas.',
      cableBadge: 'Ahorro Mensual Real',
      cableTitle: '¿Por Qué Pagar Cable + 5 Plataformas por Separado?',
      cableOldLabel: 'TV por Cable + Apps de Deportes y Cine',
      cableOldPrice: '$180+ / mes',
      cableNewLabel: 'Todo en Uno iptvltd (Plan Anual)',
      cableNewPrice: '$5.58 / mes',
      cableSavings: 'Ahorra Más del 90% Cada Mes',
      cableCta: 'Activar Plan Anual ($67)',
      guaranteeBadge: 'Garantía de Reembolso de 7 Días • Activación Instantánea • Sin Renovaciones Sorpresa',
      networkBadge: 'Red CDN Global de Ultra Baja Latencia ⚡',
      networkTitle: 'Diseñado para Streaming 4K en EE. UU., Reino Unido y Todo el Mundo',
      networkDesc: 'Estabilidad superior con nodos dedicados en Norteamérica, Reino Unido y Europa. Cero cortes en horas pico, deportes en directo a 60FPS y cine 4K HDR.',
      networkSports: 'Disfruta NFL, NBA, Champions League, LaLiga, Premier League y UFC PPV en 4K.',
      paymentsTitle: 'Métodos de Pago Aceptados',
      paymentsCta: 'Acceso Instantáneo por WhatsApp',
      faqBadge: 'Respuestas Rápidas',
      faqTitle: 'Preguntas Frecuentes',
      faqSubtitle: 'Resuelve tus dudas sobre estabilidad 4K, dispositivos compatibles y envío inmediato.',
      faqViewAll: 'Ver todas las FAQ',
      faqs: [
        { q: '¿Se corta la señal durante partidos de Champions o LaLiga?', a: 'No. Nuestros servidores Anti-Freeze de 10Gbps usan balanceo automático entre múltiples nodos para garantizar un 99.9% de estabilidad.' },
        { q: '¿En qué dispositivos y aplicaciones funciona?', a: 'Funciona en Firestick, Samsung Tizen, LG webOS, Apple TV, Google TV, Windows, Mac, iOS y Android con IBO Player, TiviMate o IPTV Smarters.' },
        { q: '¿Puedo probar 24 horas gratis antes de comprar?', a: 'Sí, entra en la página de Prueba Gratis 24h y verifica canales en directo y VOD en tu televisor sin compromiso.' },
        { q: '¿Cuánto tarda en llegar mi suscripción?', a: 'Entregamos tu lista M3U y Xtream Codes en 5 a 15 minutos por correo y WhatsApp.' },
        { q: '¿Cómo funcionan las 1 a 5 conexiones?', a: 'Selecciona de 1 a 5 pantallas simultáneas en el selector de precios para ver en varios televisores a la vez.' },
      ],
    },
  },
  it: {
    common: {
      siteName: 'iptvltd',
      tagline: 'Streaming TV dal Vivo 4K in Europa, USA e in Tutto il Mondo',
      pricing: 'Tariffe',
      getStarted: 'Inizia Ora',
      orderNow: 'Ordina Ora',
      contactSupport: 'Assistenza Clienti',
      whatsappChat: 'Assistenza WhatsApp',
      searchPlaceholder: 'Cerca canali, film, serie...',
      viewAll: 'Vedi Tutto',
      live: 'Dal Vivo',
      popular: 'Più Popolare',
      bestValue: 'Miglior Risparmio',
      included: 'Incluso',
      connections: 'Dispositivi simultanei',
      guarantee: 'Garanzia 4K & Anti-Blocco',
      instantActivation: 'Attivazione in 5-15 min',
      currency: 'Valuta',
      language: 'Lingua',
      copy: 'Copia',
      copied: 'Copiato!',
      close: 'Chiudi',
      loading: 'Caricamento...',
    },
    nav: {
      home: 'Home',
      football: 'Calcio e Partite',
      liveTv: 'Canali TV',
      movies: 'Film',
      series: 'Serie',
      resellers: 'Rivenditori',
      installationGuides: 'Guide',
      pricing: 'Tariffe',
      faq: 'FAQ',
      about: 'Chi Siamo',
      contact: 'Contatti',
    },
    hero: {
      badge: '🌍 #1 iptvltd • Streaming 4K Ultra HD Anti-Freeze',
      titleLine1: 'Risparmia l’85% sulla Pay-TV —',
      titleGradient: 'Oltre 25.000 Canali Live e Film 4K in 5 Minuti',
      titleLine2: 'Sport dal Vivo, Cinema e Serie TV su Ogni Schermo',
      description:
        'Serie A, Champions League, Premier League, NFL, NBA, UFC PPV e +120.000 VOD su Fire TV, Samsung, LG, Apple TV e smartphone — zero vincoli e prova gratuita 24 ore.',
      primaryCta: 'Vedi Piani e Prezzi (da $10.99)',
      secondaryCta: 'Esplora i Canali',
      whatsappCta: 'Attivazione Immediata via WhatsApp',
      statChannels: '+25.000',
      statChannelsLabel: 'Canali TV dal Vivo',
      statVod: '+120.000',
      statVodLabel: 'Film e Serie 4K',
      statUptime: '99.9%',
      statUptimeLabel: 'Stabilità Server Anti-Freeze',
      statActivation: '5 Minuti',
      statActivationLabel: 'Tempo medio di attivazione',
      trust1: 'Attivazione automatica in meno di 5 minuti',
      trust2: 'Server CDN ad alta velocità in USA, Regno Unito ed Europa',
      trust3: 'Garanzia soddisfatti o rimborsati 7 giorni e supporto 24/7',
    },
    moroccoHighlight: {
      badge: 'Rete CDN Globale a Bassa Latenza ⚡',
      title: 'Server 4K Ottimizzati per Europa, Regno Unito e Nord America',
      description:
        'Infrastruttura ridondante con tecnologia Anti-Freeze per vedere lo sport a 60FPS e i film in 4K HDR senza blocchi nelle ore di punta.',
      sportsNote: 'Copertura completa di Serie A, Champions League, Premier League, NFL, NBA e UFC PPV in 4K.',
      paymentsTitle: 'Metodi di pagamento sicuri accettati:',
      ctaButton: 'Ottieni Accesso Immediato su WhatsApp',
      cih: 'Carta Visa / Mastercard',
      attijari: 'PayPal e Venmo',
      cashplus: 'Apple Pay e Google Pay',
      wafacash: 'Cash App e Zelle',
      barid: 'Bonifico Rapido',
      cmi: 'Carta di Debito / Credito',
      paypal: 'PayPal',
      crypto: 'Criptovaluta (USDT / BTC)',
    },
    sports: {
      title: 'I Grandi Eventi Sportivi in Diretta 4K',
      subtitle: 'Serie A, Champions League, Botola Pro e campionati internazionali senza ritardi',
      liveBadge: 'Partita del Giorno',
      exclusiveBadge: '4K Esclusivo',
      viewSchedule: 'Guida TV Completa',
      watchLive: 'Guarda in Diretta',
      botola: 'Botola Pro Inwi',
      botolaSub: 'Raja, Wydad e tutte le squadre marocchine',
      ucl: 'UEFA Champions League',
      uclSub: 'Il meglio del calcio europeo per club',
      laliga: 'LaLiga EA Sports',
      laligaSub: 'El Clásico, Real Madrid e Barcellona',
      epl: 'Premier League',
      eplSub: 'Il grande calcio inglese in 4K',
    },
    liveChannels: {
      badge: 'Elenco Canali',
      title: 'Canali Marocchini, Italiani e Internazionali',
      subtitle: 'Sport, cinema, notizie, cartoni animati e documentari sempre disponibili',
      tabAll: 'Tutti',
      tabSports: 'Sport',
      tabEntertainment: 'Intrattenimento',
      tabNews: 'Notizie',
      tabMorocco: 'Marocco 🇲🇦',
      tabMovies: 'Cinema',
      tabKids: 'Bambini',
      exploreAll: 'Apri EPG e guida programmi',
    },
    catalog: {
      moviesTitle: 'Catalogo Film 4K',
      moviesBadge: 'Oltre 60.000 film in 4K',
      moviesSubtitle: 'Ultime uscite cinematografiche, film d’azione e grandi classici in 4K HDR',
      seriesTitle: 'Catalogo Serie TV',
      seriesBadge: 'Stagioni complete • +15.000 serie',
      seriesSubtitle: 'Stagioni complete con audio multilingua, sottotitoli e audio surround',
      action: 'Azione e Avventura',
      drama: 'Drammatico',
      sciFi: 'Fantascienza',
      comedy: 'Commedia',
      trending: 'Di Tendenza Ora',
    },
    pricing: {
      badge: 'Prezzi Chiari in Dollari ($) • Nessun Costo Nascosto',
      title: 'Scegli il Tuo Piano di Abbonamento',
      subtitle: 'Ogni piano include canali 4K, beIN Sports, archivio VOD e assistenza dedicata.',
      currencyNote: 'Prezzi visualizzati in Dollari Americani ($) senza costi nascosti.',
      moroccoPaymentsDesc: 'Metodi di pagamento locali e internazionali semplici e sicuri',
      month1: '1 Mese',
      month3: '3 Mesi',
      month6: '6 Mesi',
      month12: '12 Mesi (Annuale VIP)',
      perMonth: 'al mese',
      billedQuarterly: 'fatturato trimestralmente',
      billedBiannually: 'fatturato semestralmente',
      billedAnnually: 'fatturato annualmente (Miglior Offerta)',
      simultaneousDevices: 'Dispositivi simultanei',
      selectPlan: 'Seleziona Piano',
      compareTitle: 'Confronta i Piani',
      compareSubtitle: 'Panoramica dettagliata per scegliere la durata ideale.',
      stepsTitle: 'Configurazione Facile in 3 Passaggi',
      stepsSubtitle: 'Compatibile con Smart TV, Firestick, box Android e PC.',
      step1Title: 'Scegli la durata',
      step1Desc: 'Scegli 1, 3, 6 o 12 mesi in base alle tue esigenze.',
      step2Title: 'Conferma l’ordine',
      step2Desc: 'Indica il tuo dispositivo e app preferita (IBO Player, Smarters).',
      step3Title: 'Ricevi i codici e guarda subito',
      step3Desc: 'I tuoi accessi vengono consegnati in pochi minuti con una guida passo-passo.',
    },
    features: {
      title: 'Perché Scegliere iptvltd?',
      subtitle: 'Infrastruttura affidabile per lo streaming di alta qualità',
      f1Title: 'Attivazione Immediata',
      f1Desc: 'Ricevi i codici Xtream e link M3U via WhatsApp ed email in 5-15 minuti.',
      f2Title: 'Ampia Compatibilità',
      f2Desc: 'Compatibile con Fire TV Stick, Smart TV Samsung/LG, Apple TV, smartphone e PC.',
      f3Title: 'Tecnologia Anti-Freeze',
      f3Desc: 'Rete CDN ad alte prestazioni per prevenire blocchi durante le partite importanti.',
      f4Title: 'Supporto Tecnico 24/7',
      f4Desc: 'Tecnici a disposizione via WhatsApp per guidarti nella configurazione.',
    },
    devices: {
      title: 'Guarda su Qualsiasi Dispositivo',
      subtitle: 'Clicca sul tuo dispositivo per scaricare l’app ufficiale IBO Player o usa il codice Downloader',
      firestick: 'Amazon Fire TV / Stick',
      androidTv: 'Android TV & Google TV',
      appleTv: 'Apple TV & iOS',
      smartTv: 'Smart TV Samsung & LG',
      pcMac: 'Windows & macOS',
      magBox: 'Box MAG & Formuler',
      codeLabel: 'Codice Downloader: 481220',
      installApp: 'Scarica App',
    },
    testimonials: {
      title: 'Cosa Dicono i Nostri Abbonati in Marocco e all’Estero',
      subtitle: 'Recensioni verificate da utenti che guardano in 4K sui loro schermi',
      rev1Text: 'Il miglior server mai provato in Marocco con la fibra di Maroc Telecom. Partite di Champions e Botola in 4K senza alcun blocco. Assistenza WhatsApp fantastica.',
      rev1Author: 'Hamza Tazi',
      rev1Loc: '🇲🇦 Casablanca, Marocco',
      rev2Text: 'Esperienza perfetta su Smart TV Samsung con IBO Player. Tutti i canali sportivi e serie TV disponibili. Pagamento semplicissimo via CIH.',
      rev2Author: 'Yassine B.',
      rev2Loc: '🇲🇦 Rabat / Francia',
      rev3Text: 'Ottimo servizio IPTV per noi marocchini residenti in Italia. Canali beIN Sports e 2M perfetti, supporto WhatsApp disponibile ad ogni ora.',
      rev3Author: 'Rachid Mansouri',
      rev3Loc: '🇮🇹 Milano, Italia',
    },
    cta: {
      title: 'Pronto a Migliorare il Tuo Intrattenimento?',
      subtitle: 'Scegli il tuo piano in Dollari ($), ricevi gli accessi in 5 minuti e goditi lo streaming 4K senza interruzioni.',
      button: 'Vedi i Piani e Attiva Ora',
    },
    checkout: {
      title: 'Completa l’Ordine — iptvltd',
      planSummary: 'Dettagli abbonamento:',
      billingPeriod: 'Periodo:',
      fullName: 'Nome e Cognome:',
      fullNamePlaceholder: 'Es: John Smith',
      email: 'Indirizzo Email:',
      emailPlaceholder: 'tua.email@esempio.com',
      phone: 'Numero di Telefono / WhatsApp:',
      phonePlaceholder: '+1 (555) 000-0000',
      deviceType: 'Dispositivo principale:',
      appPlayer: 'Applicazione preferita:',
      paymentMethod: 'Metodo di pagamento scelto:',
      submitCta: 'Conferma e Attiva su WhatsApp',
      submitting: 'Elaborazione in corso...',
      trustText: 'Attivazione rapida • Supporto continuo • Garanzia di qualità',
      successTitle: 'Ordine Ricevuto con Successo!',
      successSubtitle: 'I dettagli del tuo ordine sono stati inviati al nostro team WhatsApp:',
      orderId: 'ID Ordine:',
      serverUrl: 'URL Server:',
      username: 'Nome Utente Provvisorio:',
      m3uUrl: 'Link Playlist M3U:',
      openWhatsapp: 'Continua su WhatsApp',
    },
    footer: {
      aboutText:
        'iptvltd è il servizio di riferimento per l’intrattenimento in streaming di alta qualità con canali in diretta, film e serie TV.',
      location: '9701 Wilshire Blvd. Suite 1000, Beverly Hills, CA 90212, USA',
      product: 'Prodotti',
      support: 'Supporto',
      legal: 'Note Legali',
      terms: 'Termini di Servizio',
      privacy: 'Informativa sulla Privacy',
      refund: 'Politica di Rimborso',
      disclaimer: 'Esclusione di Responsabilità',
      cookie: 'Cookie Policy',
      rights: 'Tutti i diritti riservati © iptvltd 2026',
      disclaimerNotice:
        'Avviso: Questo sito non ospita contenuti protetti da copyright sui propri server.',
      trustFast: 'Attivazione istantanea via WhatsApp',
      trustDevices: 'Supporto per tutti gli schermi e dispositivi',
      trustServers: 'Server ultra-veloci Anti-Freeze',
      trustSupport: 'Supporto tecnico 24/7',
      trustSupportSub: 'Assistenza continua via WhatsApp',
      iboGuide: 'Guida di configurazione IBO Player',
    },
    homeConversion: {
      freeTrialCta: 'Prova Gratuita 24 Ore',
      whatsappHelp: 'Domande prima di ordinare? Chatta 24/7 su WhatsApp',
      howItWorksBadge: 'Pronto in Meno di 5 Minuti',
      howItWorksTitle: 'Inizia a Guardare in 3 Semplici Passi',
      howItWorksSubtitle: 'Nessun tecnico, nessun cavo extra e zero vincoli annuali.',
      step1Title: '1. Scegli Piano e Connessioni',
      step1Desc: 'Seleziona da 1 a 5 dispositivi simultanei e la durata a partire da $10.99.',
      step2Title: '2. Credenziali in 5 Minuti',
      step2Desc: 'Ricevi lista M3U e codici Xtream direttamente via Email e WhatsApp.',
      step3Title: '3. Apri l’App e Guarda in 4K',
      step3Desc: 'Compatibile con IBO Player, TiviMate e Smarters su ogni Smart TV e box.',
      cableBadge: 'Confronto Risparmio',
      cableTitle: 'Perché Pagare 5 Abbonamenti Separati?',
      cableOldLabel: 'Pay-TV Tradizionale + App Sport e Cinema',
      cableOldPrice: '$180+ / mese',
      cableNewLabel: 'iptvltd Tutto-Incluso (Piano 12 Mesi)',
      cableNewPrice: '$5.58 / mese',
      cableSavings: 'Risparmia Oltre il 90% Ogni Mese',
      cableCta: 'Attiva Piano Annuale ($67)',
      guaranteeBadge: 'Garanzia di Rimborso 7 Giorni • Attivazione Immediata • Nessun Rinnovo Nascosto',
      networkBadge: 'Rete CDN Globale a Bassa Latenza ⚡',
      networkTitle: 'Progettato per Streaming 4K in Europa, USA e Tutto il Mondo',
      networkDesc: 'Stabilità superiore con nodi dedicati in Nord America, Regno Unito ed Europa. Zero buffering nelle ore di punta, sport live a 60FPS e film 4K HDR.',
      networkSports: 'Guarda Serie A, Champions League, Premier League, NFL, NBA e UFC PPV in 4K.',
      paymentsTitle: 'Metodi di Pagamento Accettati',
      paymentsCta: 'Accesso Immediato su WhatsApp',
      faqBadge: 'Risposte Rapide',
      faqTitle: 'Domande Frequenti',
      faqSubtitle: 'Tutto quello che devi sapere prima di attivare o richiedere la prova gratuita.',
      faqViewAll: 'Vedi tutte le FAQ',
      faqs: [
        { q: 'Ci sono blocchi durante le partite di Serie A o Champions League?', a: 'No. I nostri server 10Gbps Anti-Freeze bilanciano il traffico automaticamente garantendo un uptime del 99.9% anche durante i big match.' },
        { q: 'Quali dispositivi e app sono compatibili?', a: 'Firestick, Samsung Tizen, LG webOS, Apple TV, Google TV, Windows, Mac, iOS e Android tramite IBO Player, TiviMate e IPTV Smarters Pro.' },
        { q: 'Posso provare il servizio gratis per 24 ore?', a: 'Certo! Richiedi la prova gratuita di 24 ore sulla pagina Prova Gratuita per testare la qualità sulla tua TV.' },
        { q: 'Quanto tempo richiede la consegna dei dati di accesso?', a: 'Le credenziali Xtream Codes e il link M3U vengono inviati entro 5-15 minuti via Email e WhatsApp.' },
        { q: 'Come funzionano le connessioni multiple (1-5)?', a: 'Scegli da 1 a 5 schermi contemporanei nei tab dei prezzi per guardare canali diversi su più TV allo stesso tempo.' },
      ],
    },
  },
};
