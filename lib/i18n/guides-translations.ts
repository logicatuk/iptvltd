import { GuideItem } from '../types';
import { SupportedLanguage } from './types';
import { INSTALLATION_GUIDES } from '../guides';

export interface GuidesPageTexts {
  badge: string;
  title: string;
  description: string;
  featuredBadge: string;
  featuredTitle: string;
  featuredDesc: string;
  featuredCta: string;
  allGuidesHeading: string;
  allGuidesSubtitle: string;
  readGuide: string;
  durationMins: string;
  difficultyLabel: string;
  requirementsTitle: string;
  stepsTitle: string;
  troubleshootingTitle: string;
  faqTitle: string;
  backToGuides: string;
  needHelpTitle: string;
  needHelpDesc: string;
  subscribeCta: string;
  whatsappCta: string;
  breadcrumbsGuides: string;
}

export const GUIDES_PAGE_I18N: Record<SupportedLanguage, GuidesPageTexts> = {
  ar: {
    badge: 'شروحات الأجهزة الرسمية المعتمدة',
    title: 'طرق تشغيل وتثبيت iptvltd على جميع الأجهزة',
    description:
      'شروحات خطوة بخطوة بالصور لتشغيل اشتراكك بكل سهولة على شاشات التلفزيون الذكية، أجهزة Firestick، أندرويد بوكس، وآبل تي في بدون تقطيع وبأعلى جودة.',
    featuredBadge: 'التطبيق الموصى به للشاشات الذكية في المغرب',
    featuredTitle: 'طريقة تثبيت وتفعيل تطبيق IBO Player',
    featuredDesc:
      'دليل تفصيلي شامل لمعرفة كود الجهاز (Device MAC و Device Key) ورفع رابط الاشتراك عبر الموقع الرسمي للتطبيق وبدء المشاهدة فوراً.',
    featuredCta: 'قراءة دليل IBO Player بالكامل ←',
    allGuidesHeading: 'جميع أدلة التشغيل حسب نوع الجهاز',
    allGuidesSubtitle: 'اختر جهازك للبدء في خطوات التثبيت خطوة بخطوة في أقل من 5 دقائق',
    readGuide: 'عرض الشرح والخطوات',
    durationMins: 'دقائق للإعداد',
    difficultyLabel: 'مستوى الصعوبة',
    requirementsTitle: 'ما تحتاجه قبل البدء',
    stepsTitle: 'خطوات التثبيت والتفعيل خطوة بخطوة',
    troubleshootingTitle: 'حل المشاكل الشائعة والحلول السريعة',
    faqTitle: 'الأسئلة الشائعة حول تشغيل الاشتراك',
    backToGuides: 'الرجوع إلى جميع طرق التشغيل',
    needHelpTitle: 'هل تحتاج إلى مساعدة في التفعيل؟',
    needHelpDesc:
      'فريق الدعم الفني المغربي لدى iptvltd متواجد 7/7 عبر واتساب لمساعدتك في إدخال الكود خطوة بخطوة وتشغيل القنوات فوراً.',
    subscribeCta: 'أفضل عرض: باقة السنة $67 ($5.58/شهرياً)',
    whatsappCta: 'تفعيل فوري عبر واتساب',
    breadcrumbsGuides: 'طرق التشغيل',
  },
  fr: {
    badge: 'Tutoriels Officiels Appareils',
    title: 'Guides d’Installation iptvltd Pas à Pas',
    description:
      'Découvrez nos tutoriels vérifiés pour installer et configurer facilement votre abonnement IPTV sur Smart TV, Amazon Firestick, boîtiers Android et Apple TV en 4K UHD.',
    featuredBadge: 'Application Recommandée pour Smart TV',
    featuredTitle: 'Comment Installer & Configurer IBO Player',
    featuredDesc:
      'Guide pas à pas pour récupérer votre Device MAC et Device Key, associer votre liste de lecture en ligne en toute sécurité et démarrer vos flux directs.',
    featuredCta: 'Lire le guide complet IBO Player →',
    allGuidesHeading: 'Tous les Guides par Type d’Appareil',
    allGuidesSubtitle: 'Sélectionnez votre appareil pour commencer la configuration en moins de 5 minutes.',
    readGuide: 'Voir le tutoriel complet',
    durationMins: 'min de configuration',
    difficultyLabel: 'Difficulté',
    requirementsTitle: 'Ce dont vous avez besoin avant de commencer',
    stepsTitle: 'Étapes d’installation et de configuration',
    troubleshootingTitle: 'Résolution des problèmes fréquents',
    faqTitle: 'Questions fréquentes sur l’installation',
    backToGuides: 'Retour à tous les guides',
    needHelpTitle: 'Besoin d’aide pour la configuration ?',
    needHelpDesc:
      'Notre assistance technique iptvltd est joignable 7j/7 sur WhatsApp pour vous guider pas à pas et activer votre abonnement en direct.',
    subscribeCta: 'Meilleure Offre : 1 An à $67 ($5.58/mois)',
    whatsappCta: 'Assistance WhatsApp Directe',
    breadcrumbsGuides: 'Guides d’installation',
  },
  en: {
    badge: 'Official Device Walkthroughs',
    title: 'IPTV Installation & Setup Guides | iptvltd',
    description:
      'Follow our verified, straightforward setup tutorials for your Smart TV, streaming stick, Android box, or Apple TV. Only legitimate official app store methods are documented.',
    featuredBadge: 'Recommended Player for Smart TVs',
    featuredTitle: 'How to Install & Configure IBO Player',
    featuredDesc:
      'Step-by-step walkthrough explaining how to find your unique Device MAC and Device Key, upload your playlist safely via the official web portal, and start streaming live sports.',
    featuredCta: 'Read Full IBO Player Guide →',
    allGuidesHeading: 'All Device Installation Tutorials',
    allGuidesSubtitle: 'Select your streaming device below to get running in under 5 minutes.',
    readGuide: 'Read Full Tutorial',
    durationMins: 'mins setup time',
    difficultyLabel: 'Difficulty',
    requirementsTitle: 'Prerequisites & What You Need',
    stepsTitle: 'Step-by-Step Installation Instructions',
    troubleshootingTitle: 'Common Troubleshooting & Quick Fixes',
    faqTitle: 'Frequently Asked Setup Questions',
    backToGuides: 'Back to all installation guides',
    needHelpTitle: 'Need Immediate Setup Assistance?',
    needHelpDesc:
      'Our dedicated iptvltd support team is available 7/7 on WhatsApp to guide you through activation and get your 4K channels streaming immediately.',
    subscribeCta: 'Best Offer: 1 Year at $67 ($5.58/mo)',
    whatsappCta: 'Instant WhatsApp Support',
    breadcrumbsGuides: 'Installation Guides',
  },
  es: {
    badge: 'Tutoriales Oficiales de Dispositivos',
    title: 'Guías de Instalación iptvltd Paso a Paso',
    description:
      'Aprende a configurar tu suscripción IPTV en Smart TV (Samsung y LG), Amazon Firestick, cajas Android y Apple TV con tutoriales oficiales paso a paso.',
    featuredBadge: 'Reproductor Recomendado para Smart TV',
    featuredTitle: 'Cómo Instalar y Configurar IBO Player',
    featuredDesc:
      'Guía paso a paso para localizar tu Device MAC y Device Key, vincular tu lista de canales de forma segura y disfrutar de deportes y cine en 4K.',
    featuredCta: 'Leer la guía completa de IBO Player →',
    allGuidesHeading: 'Todas las Guías por Dispositivo',
    allGuidesSubtitle: 'Selecciona tu dispositivo para empezar a ver tus canales en menos de 5 minutos.',
    readGuide: 'Ver guía completa',
    durationMins: 'minutos de configuración',
    difficultyLabel: 'Dificultad',
    requirementsTitle: 'Requisitos previos antes de empezar',
    stepsTitle: 'Instrucciones paso a paso',
    troubleshootingTitle: 'Solución de problemas comunes',
    faqTitle: 'Preguntas frecuentes sobre la instalación',
    backToGuides: 'Volver a todas las guías',
    needHelpTitle: '¿Necesitas ayuda con la instalación?',
    needHelpDesc:
      'El equipo de soporte de iptvltd está disponible los 7 días de la semana en WhatsApp para guiarte en cada paso.',
    subscribeCta: 'Mejor Oferta: 1 Año por $67 ($5.58/mes)',
    whatsappCta: 'Soporte Inmediato por WhatsApp',
    breadcrumbsGuides: 'Guías de instalación',
  },
  it: {
    badge: 'Guide Ufficiali per Dispositivi',
    title: 'Guide d’Installazione iptvltd Passo dopo Passo',
    description:
      'Scopri i nostri tutorial verificati per configurare il tuo abbonamento IPTV su Smart TV, Amazon Firestick, Android Box e Apple TV in 4K UHD senza interruzioni.',
    featuredBadge: 'Player Consigliato per Smart TV',
    featuredTitle: 'Come Installare e Configurare IBO Player',
    featuredDesc:
      'Guida completa per trovare il tuo Device MAC e Device Key, caricare la tua playlist in tutta sicurezza sul portale ufficiale e iniziare lo streaming.',
    featuredCta: 'Leggi la guida completa IBO Player →',
    allGuidesHeading: 'Tutte le Guide per Dispositivo',
    allGuidesSubtitle: 'Seleziona il tuo dispositivo per avviare la configurazione in meno di 5 minuti.',
    readGuide: 'Leggi la guida completa',
    durationMins: 'minuti di configurazione',
    difficultyLabel: 'Difficoltà',
    requirementsTitle: 'Requisiti prima di iniziare',
    stepsTitle: 'Istruzioni passo dopo passo',
    troubleshootingTitle: 'Risoluzione problemi comuni',
    faqTitle: 'Domande frequenti sull’installazione',
    backToGuides: 'Torna a tutte le guide',
    needHelpTitle: 'Hai bisogno di supporto per la configurazione?',
    needHelpDesc:
      'Il team di supporto tecnico iptvltd è disponibile 7 giorni su 7 su WhatsApp per guidarti passo dopo passo nell’attivazione.',
    subscribeCta: 'Migliore Offerta: 1 Anno a $67 ($5.58/mese)',
    whatsappCta: 'Supporto WhatsApp Diretto',
    breadcrumbsGuides: 'Guide di installazione',
  },
};

// Localized full guide contents
export const GUIDES_CONTENT_I18N: Record<SupportedLanguage, Record<string, Partial<GuideItem>>> = {
  ar: {
    'ibo-player': {
      title: 'طريقة تثبيت وتفعيل تطبيق IBO Player على الشاشات الذكية وأندرويد',
      shortTitle: 'دليل تشغيل IBO Player',
      device: 'شاشات سامسونج، LG، أندرويد تي في، وأجهزة فايرستيك',
      category: 'الشاشات الذكية وأندرويد',
      difficulty: 'Quick',
      description:
        'يعد تطبيق IBO Player من أفضل وأسرع مشغلات البث التلفزيوني للشاشات الذكية الحديثة، حيث يتميز بسرعة تنقل فائقة بين القنوات ودليل برامج EPG احترافي.',
      requirements: [
        'شاشة ذكية متوافقة (Samsung Tizen 2018+ أو LG webOS 4.0+) أو جهاز Android TV / Firestick',
        'بيانات اشتراك iptvltd سارية (رابط M3U أو بيانات Xtream Codes)',
        'اتصال إنترنت بسرعة 25 ميجابت/ثانية على الأقل لبث 4K بدون تقطيع',
        'هاتف أو كمبيوتر لرفع بيانات الاشتراك على موقع IBO Player الرسمي',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'تثبيت تطبيق IBO Player من متجر التطبيقات',
          description:
            'افتح متجر التطبيقات الرسمي في شاشتك (Samsung Smart Hub أو LG Content Store أو Google Play). ابحث عن "IBO Player" واضغط على تثبيت / تحميل.',
        },
        {
          stepNumber: 2,
          title: 'تشغيل التطبيق لأول مرة',
          description:
            'بعد اكتمال التنزيل، افتح تطبيق IBO Player من القائمة الرئيسية لشاشتك. ستظهر لك شاشة الترحيب مع فترة تجريبية مجانية يقدمها مطور التطبيق.',
        },
        {
          stepNumber: 3,
          title: 'استخراج كود الجهاز (Device MAC و Device Key)',
          description:
            'في الشاشة الرئيسية للتطبيق أو من قائمة الإعدادات (Settings)، دوّن رقم "Device MAC" الخاص بك ورمز "Device Key" المكون من 6 أرقام. احتفظ بهذه الشاشة مفتوحة.',
          tip: 'كود MAC و Key هما هويتان فريدتان لشاشتك تتيحان ربط الاشتراك بأمان دون الحاجة لكتابة روابط طويلة عبر جهاز التحكم (الريموت).',
        },
        {
          stepNumber: 4,
          title: 'فتح موقع إدارة IBO Player من هاتفك أو حاسوبك',
          description:
            'من متصفح هاتفك أو الحاسوب، توجه إلى الرابط الرسمي: https://iboplayer.com/device/login ثم أدخل Device MAC و Device Key واضغط "Login".',
        },
        {
          stepNumber: 5,
          title: 'إضافة رابط اشتراك iptvltd',
          description:
            'اضغط على "+ Add Playlist" أو "+ Add XC Playlist". اكتب اسم السيرفر (مثلاً "iptvltd Premium") ثم أدخل رابط M3U أو بيانات Xtream Codes (رابط السيرفر، اسم المستخدم، وكلمة المرور) المستلمة عبر واتساب.',
        },
        {
          stepNumber: 6,
          title: 'حفظ وإعادة تحميل القنوات',
          description:
            'اضغط على "Save". عد إلى شاشتك واضغط على زر "Reload / Refresh Playlist" في تطبيق IBO Player. سيتم تنزيل جميع باقات القنوات ومكتبة الأفلام والمسلسلات في ثوانٍ.',
        },
        {
          stepNumber: 7,
          title: 'بدء المشاهدة بجودة 4K',
          description:
            'اختر "Live TV" لتصفح القنوات الرياضية (beIN Sports، البطولة الاحترافية Inwi، والقنوات العالمية) مع جدول المباريات EPG الكامل.',
        },
      ],
      troubleshooting: [
        {
          issue: 'رسالة "Playlist loading failed" أو عدم ظهور القنوات',
          solution:
            'تأكد من عدم وجود مسافات فارغة في بداية أو نهاية رابط M3U أو بيانات السيرفر، وتأكد من اتصال الشاشة بالإنترنت.',
        },
        {
          issue: 'تقطيع في قنوات المباريات 4K',
          solution:
            'من إعدادات IBO Player (Settings > Player Engine)، بدّل بين خيار Hardware Decoder (HW) و Software Decoder (SW) لتفعيل تسريع كرت الشاشة.',
        },
        {
          issue: 'دليل البرامج EPG لا يتطابق مع الوقت الحالي',
          solution: 'انتقل إلى Settings > Time Shift وتأكد من ضبط المنطقة الزمنية الصحيحة للمغرب (GMT+1).',
        },
      ],
      faqs: [
        {
          question: 'هل تطبيق IBO Player مجاني؟',
          answer:
            'يمنحك تطبيق IBO Player تجربة مجانية لمدة 7 أيام من مطوره، بعدها يتم تفعيله برسم رمزي لمرة واحدة عبر موقعهم، بينما يوفر لك iptvltd اشتراك البث والقنوات.',
        },
        {
          question: 'هل يمكنني تشغيل الاشتراك على أكثر من شاشة؟',
          answer:
            'نعم، يمكنك تثبيت التطبيق على أجهزتك. المشاهدة المتزامنة تعتمد على باقتك (باقات 6 أشهر وسنة تشمل شاشتين في نفس الوقت).',
        },
      ],
    },
    firestick: {
      title: 'طريقة تثبيت وتشغيل IPTV على Amazon Fire TV Stick / Cube',
      shortTitle: 'دليل أجهزة Amazon Firestick',
      device: 'Amazon Fire TV Stick 4K, Max, Cube & Fire TV',
      category: 'أجهزة البث',
      difficulty: 'Easy',
      description:
        'شرح مبسط خطوة بخطوة لتشغيل اشتراك iptvltd على أي جهاز أمازون فايرستيك باستخدام تطبيق Downloader الرسمي.',
      requirements: [
        'جهاز Amazon Fire TV Stick متصل بالشاشة والواي فاي',
        'حساب أمازون مسجل للدخول إلى متجر التطبيقات',
        'تطبيق Downloader (مجاني على متجر أمازون)',
        'بيانات اشتراك iptvltd',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'تثبيت تطبيق Downloader',
          description:
            'من الشاشة الرئيسية للفايرستيك، اذهب إلى "Find" ثم "Search". اكتب "Downloader"، اختر الأيقونة البرتقالية واضغط "Get" أو "Download".',
        },
        {
          stepNumber: 2,
          title: 'تفعيل إذن تثبيت التطبيقات غير المعروفة',
          description:
            'انتقل إلى إعدادات الفايرستيك (أيقونة الترس) > My Fire TV > Developer Options. اختر "Install Unknown Apps" وقم بتفعيل تطبيق "Downloader" إلى ON. (إذا كان خيار Developer Options مخفياً، اضغط على About > Fire TV Stick سبع مرات متتالية لإظهاره).',
        },
        {
          stepNumber: 3,
          title: 'تحميل مشغل القنوات بكود التحميل السريع',
          description:
            'افتح تطبيق Downloader وأدخل كود التحميل السريع (مثل كود 481220 لتطبيق IBO Player أو كود Smarters Pro) واضغط Go ثم Install.',
        },
        {
          stepNumber: 4,
          title: 'تسجيل الدخول ببيانات Xtream Codes',
          description:
            'افتح المشغل، اختر "Login with Xtream Codes API"، وأدخل رابط السيرفر واسم المستخدم وكلمة المرور المرسلة لك عبر واتساب.',
        },
        {
          stepNumber: 5,
          title: 'الاستمتاع بالبث المباشر والأفلام',
          description: 'انتظر ثوانٍ لاكتمال تحميل القنوات وابدأ متابعة مبارياتك وقنواتك المفضلة بجودة 4K فائقة وبدون تقطيع.',
        },
      ],
      troubleshooting: [
        {
          issue: 'خيار Developer Options غير ظاهر في الإعدادات',
          solution:
            'اذهب إلى Settings > My Fire TV > About ثم حدد اسم جهازك واضغط زر Select في جهاز التحكم 7 مرات حتى تظهر رسالة "You are now a developer".',
        },
        {
          issue: 'تطبيق Downloader يعطي خطأ 403',
          solution: 'أعد تشغيل جهاز الفايرستيك من الإعدادات Settings > My Fire TV > Restart وتأكد من اتصال الإنترنت.',
        },
      ],
      faqs: [
        {
          question: 'أي موديل فايرستيك هو الأفضل للبث؟',
          answer:
            'موديلات Fire TV Stick 4K Max و Fire TV Cube تقدم أقوى معالجات ودعم Wi-Fi 6E لتبديل سريع جداً بين القنوات بدون أي بطء.',
        },
      ],
    },
    android: {
      title: 'طريقة تشغيل IPTV على شاشات وأجهزة أندرويد و Google TV',
      shortTitle: 'دليل Android TV و Google TV',
      device: 'Google TV Chromecast, Nvidia Shield, Sony Bravia, Xiaomi Box',
      category: 'أندرويد تي في',
      difficulty: 'Easy',
      description:
        'قم بضبط اشتراك IPTV على شاشات وأجهزة أندرويد بوكس الرسمية باستخدام التطبيقات المتاحة مباشرة في متجر Google Play.',
      requirements: ['شاشة أو جهاز Android TV أو Google TV متصل بالشبكة', 'حساب Google Play Store', 'بيانات اشتراك iptvltd'],
      steps: [
        {
          stepNumber: 1,
          title: 'فتح متجر Google Play Store',
          description: 'من واجهة شاشتك، اذهب إلى تبويب التطبيقات وافتح متجر Google Play الرسمي.',
        },
        {
          stepNumber: 2,
          title: 'البحث عن TiviMate أو IBO Player',
          description: 'ابحث عن "TiviMate IPTV Player" أو "IBO Player" واضغط على تثبيت.',
        },
        {
          stepNumber: 3,
          title: 'إدخال بيانات اشتراك iptvltd',
          description: 'افتح التطبيق، اختر إضافة قائمة قنوات (+ Add Playlist) ثم Xtream Codes API وأدخل بياناتك.',
        },
        {
          stepNumber: 4,
          title: 'تحميل القنوات وضبط المفضلة',
          description: 'انتظر لحظات لتحديث دليل القنوات EPG، ورتّب قنواتك المفضلة للمشاهدة السريعة.',
        },
      ],
      troubleshooting: [
        {
          issue: 'عدم تزامن الصوت مع الصورة في بعض القنوات',
          solution: 'في إعدادات مشغل الصوت بالتطبيق، غيّر وضع الصوت إلى PCM أو اضبط تأخير الصوت على -100ms.',
        },
      ],
      faqs: [
        {
          question: 'هل جهاز Nvidia Shield ممتاز لـ IPTV؟',
          answer:
            'نعم، يعتبر Nvidia Shield TV Pro من أفضل أجهزة البث في العالم بفضل تقنية الذكاء الاصطناعي لتحسين جودة الصورة 4K ومنفذ إيثرنت فائق السرعة.',
        },
      ],
    },
    'smart-tv': {
      title: 'طريقة تشغيل IPTV على شاشات سامسونج و LG الذكية',
      shortTitle: 'دليل شاشات سامسونج و LG',
      device: 'شاشات سامسونج Tizen وشاشات LG webOS',
      category: 'الشاشات الذكية',
      difficulty: 'Quick',
      description: 'تشغيل مباشر على شاشتك الذكية بدون الحاجة لأجهزة خارجية أو كابلات عبر تطبيقات المتجر الرسمي.',
      requirements: [
        'شاشة سامسونج أو LG ذكية متصلة بالإنترنت',
        'اتصال إنترنت سريع وثابت',
        'بيانات اشتراك iptvltd',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'البحث في متجر تطبيقات التلفاز',
          description: 'في سامسونج افتح Apps، وفي LG افتح LG Content Store. ابحث عن تطبيق "IBO Player".',
        },
        {
          stepNumber: 2,
          title: 'تثبيت التطبيق وتسجيل كود MAC',
          description: 'ثبّت التطبيق وافتحه، وسجل رقم Device MAC و Device Key الظاهر على الشاشة.',
        },
        {
          stepNumber: 3,
          title: 'رفع قائمة القنوات من الهاتف أو الحاسوب',
          description: 'ادخل إلى موقع iboplayer.com، سجل الدخول ببيانات شاشتك وضع رابط M3U أو بيانات Xtream Codes.',
        },
        {
          stepNumber: 4,
          title: 'إعادة تحميل التطبيق والمشاهدة',
          description: 'اضغط زر Reload في التلفاز لتظهر كل القنوات والأفلام فوراً.',
        },
      ],
      troubleshooting: [
        {
          issue: 'التطبيق غير موجود في متجر التلفاز',
          solution: 'تأكد من تحديث نظام تشغيل شاشتك إلى آخر إصدار من قائمة الإعدادات > الدعم > تحديث البرنامج.',
        },
      ],
      faqs: [
        {
          question: 'هل أحتاج لجهاز فايرستيك إذا كانت لدي شاشة سامسونج ذكية؟',
          answer:
            'لا! يمكنك تشغيل تطبيق IBO Player مباشرة على شاشة سامسونج دون الحاجة لشراء أي جهاز إضافي.',
        },
      ],
    },
    'apple-tv': {
      title: 'طريقة تشغيل IPTV على Apple TV 4K وأجهزة iOS',
      shortTitle: 'دليل Apple TV 4K و iOS',
      device: 'Apple TV 4K, Apple TV HD, iPad, iPhone',
      category: 'بيئة آبل Apple',
      difficulty: 'Easy',
      description: 'تمتع ببث سلس بسرعة 60 إطاراً في الثانية وجودة 4K مذهلة على جهاز Apple TV مع أفضل المشغلات.',
      requirements: ['جهاز Apple TV 4K أو Apple TV HD بنظام tvOS 14+', 'حساب Apple ID نشط', 'بيانات اشتراك iptvltd'],
      steps: [
        {
          stepNumber: 1,
          title: 'فتح متجر App Store على Apple TV',
          description: 'افتح متجر التطبيقات وابحث عن تطبيق "IPTVX" أو "Smarters Player Lite" أو "IBO Player".',
        },
        {
          stepNumber: 2,
          title: 'تحميل التطبيق وفتحه',
          description: 'حمّل التطبيق وافتحه وامنحه صلاحيات الشبكة المحلية عند الطلب.',
        },
        {
          stepNumber: 3,
          title: 'ربط بيانات الاشتراك',
          description: 'اختر Xtream Codes API أو M3U، واستخدم كيبورد الآيفون للصق الرابط والبيانات بسهولة.',
        },
        {
          stepNumber: 4,
          title: 'بدء المشاهدة بجودة 4K HDR',
          description: 'استفد من قوة معالج Apple Bionic لتبديل القنوات الفوري وسلاسة المشاهدة.',
        },
      ],
      troubleshooting: [
        {
          issue: 'بطء في تحميل القنوات الكثيرة',
          solution: 'من إعدادات التطبيق، عطّل ميزة مزامنة الأفلام عند بدء التشغيل أو ارفع حجم الذاكرة المؤقتة (Buffer).',
        },
      ],
      faqs: [
        {
          question: 'هل يدعم Apple TV الصوت المحيطي Dolby؟',
          answer: 'نعم، في القنوات والأفلام التي تدعم Dolby Digital يتم فك تشفير الصوت المحيطي تلقائياً.',
        },
      ],
    },
  },
  fr: {
    'ibo-player': {
      title: 'Comment Installer et Configurer IBO Player sur Smart TV et Android',
      shortTitle: 'Guide de Configuration IBO Player',
      device: 'Samsung Tizen, LG webOS, Android TV et Firestick',
      category: 'Smart TV & Android',
      difficulty: 'Quick',
      description:
        'IBO Player est l’un des meilleurs lecteurs multimédias pour Smart TV modernes, offrant un zapping ultra-rapide et une interface EPG style Netflix.',
      requirements: [
        'Smart TV compatible (Samsung Tizen 2018+, LG webOS 4.0+) ou appareil Android TV / Firestick',
        'Identifiants d’abonnement iptvltd actifs (URL M3U ou accès Xtream Codes)',
        'Connexion Internet d’au moins 25 Mbps pour un streaming 4K fluide',
        'Un smartphone ou ordinateur pour associer votre playlist sur le portail IBO officiel',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Installer IBO Player depuis la boutique de votre téléviseur',
          description:
            'Ouvrez le magasin d’applications officiel (Samsung Smart Hub, LG Content Store ou Google Play). Recherchez "IBO Player" et cliquez sur Installer.',
        },
        {
          stepNumber: 2,
          title: 'Lancer l’application sur votre écran',
          description:
            'Lancez IBO Player depuis votre écran d’accueil. Vous serez accueilli avec l’écran de bienvenue et la période d’essai de 7 jours fournie par le développeur.',
        },
        {
          stepNumber: 3,
          title: 'Repérer votre Device MAC & Device Key',
          description:
            'Sur l’écran principal ou dans les Paramètres (Settings), notez votre "Device MAC Address" et votre "Device Key" à 6 chiffres. Laissez cet écran ouvert.',
          tip: 'Ces identifiants matériels uniques évitent d’avoir à saisir de longues adresses avec votre télécommande.',
        },
        {
          stepNumber: 4,
          title: 'Ouvrir le portail IBO sur votre téléphone ou PC',
          description:
            'Sur votre navigateur mobile ou d’ordinateur, rendez-vous sur https://iboplayer.com/device/login, entrez votre Device MAC et Device Key, puis cliquez sur "Login".',
        },
        {
          stepNumber: 5,
          title: 'Ajouter votre playlist iptvltd',
          description:
            'Cliquez sur "+ Add Playlist" ou "+ Add XC Playlist". Donnez un nom (ex. "iptvltd Premium"), puis collez votre lien M3U ou vos identifiants Xtream Codes reçus par WhatsApp.',
        },
        {
          stepNumber: 6,
          title: 'Enregistrer et actualiser sur votre téléviseur',
          description:
            'Cliquez sur "Save". Sur votre téléviseur, sélectionnez "Reload / Refresh Playlist" dans IBO Player. Vos chaînes et VOD se synchronisent en quelques secondes.',
        },
        {
          stepNumber: 7,
          title: 'Profiter du streaming en 4K UHD',
          description:
            'Sélectionnez "Live TV" pour vos flux sportifs beIN Sports, Botola Pro Inwi, chaînes françaises et internationales avec grille horaire complète.',
        },
      ],
      troubleshooting: [
        {
          issue: 'Message "Playlist loading failed" ou liste vide',
          solution:
            'Vérifiez qu’aucun espace n’a été inséré au début ou à la fin de votre URL M3U et contrôlez la connexion Internet de votre écran.',
        },
        {
          issue: 'Saccades sur les chaînes sportives 4K',
          solution:
            'Dans Paramètres > Player Engine, basculez entre Hardware Decoder (HW) et Software Decoder (SW) pour activer l’accélération matérielle.',
        },
      ],
      faqs: [
        {
          question: 'L’application IBO Player est-elle gratuite ?',
          answer:
            'IBO Player offre 7 jours d’essai gratuit par son développeur, puis s’active pour un montant unique sur leur site. iptvltd fournit l’abonnement aux flux et chaînes.',
        },
      ],
    },
    firestick: {
      title: 'Comment Installer iptvltd sur Amazon Fire TV Stick / Cube',
      shortTitle: 'Guide Amazon Firestick',
      device: 'Amazon Fire TV Stick 4K, Max, Cube & Fire TV',
      category: 'Clés de Streaming',
      difficulty: 'Easy',
      description:
        'Tutoriel complet pas à pas pour configurer votre abonnement iptvltd sur n’importe quel Fire TV Stick avec l’application officielle Downloader.',
      requirements: [
        'Amazon Fire TV Stick connecté en HDMI et au Wi-Fi',
        'Compte Amazon connecté pour accéder à l’Appstore',
        'Application Downloader (gratuite sur l’Amazon Appstore)',
        'Identifiants d’abonnement iptvltd',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Installer l’application Downloader',
          description:
            'Depuis l’écran d’accueil Fire TV, allez sur Rechercher. Tapez "Downloader", sélectionnez l’icône orange et cliquez sur Télécharger.',
        },
        {
          stepNumber: 2,
          title: 'Autoriser les applications de sources inconnues',
          description:
            'Allez dans Paramètres > Ma Fire TV > Options pour les développeurs. Activez l’autorisation pour Downloader.',
        },
        {
          stepNumber: 3,
          title: 'Télécharger le lecteur avec le code rapide',
          description:
            'Ouvrez Downloader, saisissez le code rapide (ex. 481220 pour IBO Player ou le code Smarters Pro) et cliquez sur Installer.',
        },
        {
          stepNumber: 4,
          title: 'Se connecter avec les identifiants Xtream Codes',
          description:
            'Ouvrez le lecteur, choisissez "Login with Xtream Codes API" et saisissez le serveur, identifiant et mot de passe envoyés par WhatsApp.',
        },
        {
          stepNumber: 5,
          title: 'Profiter de la télévision en direct et des films',
          description: 'Laissez les chaînes se charger et profitez d’un zapping fluide en 4K sans coupure.',
        },
      ],
      troubleshooting: [
        {
          issue: 'Options développeurs masquées',
          solution:
            'Allez dans Paramètres > Ma Fire TV > À propos. Mettez en surbrillance "Fire TV Stick" et cliquez 7 fois rapidement sur le bouton central de la télécommande.',
        },
      ],
      faqs: [
        {
          question: 'Quel modèle de Firestick choisir pour les meilleures performances ?',
          answer:
            'Les Fire TV Stick 4K Max et Fire TV Cube offrent les processeurs les plus puissants et le Wi-Fi 6E pour un changement de chaîne instantané.',
        },
      ],
    },
  },
  es: {
    'ibo-player': {
      title: 'Cómo Instalar y Configurar IBO Player en Smart TV y Android',
      shortTitle: 'Guía de IBO Player',
      device: 'Samsung Tizen, LG webOS, Android TV y Firestick',
      category: 'Smart TV & Android',
      difficulty: 'Quick',
      description:
        'IBO Player es una de las aplicaciones más veloces para Smart TVs modernas con cambio instantáneo de canales y guía EPG estilo Netflix.',
      requirements: [
        'Smart TV compatible (Samsung Tizen 2018+, LG webOS 4.0+) o dispositivo Android / Firestick',
        'Credenciales activas de iptvltd (enlace M3U o API Xtream Codes)',
        'Conexión a Internet de 25+ Mbps para reproducción 4K',
        'Móvil o PC para sincronizar tu lista en la web de IBO Player',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Instalar IBO Player desde la tienda de tu TV',
          description:
            'Abre la tienda de aplicaciones de tu televisor (Samsung Apps, LG Content Store o Google Play). Busca "IBO Player" e instálalo.',
        },
        {
          stepNumber: 2,
          title: 'Abrir la aplicación',
          description: 'Abre IBO Player para ver la pantalla inicial y la prueba de 7 días otorgada por el desarrollador.',
        },
        {
          stepNumber: 3,
          title: 'Copiar Device MAC y Device Key',
          description: 'Anota tu Device MAC Address y tu Device Key de 6 dígitos que aparecen en pantalla.',
        },
        {
          stepNumber: 4,
          title: 'Abrir el portal oficial de IBO',
          description: 'En tu móvil u ordenador entra a https://iboplayer.com/device/login e inicia sesión con tus datos.',
        },
        {
          stepNumber: 5,
          title: 'Añadir lista iptvltd',
          description: 'Haz clic en "+ Add Playlist", escribe "iptvltd" e introduce tus datos M3U o Xtream Codes.',
        },
        {
          stepNumber: 6,
          title: 'Guardar y recargar en la TV',
          description: 'Guarda los cambios y pulsa "Reload Playlist" en tu televisor para sincronizar todos los canales.',
        },
        {
          stepNumber: 7,
          title: 'Disfrutar de canales 4K sin cortes',
          description: 'Accede a Live TV, deportes en directo, películas y series con calidad 4K HDR.',
        },
      ],
      troubleshooting: [
        {
          issue: 'Error al cargar canales o lista vacía',
          solution: 'Verifica que no haya espacios en blanco en la URL M3U y comprueba la conexión de tu Smart TV.',
        },
      ],
      faqs: [
        {
          question: '¿Es gratis IBO Player?',
          answer:
            'Ofrece 7 días de prueba gratis. Tras el periodo, se activa con un pago único al desarrollador en su web oficial.',
        },
      ],
    },
  },
  it: {
    'ibo-player': {
      title: 'Come Installare e Configurare IBO Player su Smart TV e Android',
      shortTitle: 'Guida di IBO Player',
      device: 'Samsung Tizen, LG webOS, Android TV e Firestick',
      category: 'Smart TV & Android',
      difficulty: 'Quick',
      description:
        'IBO Player è tra le migliori applicazioni IPTV per Smart TV moderne, con zapping immediato e guida EPG in stile Netflix.',
      requirements: [
        'Smart TV compatibile (Samsung Tizen 2018+, LG webOS 4.0+) o dispositivo Android TV / Firestick',
        'Credenziali iptvltd attive (link M3U o credenziali Xtream Codes)',
        'Connessione Internet veloce (25+ Mbps per 4K fluido)',
        'Smartphone o PC per caricare la lista sul portale IBO',
      ],
      steps: [
        {
          stepNumber: 1,
          title: 'Installare IBO Player dallo store della TV',
          description:
            'Apri lo store ufficiale (Samsung Smart Hub, LG Content Store o Google Play). Cerca "IBO Player" e installa.',
        },
        {
          stepNumber: 2,
          title: 'Avviare l’applicazione',
          description: 'Apri IBO Player per visualizzare la schermata iniziale con i 7 giorni di prova gratuita.',
        },
        {
          stepNumber: 3,
          title: 'Annotare Device MAC e Device Key',
          description: 'Segna il tuo Device MAC e il codice Device Key visualizzati sullo schermo del televisore.',
        },
        {
          stepNumber: 4,
          title: 'Accedere al portale ufficiale IBO',
          description: 'Visita da smartphone o PC https://iboplayer.com/device/login ed inserisci i tuoi codici.',
        },
        {
          stepNumber: 5,
          title: 'Aggiungere la playlist iptvltd',
          description: 'Clicca su "+ Add Playlist", inserisci il nome e incolla i tuoi dati M3U o Xtream Codes.',
        },
        {
          stepNumber: 6,
          title: 'Salvare e ricaricare sulla TV',
          description: 'Salva sul sito e clicca "Reload / Refresh Playlist" sulla tua TV per caricare tutti i canali.',
        },
        {
          stepNumber: 7,
          title: 'Godersi lo streaming in 4K UHD',
          description: 'Avvia Live TV per accedere ai canali sportivi in diretta e al catalogo cinema completo.',
        },
      ],
      troubleshooting: [
        {
          issue: 'Lista canali non caricata',
          solution: 'Assicurati che non ci siano spazi vuoti prima o dopo il link M3U e controlla la connessione internet.',
        },
      ],
      faqs: [
        {
          question: 'IBO Player è gratuito?',
          answer:
            'Offre 7 giorni di prova gratis, dopodiché si attiva con un contributo una tantum sul sito ufficiale dello sviluppatore.',
        },
      ],
    },
  },
  en: {},
};

export function getTranslatedGuide(slug: string, lang: SupportedLanguage): GuideItem {
  const baseGuide = INSTALLATION_GUIDES.find((g) => g.slug === slug);
  if (!baseGuide) return INSTALLATION_GUIDES[0];

  const localizedOverwrites = GUIDES_CONTENT_I18N[lang]?.[slug];
  if (!localizedOverwrites) return baseGuide;

  return {
    ...baseGuide,
    ...localizedOverwrites,
    requirements: localizedOverwrites.requirements || baseGuide.requirements,
    steps: localizedOverwrites.steps || baseGuide.steps,
    troubleshooting: localizedOverwrites.troubleshooting || baseGuide.troubleshooting,
    faqs: localizedOverwrites.faqs || baseGuide.faqs,
  };
}

export function getTranslatedGuides(lang: SupportedLanguage): GuideItem[] {
  return INSTALLATION_GUIDES.map((g) => getTranslatedGuide(g.slug, lang));
}
