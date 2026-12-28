import { SupportedLanguage } from './types';

// ============================================================================
// 1. RESELLERS PAGE TRANSLATIONS (الموزعين)
// ============================================================================
export interface ResellerPackageI18n {
  id: string;
  name: string;
  credits: string;
  priceUSD: string;
  priceMAD: string;
  popular?: boolean;
  badge?: string;
  features: string[];
}

export const RESELLERS_I18N: Record<SupportedLanguage, {
  badge: string;
  title: string;
  subtitle: string;
  viewPackages: string;
  chatWhatsApp: string;
  featuresTitle: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  packagesBadge: string;
  packagesTitle: string;
  packagesSubtitle: string;
  perPack: string;
  chooseBtn: string;
  whatsappBtn: string;
  customInquiry: string;
  vipDeskLink: string;
  applyBadge: string;
  applyTitle: string;
  applySubtitle: string;
  formName: string;
  formPhone: string;
  formEmail: string;
  formCountry: string;
  formPackage: string;
  formBusiness: string;
  formBusinessPlaceholder: string;
  formCustomers: string;
  formMessage: string;
  formMessagePlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  dispatchNote: string;
  successTitle: string;
  successDesc: (name: string, pkg: string) => string;
  reopenWhatsApp: string;
  packages: ResellerPackageI18n[];
}> = {
  ar: {
    badge: 'بنية تحتية لتوزيع القنوات والبث بالجملة',
    title: 'كن موزعاً معتمداً لـ iptvltd (لوحة تحكم ريسيلر)',
    subtitle: 'أطلق مشروعك الخاص في توزيع اشتراكات IPTV مع لوحة تحكم Xtream متكاملة، أسعار رصيد تفضيلية بالجملة، إمكانية إنشاء موزعين فرعيين، ودعم فني مغربي ودولي 24/7.',
    viewPackages: 'عرض باقات الرصيد',
    chatWhatsApp: 'تواصل مباشرة عبر واتساب',
    featuresTitle: 'مميزات لوحة الموزعين',
    feature1Title: 'لوحة تحكم Xtream شاملة',
    feature1Desc: 'إنشاء وتمديد وتوقيف ومراقبة اشتراكات الزبائن بضغطة زر واحدة عبر لوحة تحكم سريعة وسهلة الاستخدام تدعم M3U و Xtream Codes.',
    feature2Title: 'أسعار رصيد تفضيلية بالجملة',
    feature2Desc: 'اشترِ الرصيد بأسعار مخفضة بالجملة مع هامش ربح مرتفع جداً. الرصيد لا تنتهي صلاحيته إطلاقاً ويبقى في حسابك حتى تفعيله للعملاء.',
    feature3Title: 'دعم فني هندسي مخصص 24/7',
    feature3Desc: 'قناة تواصل مباشرة وخاصة مع كبار مهندسي السيرفرات لدينا لحل أي مشكلة تقنية فوراً وتلبية طلبات القنوات الحصرية لزبنائك.',
    packagesBadge: 'أسعار الجملة الرسمية',
    packagesTitle: 'باقات رصيد الموزعين (Credits Packages)',
    packagesSubtitle: 'باقات مرنة تناسب المبتدئين والمحترفين. 1 نقطة (Credit) = شهر واحد كامل من الخدمة.',
    perPack: '/ للباقة',
    chooseBtn: 'اختيار الباقة',
    whatsappBtn: 'طلب فوري عبر واتساب',
    customInquiry: 'هل تحتاج إلى باقة مخصصة تتجاوز 2,000 كريديت؟',
    vipDeskLink: 'تواصل مع مكتب مبيعات كبار الموزعين (VIP) عبر واتساب',
    applyBadge: 'تفعيل فوري وسريع عبر واتساب',
    applyTitle: 'طلب تفعيل لوحة تحكم موزع',
    applySubtitle: 'أدخل معلوماتك أدناه وسنقوم بتوجيه طلبك مباشرة إلى فريق الدعم عبر واتساب لإنشاء لوحة التحكم الخاصة بك في دقائق.',
    formName: 'الاسم الكامل',
    formPhone: 'رقم الهاتف / الواتساب',
    formEmail: 'البريد الإلكتروني',
    formCountry: 'البلد / المدينة',
    formPackage: 'الباقة المطلوبة',
    formBusiness: 'اسم الشركة أو علامتك التجارية (اختياري)',
    formBusinessPlaceholder: 'مثال: سعيد ميديا ستريم',
    formCustomers: 'عدد الزبناء المتوقع شهرياً',
    formMessage: 'رسالة أو خبرتك السابقة في المجال (اختياري)',
    formMessagePlaceholder: 'أخبرنا عن أجهزتك المستهدفة أو استفساراتك...',
    submitBtn: 'إرسال الطلب والتواصل عبر واتساب',
    submittingBtn: 'جاري التحويل إلى واتساب...',
    dispatchNote: 'سيتم تحويلك فوراً للتحدث مع مسؤول الموزعين على الرقم المباشر',
    successTitle: 'تم إرسال طلب الموزع بنجاح!',
    successDesc: (name, pkg) => `شكراً لك ${name}، تم تنسيق طلبك للباقة ${pkg} وإرساله مباشرة إلى فريق التفعيل على واتساب.`,
    reopenWhatsApp: 'فتح محادثة واتساب مجدداً',
    packages: [
      {
        id: 'basic-120',
        name: 'باقة المبتدئين (Basic)',
        credits: '120 كريديت',
        priceUSD: '$330',
        priceMAD: '3,300 د.م',
        badge: 'للبداية السريعة',
        features: [
          '✅ جودة 4K | FULL HD | HD | SD',
          '✅ دعم M3U, MAG, Enigma2, IBO Player',
          'لوحة تحكم Xtream سريعة وشاملة',
          'إمكانية إنشاء موزعين فرعيين (Sub-Resellers)',
          'توليد تجارب مجانية 24 ساعة غير محدودة',
          'الرصيد لا ينتهي أبداً (Never Expire)',
          'تفعيل فوري ودعم فني مغربي',
        ],
      },
      {
        id: 'advanced-240',
        name: 'باقة النمو (Advanced)',
        credits: '240 كريديت',
        priceUSD: '$599',
        priceMAD: '5,990 د.م',
        badge: 'الأكثر توفيراً',
        features: [
          '✅ جودة 4K | FULL HD | HD | SD',
          '✅ دعم كامل لجميع المشغلات والشاشات',
          'لوحة تحكم Xtream Codes كاملة الصلاحيات',
          'إنشاء موزعين فرعيين مع التحكم برصيدهم',
          'هامش ربح مضاعف عند البيع بالتجزئة',
          'إمكانية استخدام DNS وبوابة مخصصة',
          'أولوية الدعم الفني عبر البريد وواتساب',
        ],
      },
      {
        id: 'premium-600',
        name: 'باقة المحترفين (Premium)',
        credits: '600 كريديت',
        priceUSD: '$1350',
        priceMAD: '13,500 د.م',
        popular: true,
        badge: 'الأكثر طلباً',
        features: [
          '✅ جودة 4K | FULL HD | HD | SD',
          '✅ جميع باقات الرياضة والأفلام والمسلسلات',
          'لوحة تحكم إكستريم متقدمة وغير محدودة',
          'إنشاء شبكة موزعين فرعيين بدون قيود',
          'مدير حساب شخصي مخصص لمتابعتك',
          'سيرفرات Edge فائقة السرعة مع حماية Anti-Freeze',
          'أعلى هامش ربحي في السوق',
          'دعم فني VIP مباشر مع كبار المهندسين',
        ],
      },
      {
        id: 'super-2000',
        name: 'باقة الشركات (Super Enterprise)',
        credits: '2000 كريديت',
        priceUSD: '$3999',
        priceMAD: '39,990 د.م',
        badge: 'للموزعين الكبار',
        features: [
          '✅ جميع القنوات العالمية والعربية بدقة 4K',
          '✅ سيرفرات مخصصة بدون أدنى تقطيع',
          'لوحة تحكم White Label كاملة',
          'أقل تكلفة للكريديت بالجملة',
          'إنشاء موزعين فرعيين غير محدود',
          'توزيع حمل سحابي مباشر على شبكات المغرب وأوروبا',
          'خط دعم فني هندسي على مدار الساعة 24/7',
        ],
      },
    ],
  },
  fr: {
    badge: 'Infrastructure Média Grossiste & Diffusion',
    title: 'Devenez Revendeur Agréé iptvltd (Panel Revendeur)',
    subtitle: 'Lancez votre propre entreprise IPTV avec notre panneau de gestion Xtream complet, des tarifs de crédits grossistes, la création de sous-revendeurs et un support technique 24/7.',
    viewPackages: 'Voir les packs de crédits',
    chatWhatsApp: 'Discuter sur WhatsApp',
    featuresTitle: 'Avantages de notre Panel Revendeur',
    feature1Title: 'Panneau de Gestion Xtream Complet',
    feature1Desc: 'Créez, prolongez, suspendez et surveillez les abonnements de vos clients en un clic via un tableau de bord rapide et intuitif compatible M3U et Xtream Codes.',
    feature2Title: 'Économie Grossiste Avantageuse',
    feature2Desc: 'Achetez des crédits en gros avec d’importantes marges bénéficiaires. Vos crédits n’expirent jamais et restent actifs jusqu’à leur attribution.',
    feature3Title: 'Support Technique Prioritaire 24/7',
    feature3Desc: 'Canal direct avec nos ingénieurs réseau seniors pour un diagnostic rapide, une assistance immédiate et l’ajout de chaînes sur demande.',
    packagesBadge: 'Tarifs Grossistes Officiels',
    packagesTitle: 'Packs de Crédits Revendeur',
    packagesSubtitle: 'Des formules flexibles pour débutants et professionnels. 1 Crédit = 1 mois complet d’abonnement.',
    perPack: '/ pack',
    chooseBtn: 'Choisir ce pack',
    whatsappBtn: 'Commander via WhatsApp',
    customInquiry: 'Besoin d’un volume personnalisé supérieur à 2 000 crédits ?',
    vipDeskLink: 'Contactez directement notre bureau VIP Wholesale sur WhatsApp',
    applyBadge: 'Activation Immédiate sur WhatsApp',
    applyTitle: 'Demande d’ouverture de compte revendeur',
    applySubtitle: 'Remplissez le formulaire ci-dessous. Votre demande sera transmise instantanément à notre équipe WhatsApp pour validation.',
    formName: 'Nom complet',
    formPhone: 'Numéro de téléphone / WhatsApp',
    formEmail: 'Adresse e-mail',
    formCountry: 'Pays / Ville',
    formPackage: 'Pack souhaité',
    formBusiness: 'Nom de votre entreprise (optionnel)',
    formBusinessPlaceholder: 'Ex: Media Stream Pro',
    formCustomers: 'Volume de clients prévu par mois',
    formMessage: 'Message ou expérience existante (optionnel)',
    formMessagePlaceholder: 'Parlez-nous de vos appareils cibles ou posez vos questions...',
    submitBtn: 'Envoyer et ouvrir WhatsApp',
    submittingBtn: 'Redirection vers WhatsApp...',
    dispatchNote: 'Envoi direct vers notre hotline revendeurs WhatsApp',
    successTitle: 'Demande transmise avec succès !',
    successDesc: (name, pkg) => `Merci ${name}, votre demande pour ${pkg} a été formatée et transmise à notre équipe WhatsApp.`,
    reopenWhatsApp: 'Rouvrir la conversation WhatsApp',
    packages: [
      {
        id: 'basic-120',
        name: 'Pack Débutant (Basic)',
        credits: '120 Crédits',
        priceUSD: '$330',
        priceMAD: '3 300 DH',
        badge: 'Starter',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Compatible M3U, MAG, Enigma2, IBO Player',
          'Panneau de contrôle Xtream rapide',
          'Création de sous-revendeurs',
          'Tests 24h gratuits illimités',
          'Les crédits n’expirent jamais',
          'Configuration et assistance immédiate',
        ],
      },
      {
        id: 'advanced-240',
        name: 'Pack Évolution (Advanced)',
        credits: '240 Crédits',
        priceUSD: '$599',
        priceMAD: '5 990 DH',
        badge: 'Croissance',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Compatible tous appareils & Smart TV',
          'Panneau Xtream Codes complet',
          'Création et gestion de sous-revendeurs',
          'Marge bénéficiaire grossiste accrue',
          'Support DNS et portail personnalisé',
          'Support prioritaire e-mail et WhatsApp',
        ],
      },
      {
        id: 'premium-600',
        name: 'Pack Premium (600 Crédits)',
        credits: '600 Crédits',
        priceUSD: '$1350',
        priceMAD: '13 500 DH',
        popular: true,
        badge: 'Le plus populaire',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Toutes les chaînes sportives, films et séries VOD',
          'Panneau Xtream Codes complet sans restrictions',
          'Gestion illimitée de sous-revendeurs',
          'Gestionnaire de compte dédié',
          'Serveurs Edge Anti-Freeze haute priorité',
          'Marge commerciale maximale',
          'Support VIP direct avec nos ingénieurs',
        ],
      },
      {
        id: 'super-2000',
        name: 'Pack Entreprise (Super)',
        credits: '2000 Crédits',
        priceUSD: '$3999',
        priceMAD: '39 990 DH',
        badge: 'Grands Revendeurs',
        features: [
          '✅ Toutes les chaînes mondiales en 4K',
          '✅ Infrastructure dédiée ultra-stable',
          'Panneau White Label complet',
          'Tarif au crédit le plus bas du marché',
          'Sous-revendeurs illimités',
          'Équilibrage de charge CDN prioritaire',
          'Support technique direct 24/7',
        ],
      },
    ],
  },
  en: {
    badge: 'Wholesale Media Infrastructure',
    title: 'Become an Authorized iptvltd Reseller',
    subtitle: 'Manage your own customer base with our turnkey Xtream reseller management panel, wholesale credit rates, sub-reseller creation, and 24/7 technical infrastructure.',
    viewPackages: 'View Credit Packages',
    chatWhatsApp: 'Chat on WhatsApp',
    featuresTitle: 'Reseller Control Panel Highlights',
    feature1Title: 'Full Xtream Management Panel',
    feature1Desc: 'Create, extend, disable, and monitor customer lines in real time through an intuitive web-based control dashboard with instant provisioning.',
    feature2Title: 'Wholesale Credit Economics',
    feature2Desc: 'Purchase credits in bulk at volume discounted tiers. Credits never expire and are only deducted when you actively generate customer lines.',
    feature3Title: 'Priority Technical Support',
    feature3Desc: 'Direct escalation channel with our senior network engineers for rapid troubleshooting, stream diagnosis, and bespoke channel requests.',
    packagesBadge: 'Official Wholesale Rates',
    packagesTitle: 'Reseller Credit Packages',
    packagesSubtitle: 'Flexible wholesale packages with instant panel creation upon approval. 1 credit = 1 month of full service.',
    perPack: '/ pack',
    chooseBtn: 'Choose Package',
    whatsappBtn: 'WhatsApp Order',
    customInquiry: 'Need a customized enterprise package exceeding 2,000 credits?',
    vipDeskLink: 'Contact our VIP Wholesale Desk directly on WhatsApp',
    applyBadge: 'Instant WhatsApp Provisioning',
    applyTitle: 'Apply to Become a Reseller',
    applySubtitle: 'Submit your details below. Your request will be redirected directly to our WhatsApp support team with complete application specs for instant verification.',
    formName: 'Your Name',
    formPhone: 'Phone / WhatsApp Number',
    formEmail: 'Email Address',
    formCountry: 'Country / City',
    formPackage: 'Desired Package',
    formBusiness: 'Business / Brand Name (Optional)',
    formBusinessPlaceholder: 'e.g. Apex Media Ltd',
    formCustomers: 'Expected Customers / Month',
    formMessage: 'Message / Existing Experience (Optional)',
    formMessagePlaceholder: 'Tell us about your target market, primary devices you support, or any questions...',
    submitBtn: 'Apply to Become a Reseller (Submit & Open WhatsApp)',
    submittingBtn: 'Redirecting to WhatsApp...',
    dispatchNote: 'Instant dispatch to our dedicated WhatsApp wholesale desk',
    successTitle: 'Application Sent to WhatsApp!',
    successDesc: (name, pkg) => `Thank you, ${name}. Your reseller application for ${pkg} was formatted and sent to our WhatsApp desk.`,
    reopenWhatsApp: 'Open WhatsApp Chat Again',
    packages: [
      {
        id: 'basic-120',
        name: 'Basic Package',
        credits: '120 Credits',
        priceUSD: '$330',
        priceMAD: '3,300 DH',
        badge: 'Starter Pack',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ M3U, MAG, Enigma2, IBO Player',
          'Full Xtream Management Panel',
          'Sub-Reseller Creation',
          'Unlimited 24h Free Trial Generation',
          'Credits Never Expire',
          'Instant Setup & Activation',
        ],
      },
      {
        id: 'advanced-240',
        name: 'Advanced Package',
        credits: '240 Credits',
        priceUSD: '$599',
        priceMAD: '5,990 DH',
        badge: 'Growth Tier',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ M3U, MAG, Enigma2 Support',
          'Full Xtream Management Panel',
          'Sub-Reseller Creation',
          'Wholesale Profit Margin Multiplier',
          'Custom DNS & Portal Support',
          'Priority Email & Live Desk Support',
        ],
      },
      {
        id: 'premium-600',
        name: 'Premium Package',
        credits: '600 Credits',
        priceUSD: '$1350',
        priceMAD: '13,500 DH',
        popular: true,
        badge: 'Most Popular',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Full Sports, Movies & VOD Library',
          'Full Xtream Management Panel',
          'Sub-Reseller Creation',
          'Dedicated Account Manager',
          'Priority Edge Node & Anti-Freeze CDN',
          'Maximum Retail Markup Potential',
          'VIP Direct Technical Escalation',
        ],
      },
      {
        id: 'super-2000',
        name: 'Super Package',
        credits: '2000 Credits',
        priceUSD: '$3999',
        priceMAD: '39,990 DH',
        badge: 'Enterprise Tier',
        features: [
          '✅ 4K Global Streams with Zero Buffering',
          '✅ Dedicated High-Bandwidth Infrastructure',
          'Full White-Label Dashboard',
          'Lowest Per-Credit Wholesale Cost',
          'Unlimited Sub-Resellers Creation',
          'High-Priority Global Edge Balancing',
          '24/7 Dedicated Senior Engineering Desk',
        ],
      },
    ],
  },
  es: {
    badge: 'Infraestructura Mayorista de Medios',
    title: 'Conviértase en Distribuidor Autorizado de iptvltd',
    subtitle: 'Administre su propia cartera de clientes con nuestro panel de control Xtream para revendedores, tarifas mayoristas ventajosas, creación de subdistribuidores y soporte técnico 24/7.',
    viewPackages: 'Ver Paquetes de Créditos',
    chatWhatsApp: 'Contactar por WhatsApp',
    featuresTitle: 'Ventajas del Panel de Revendedores',
    feature1Title: 'Panel de Control Xtream Completo',
    feature1Desc: 'Cree, renueve, pause y supervise las suscripciones de sus clientes en tiempo real con un panel web intuitivo compatible con M3U y Xtream Codes.',
    feature2Title: 'Precios Mayoristas con Alta Rentabilidad',
    feature2Desc: 'Compre créditos al por mayor con grandes descuentos. Los créditos nunca caducan y permanecen en su cuenta hasta su activación.',
    feature3Title: 'Soporte Técnico Prioritario 24/7',
    feature3Desc: 'Canal de comunicación directo con nuestros ingenieros de red para diagnósticos rápidos, solución de incidencias y solicitudes de canales.',
    packagesBadge: 'Tarifas Mayoristas Oficiales',
    packagesTitle: 'Paquetes de Créditos para Distribuidores',
    packagesSubtitle: 'Paquetes flexibles para principiantes y grandes empresas. 1 crédito = 1 mes completo de servicio.',
    perPack: '/ paquete',
    chooseBtn: 'Elegir Paquete',
    whatsappBtn: 'Pedir por WhatsApp',
    customInquiry: '¿Necesita un volumen superior a 2.000 créditos?',
    vipDeskLink: 'Contacte con nuestra mesa mayorista VIP directamente en WhatsApp',
    applyBadge: 'Activación Inmediata por WhatsApp',
    applyTitle: 'Solicitar Cuenta de Distribuidor',
    applySubtitle: 'Complete el formulario a continuación. Su solicitud se enviará de inmediato a nuestro equipo de WhatsApp para su verificación.',
    formName: 'Nombre completo',
    formPhone: 'Número de Teléfono / WhatsApp',
    formEmail: 'Correo electrónico',
    formCountry: 'País / Ciudad',
    formPackage: 'Paquete deseado',
    formBusiness: 'Nombre de la empresa o marca (opcional)',
    formBusinessPlaceholder: 'Ej: MediaStream Pro',
    formCustomers: 'Clientes esperados por mes',
    formMessage: 'Mensaje o experiencia previa (opcional)',
    formMessagePlaceholder: 'Cuéntenos sobre sus clientes o consulte cualquier duda...',
    submitBtn: 'Enviar solicitud y abrir WhatsApp',
    submittingBtn: 'Redirigiendo a WhatsApp...',
    dispatchNote: 'Conexión directa con la línea de atención a distribuidores',
    successTitle: '¡Solicitud enviada a WhatsApp con éxito!',
    successDesc: (name, pkg) => `Gracias, ${name}. Su solicitud para ${pkg} se ha enviado directamente a nuestro equipo de WhatsApp.`,
    reopenWhatsApp: 'Volver a abrir el chat de WhatsApp',
    packages: [
      {
        id: 'basic-120',
        name: 'Paquete Básico (120 Créditos)',
        credits: '120 Créditos',
        priceUSD: '$330',
        priceMAD: '3.300 DH',
        badge: 'Inicio',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Compatible con M3U, MAG, Enigma2, IBO Player',
          'Panel de gestión Xtream completo',
          'Creación de subdistribuidores',
          'Pruebas gratuitas de 24h ilimitadas',
          'Los créditos nunca caducan',
          'Configuración y activación instantánea',
        ],
      },
      {
        id: 'advanced-240',
        name: 'Paquete Avanzado (240 Créditos)',
        credits: '240 Créditos',
        priceUSD: '$599',
        priceMAD: '5.990 DH',
        badge: 'Crecimiento',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Soporte para todos los dispositivos',
          'Panel Xtream Codes completo',
          'Creación y gestión de subdistribuidores',
          'Mayor margen de beneficio minorista',
          'Soporte de DNS y portal personalizado',
          'Soporte prioritario por correo y WhatsApp',
        ],
      },
      {
        id: 'premium-600',
        name: 'Paquete Premium (600 Créditos)',
        credits: '600 Créditos',
        priceUSD: '$1350',
        priceMAD: '13.500 DH',
        popular: true,
        badge: 'Más Popular',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Todos los deportes, películas y series VOD',
          'Panel Xtream ilimitado',
          'Subdistribuidores sin restricciones',
          'Administrador de cuenta dedicado',
          'Servidores Edge prioritarios Anti-Freeze',
          'Margen de beneficio comercial máximo',
          'Soporte técnico VIP con ingenieros senior',
        ],
      },
      {
        id: 'super-2000',
        name: 'Paquete Empresa (2000 Créditos)',
        credits: '2000 Créditos',
        priceUSD: '$3999',
        priceMAD: '39.990 DH',
        badge: 'Empresarial',
        features: [
          '✅ Canales globales 4K sin congelaciones',
          '✅ Servidores dedicados de alta capacidad',
          'Panel White-Label personalizable',
          'El costo por crédito más bajo del mercado',
          'Subdistribuidores ilimitados',
          'Balanceo de carga CDN prioritario',
          'Mesa de soporte técnico directo 24/7',
        ],
      },
    ],
  },
  it: {
    badge: 'Infrastruttura Multimediale all\'Ingrosso',
    title: 'Diventa un Rivenditore Autorizzato iptvltd',
    subtitle: 'Gestisci la tua base clienti con il nostro pannello Xtream chiavi in mano, tariffe all\'ingrosso vantaggiose, creazione di sub-rivenditori e assistenza tecnica 24/7.',
    viewPackages: 'Visualizza Pacchetti Crediti',
    chatWhatsApp: 'Chatta su WhatsApp',
    featuresTitle: 'Punti di Forza del Pannello Rivenditori',
    feature1Title: 'Pannello di Controllo Xtream Completo',
    feature1Desc: 'Crea, rinnova, sospendi e monitora le linee dei tuoi clienti in tempo reale attraverso una dashboard web intuitiva compatibile con M3U e Xtream Codes.',
    feature2Title: 'Tariffe all\'Ingrosso ad Alto Margine',
    feature2Desc: 'Acquista crediti in blocco con forti sconti. I crediti non scadono mai e restano nel tuo conto fino all\'attivazione.',
    feature3Title: 'Supporto Tecnico Prioritario 24/7',
    feature3Desc: 'Canale di escalation diretto con i nostri ingegneri di rete per diagnosi rapide, risoluzione problemi e richieste di canali.',
    packagesBadge: 'Tariffe Ufficiali all\'Ingrosso',
    packagesTitle: 'Pacchetti Crediti Rivenditore',
    packagesSubtitle: 'Pacchetti flessibili per principianti e professionisti. 1 credito = 1 mese intero di servizio.',
    perPack: '/ pacchetto',
    chooseBtn: 'Scegli Pacchetto',
    whatsappBtn: 'Ordina via WhatsApp',
    customInquiry: 'Hai bisogno di un pacchetto personalizzato oltre i 2.000 crediti?',
    vipDeskLink: 'Contatta il nostro desk VIP Wholesale direttamente su WhatsApp',
    applyBadge: 'Attivazione Immediata su WhatsApp',
    applyTitle: 'Richiedi un Pannello Rivenditore',
    applySubtitle: 'Compila i dettagli di seguito. La tua richiesta sarà inviata direttamente al nostro team WhatsApp per la verifica immediata.',
    formName: 'Nome e Cognome',
    formPhone: 'Numero di Telefono / WhatsApp',
    formEmail: 'Indirizzo E-mail',
    formCountry: 'Paese / Città',
    formPackage: 'Pacchetto desiderato',
    formBusiness: 'Nome Azienda o Marchio (Opzionale)',
    formBusinessPlaceholder: 'Es: MediaStream Pro',
    formCustomers: 'Clienti previsti al mese',
    formMessage: 'Messaggio o esperienza precedente (Opzionale)',
    formMessagePlaceholder: 'Raccontaci del tuo target di mercato o fai le tue domande...',
    submitBtn: 'Invia candidatura e apri WhatsApp',
    submittingBtn: 'Reindirizzamento a WhatsApp...',
    dispatchNote: 'Inoltro diretto alla nostra linea di assistenza rivenditori',
    successTitle: 'Candidatura inviata su WhatsApp!',
    successDesc: (name, pkg) => `Grazie, ${name}. La tua candidatura per ${pkg} è stata formattata e inviata al nostro team WhatsApp.`,
    reopenWhatsApp: 'Riapri la chat di WhatsApp',
    packages: [
      {
        id: 'basic-120',
        name: 'Pacchetto Base (120 Crediti)',
        credits: '120 Crediti',
        priceUSD: '$330',
        priceMAD: '3.300 DH',
        badge: 'Base',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Supporto M3U, MAG, Enigma2, IBO Player',
          'Pannello di controllo Xtream rapido',
          'Creazione sub-rivenditori',
          'Test gratuiti da 24 ore illimitati',
          'I crediti non scadono mai',
          'Attivazione immediata e assistenza',
        ],
      },
      {
        id: 'advanced-240',
        name: 'Pacchetto Avanzato (240 Crediti)',
        credits: '240 Crediti',
        priceUSD: '$599',
        priceMAD: '5.990 DH',
        badge: 'Crescita',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Supporto completo per tutti i dispositivi',
          'Pannello Xtream Codes completo',
          'Creazione e gestione sub-rivenditori',
          'Margine di guadagno all\'ingrosso moltiplicato',
          'Supporto DNS e portale personalizzato',
          'Supporto prioritario via email e WhatsApp',
        ],
      },
      {
        id: 'premium-600',
        name: 'Pacchetto Premium (600 Crediti)',
        credits: '600 Crediti',
        priceUSD: '$1350',
        priceMAD: '13.500 DH',
        popular: true,
        badge: 'Più Popolare',
        features: [
          '✅ 4K | FULL HD | HD | SD',
          '✅ Tutti i canali sportivi, film e serie VOD',
          'Pannello Xtream senza restrizioni',
          'Gestione illimitata di sub-rivenditori',
          'Account Manager dedicato',
          'Server Edge prioritari con CDN Anti-Freeze',
          'Massimo margine di guadagno al dettaglio',
          'Supporto VIP diretto con ingegneri senior',
        ],
      },
      {
        id: 'super-2000',
        name: 'Pacchetto Enterprise (2000 Crediti)',
        credits: '2000 Crediti',
        priceUSD: '$3999',
        priceMAD: '39.990 DH',
        badge: 'Grandi Volumi',
        features: [
          '✅ Canali globali 4K senza interruzioni',
          '✅ Infrastruttura dedicata ad alta larghezza di banda',
          'Pannello White-Label personalizzabile',
          'Costo per credito più basso sul mercato',
          'Creazione illimitata di sub-rivenditori',
          'Bilanciamento del carico CDN ad alta priorità',
          'Desk tecnico dedicato 24/7',
        ],
      },
    ],
  },
};

// ============================================================================
// 2. ABOUT US PAGE TRANSLATIONS (من نحن)
// ============================================================================
export const ABOUT_I18N: Record<SupportedLanguage, {
  breadcrumbs: string;
  badge: string;
  title: string;
  subtitle: string;
  whoWeAreTitle: string;
  whoWeAreP1: string;
  whoWeAreP2: string;
  infraTitle: string;
  infra1Title: string;
  infra1Desc: string;
  infra2Title: string;
  infra2Desc: string;
  licensingTitle: string;
  licensingP1: string;
  licensingP2: string;
  tmdbTitle: string;
  tmdbDesc: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaButton: string;
  ctaWhatsApp: string;
}> = {
  ar: {
    breadcrumbs: 'من نحن',
    badge: 'خدمات البث الفضائي والرقمي الرائدة منذ 2021',
    title: 'من نحن — iptvltd',
    subtitle: 'نقدم خدمة البث التلفزيوني الحي والترفيه المنزلي فائق الجودة لمئات الآلاف من العائلات في المغرب وشمال إفريقيا وحول العالم. تركيزنا واضح وبسيط: جودة صورة 4K حقيقية، خوادم فائقة الثبات بدون تقطيع، واشتراكات شفافة تناسب الجميع.',
    whoWeAreTitle: 'من نحن وما هي رسالتنا',
    whoWeAreP1: 'تأسست iptvltd كمنظومة بث مستقلة لتقديم حلول بديلة للاشتراكات الفضائية والكابل التقليدية باهظة الثمن والمقيدة بأجهزة استقبال معقدة ورسوم شهرية غير مبررة.',
    whoWeAreP2: 'بدلاً من إلزام المشتركين بعقود طويلة الأمد، نوفر اشتراكات مرنة تدعم بروتوكولات M3U و Xtream Codes المتوافقة مع أحدث تطبيقات البث مثل IBO Player Pro، وTiviMate على جميع الشاشات الذكية (سامسونج، إل جي)، أجهزة Firestick، الهواتف، وأجهزة الكمبيوتر.',
    infraTitle: 'البنية التحتية وتكنولوجيا البث المباشر',
    infra1Title: 'خوادم سحابية فائقة السرعة 10Gbps مخصصة للمغرب وأوروبا',
    infra1Desc: 'نقوم بتوزيع حركة البث عبر خوادم Edge جغرافية متصلة مباشرة بشبكات اتصالات المغرب (Maroc Telecom)، إنوي (Inwi)، وأورنج (Orange)، بالإضافة إلى مراكز بيانات بأوروبا لضمان سرعة نقل فائقة وتنقل فوري بين القنوات (Zap) بدون أي تأخير.',
    infra2Title: 'دعم المعالجة وتسريع العتاد (Hardware Acceleration)',
    infra2Desc: 'يتم ترميز القنوات باستخدام تقنيات H.264 و HEVC الحديثة بدقة 60 إطاراً في الثانية، مما يتيح لتطبيقات مثل IBO Player استغلال المعالج الرسومي للشاشة لتشغيل سلس وبدون أي تقطيع أثناء المباريات الكبرى.',
    licensingTitle: 'المسؤولية وحقوق البث والتوزيع',
    licensingP1: 'تلتزم iptvltd بالعمل بشفافية ومسؤولية كاملة. نقوم فقط ببث وتوزيع الخلاصات الرقمية والقنوات التلفزيونية المصرح بها ضمن النطاقات التشغيلية المعتمدة.',
    licensingP2: 'نتعاون باستمرار مع أصحاب الحقوق والجهات المعنية بحقوق البث والنشر. يمكن إرسال أي استفسار أو إشعار قانوني مباشرة إلى مكتب الامتثال لدينا عبر البريد الإلكتروني.',
    tmdbTitle: 'حقوق قاعدة بيانات الأفلام العالمية (TMDB)',
    tmdbDesc: 'جميع ملصقات الأفلام والمسلسلات وأسماء الممثلين والصور والتقييمات مأخوذة عبر واجهة برمجة تطبيقات The Movie Database (TMDB) وتخضع لشروط الاستخدام المعتمدة لديهم. موقعنا غير معتمد رسمياً أو برعاية TMDB.',
    ctaTitle: 'جاهز للاستمتاع بأقوى اشتراك IPTV؟',
    ctaDesc: 'اختر باقتك المفضلة واستلم كود التفعيل الفوري عبر واتساب في أقل من 5 دقائق.',
    ctaButton: 'عرض الأسعار والباقات',
    ctaWhatsApp: 'تحدث مع الدعم الفني',
  },
  fr: {
    breadcrumbs: 'À propos de nous',
    badge: 'Services de streaming numérique de référence depuis 2021',
    title: 'À propos de iptvltd',
    subtitle: 'Nous offrons des services fiables de télévision en direct et de divertissement en streaming dans le monde entier. Notre priorité : une qualité d’image 4K exceptionnelle, une stabilité sans coupure et des tarifs transparents.',
    whoWeAreTitle: 'Qui sommes-nous et notre mission',
    whoWeAreP1: 'iptvltd est un fournisseur indépendant de distribution multimédia créé pour résoudre la fragmentation et les coûts élevés des abonnements câble et satellite traditionnels.',
    whoWeAreP2: 'Au lieu de contraindre nos clients avec des contrats pluriannuels et des décodeurs coûteux, nous délivrons des flux M3U et Xtream Codes ouverts et compatibles avec les Smart TV, Firestick et smartphones des utilisateurs.',
    infraTitle: 'Notre infrastructure et technologie Anti-Coupure',
    infra1Title: 'Nœuds Edge dédiés 10Gbps',
    infra1Desc: 'Nous répartissons le trafic sur des serveurs géo-distribués directement interconnectés avec les réseaux marocains (Maroc Telecom, Inwi, Orange) et européens pour un zapping instantané et sans mise en mémoire tampon.',
    infra2Title: 'Accélération matérielle optimisée',
    infra2Desc: 'Les flux sont encodés en formats H.264 et HEVC modernes à 60 fps, permettant aux lecteurs comme IBO Player d’exploiter le décodeur matériel des téléviseurs pour une fluidité absolue.',
    licensingTitle: 'Conformité et distribution responsable',
    licensingP1: 'iptvltd s’engage à opérer de manière transparente et responsable, en distribuant des flux numériques conformément aux cadres applicables.',
    licensingP2: 'Nous coordonnons activement avec les détenteurs de droits. Toute demande légale peut être adressée directement à notre bureau de conformité par e-mail.',
    tmdbTitle: 'Attribution The Movie Database (TMDB)',
    tmdbDesc: 'Les métadonnées de films et séries, affiches et informations sur les acteurs proviennent de l’API TMDB conformément à leurs directives d’utilisation.',
    ctaTitle: 'Prêt à vivre une expérience IPTV supérieure ?',
    ctaDesc: 'Choisissez votre forfait et recevez vos identifiants d’activation sur WhatsApp en moins de 5 minutes.',
    ctaButton: 'Voir nos forfaits',
    ctaWhatsApp: 'Assistance WhatsApp',
  },
  en: {
    breadcrumbs: 'About Us',
    badge: 'Digital Media Streaming Services Since 2021',
    title: 'About iptvltd',
    subtitle: 'We deliver reliable, high-performance live television and streaming entertainment to homes across Morocco and worldwide. Our focus is straightforward: true 4K quality, zero-buffering servers, and transparent subscriptions.',
    whoWeAreTitle: 'Who We Are & Our Mission',
    whoWeAreP1: 'iptvltd is an independent digital media provider founded to solve the fragmentation and inflated costs of traditional cable and satellite television packages.',
    whoWeAreP2: 'Instead of locking customers into multi-year contracts with proprietary equipment rental fees, we deliver open, standard-compliant M3U and Xtream Codes streaming streams directly to the Smart TVs, streaming sticks, and mobile platforms users already own.',
    infraTitle: 'Our Infrastructure & Anti-Freeze Technology',
    infra1Title: 'Dedicated 10Gbps Edge Nodes',
    infra1Desc: 'We distribute traffic across geo-distributed server locations directly peered with major telecom networks (Maroc Telecom, Inwi, Orange) and European data centers, guaranteeing low-latency zapping and redundant failover.',
    infra2Title: 'Hardware Acceleration Ready',
    infra2Desc: 'Streams are encoded using adaptive H.264 and modern HEVC formats at 60fps, allowing client players like IBO Player and TiviMate to leverage TV GPU decoders for stutter-free playback.',
    licensingTitle: 'Content Licensing & Responsible Distribution',
    licensingP1: 'iptvltd is committed to operating transparently and responsibly, delivering authorized digital media streams within respective operational zones.',
    licensingP2: 'We actively coordinate with copyright holders and content licensing administrators. Any rights inquiries can be submitted directly to our compliance desk.',
    tmdbTitle: 'The Movie Database (TMDB) Attribution',
    tmdbDesc: 'This product uses the TMDB API but is not endorsed or certified by TMDB. Film posters, backdrops, and actor information are retrieved under TMDB guidelines.',
    ctaTitle: 'Ready to Experience Premium IPTV?',
    ctaDesc: 'Choose your subscription plan and receive your instant activation on WhatsApp in under 5 minutes.',
    ctaButton: 'View Pricing & Plans',
    ctaWhatsApp: 'Chat on WhatsApp',
  },
  es: {
    breadcrumbs: 'Acerca de nosotros',
    badge: 'Servicios de streaming digital desde 2021',
    title: 'Acerca de iptvltd',
    subtitle: 'Ofrecemos televisión en vivo y entretenimiento en streaming de alto rendimiento para hogares en Marruecos y todo el mundo. Calidad 4K real, servidores ultraestables y precios transparentes.',
    whoWeAreTitle: 'Quiénes somos y nuestra misión',
    whoWeAreP1: 'iptvltd es un proveedor independiente de distribución de medios digitales fundado para ofrecer una alternativa a los altos costos de la televisión por cable y satélite tradicional.',
    whoWeAreP2: 'En lugar de atar a los clientes con contratos a largo plazo, proporcionamos listas M3U y credenciales Xtream Codes compatibles con Smart TV, Firestick y móviles que los usuarios ya poseen.',
    infraTitle: 'Infraestructura y tecnología Anti-Congelación',
    infra1Title: 'Nodos Edge dedicados de 10Gbps',
    infra1Desc: 'Distribuimos el tráfico a través de servidores ubicados estratégicamente para garantizar un cambio de canal instantáneo y sin cortes en eventos deportivos de alta audiencia.',
    infra2Title: 'Aceleración por hardware compatible',
    infra2Desc: 'Nuestras transmisiones están codificadas en formatos H.264 y HEVC a 60 fps, permitiendo una reproducción ultrafluida en aplicaciones como IBO Player.',
    licensingTitle: 'Distribución responsable y cumplimiento',
    licensingP1: 'iptvltd se compromete a operar con total transparencia y responsabilidad de acuerdo con los marcos regulatorios aplicables.',
    licensingP2: 'Atendemos con prontitud cualquier consulta de derechos de autor a través de nuestro canal de cumplimiento por correo electrónico.',
    tmdbTitle: 'Atribución de The Movie Database (TMDB)',
    tmdbDesc: 'Este producto utiliza la API de TMDB para metadatos e imágenes de películas, pero no está respaldado ni certificado oficialmente por TMDB.',
    ctaTitle: '¿Listo para disfrutar del mejor IPTV?',
    ctaDesc: 'Elija su plan y reciba su código de activación por WhatsApp en menos de 5 minutos.',
    ctaButton: 'Ver Planes y Precios',
    ctaWhatsApp: 'Contactar por WhatsApp',
  },
  it: {
    breadcrumbs: 'Chi Siamo',
    badge: 'Servizi di streaming multimediale dal 2021',
    title: 'Chi Siamo — iptvltd',
    subtitle: 'Offriamo televisione in diretta e intrattenimento in streaming di qualità superiore in Marocco e nel mondo. Qualità 4K reale, server ultra-stabili e prezzi trasparenti.',
    whoWeAreTitle: 'Chi siamo e la nostra missione',
    whoWeAreP1: 'iptvltd è un fornitore indipendente di distribuzione multimediale digitale nato per superare i costi elevati e la complessità dei tradizionali abbonamenti via cavo e satellite.',
    whoWeAreP2: 'Invece di vincolare i clienti a contratti a lungo termine, forniamo flussi M3U e codici Xtream direttamente utilizzabili sulle Smart TV, dispositivi Firestick e smartphone già in possesso degli utenti.',
    infraTitle: 'Infrastruttura e tecnologia Anti-Blocco',
    infra1Title: 'Nodi Edge dedicati da 10Gbps',
    infra1Desc: 'Distribuiamo il traffico su server geo-distribuiti con connessione diretta per garantire un cambio canale istantaneo senza buffering.',
    infra2Title: 'Supporto accelerazione hardware',
    infra2Desc: 'I flussi sono codificati nei moderni formati H.264 e HEVC a 60fps, consentendo a lettori come IBO Player di riprodurre immagini fluide e stabili.',
    licensingTitle: 'Conformità e distribuzione responsabile',
    licensingP1: 'iptvltd opera con la massima trasparenza e rispetto delle normative vigenti nel settore della distribuzione multimediale.',
    licensingP2: 'Collaboriamo attivamente per la tutela del copyright. Qualsiasi richiesta può essere inviata direttamente al nostro ufficio di conformità.',
    tmdbTitle: 'Attribuzione The Movie Database (TMDB)',
    tmdbDesc: 'Questo servizio utilizza l\'API di TMDB per locandine e informazioni su film e serie, ma non è ufficialmente approvato o certificato da TMDB.',
    ctaTitle: 'Pronto a passare a un IPTV superiore?',
    ctaDesc: 'Scegli il tuo piano e ricevi l\'attivazione immediata su WhatsApp in meno di 5 minuti.',
    ctaButton: 'Scopri i Piani',
    ctaWhatsApp: 'Chatta su WhatsApp',
  },
};

// ============================================================================
// 3. TERMS OF SERVICE PAGE TRANSLATIONS (شروط الخدمة)
// ============================================================================
export const TERMS_I18N: Record<SupportedLanguage, {
  breadcrumbs: string;
  title: string;
  lastUpdated: string;
  sections: { title: string; content: string }[];
}> = {
  ar: {
    breadcrumbs: 'شروط الخدمة',
    title: 'شروط وأحكام الخدمة — iptvltd',
    lastUpdated: 'آخر تحديث: سبتمبر 2026',
    sections: [
      {
        title: '1. قبول الشروط والأحكام',
        content: 'باستخدامك لموقع iptvltd أو شرائك لأي اشتراك من اشتراكاتنا، فإنك تقر وتوافق صراحة على الالتزام بجميع شروط الخدمة المذكورة هنا. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام خدماتنا أو شراء أي اشتراك.',
      },
      {
        title: '2. تفاصيل الاشتراك وعدد الأجهزة المتزامنة',
        content: 'تحدد كل باقة اشتراك عدداً مخصصاً من الاتصالات المتزامنة (جهاز واحد لباقات شهر واحد و3 أشهر؛ وجهازان متزامنان لباقات 6 أشهر و12 شهراً). قد يؤدي استخدام الباقة على عدد أجهزة أكثر من المسموح به في نفس اللحظة إلى إيقاف مؤقت تلقائي للبث لتجنب إساءة الاستخدام.',
      },
      {
        title: '3. التفعيل وبيانات الحساب الخاصة',
        content: 'يتم إصدار روابط قوائم M3U وبيانات API لـ Xtream Codes حصرياً للعميل بعد إتمام الدفع. العميل مسؤول مسؤولية كاملة عن الحفاظ على سرية بيانات حسابه وعدم مشاركتها أو إعادة توزيعها علناً.',
      },
      {
        title: '4. استمرارية الخدمة والصيانة الدورية',
        content: 'نعمل بأحدث معايير شبكات توزيع المحتوى (CDN) لضمان استقرار الخدمة على مدار الساعة بنسبة 99.9%. مع ذلك، قد تحدث أحياناً فترات صيانة تقنية وجيزة أو تحديثات طارئة على بعض المصادر الفضائية الخارجة عن إرادتنا، ولا نتحمل مسؤولية انقطاعات الإنترنت الناتجة عن مزود الخدمة المحلي للمستخدم.',
      },
      {
        title: '5. إخلاء مسؤولية العلامات التجارية والمحتوى',
        content: 'جميع أسماء القنوات التلفزيونية والشعارات والعلامات التجارية لشركات الأجهزة والتطبيقات المعروضة في الموقع ملك لأصحابها الشرعيين. وتستخدم أسماء الأجهزة والمشغلات (مثل Samsung وLG وFirestick وIBO Player) لأغراض توضيح التوافق التقني فقط.',
      },
    ],
  },
  fr: {
    breadcrumbs: 'Conditions Générales',
    title: 'Conditions Générales d’Utilisation — iptvltd',
    lastUpdated: 'Dernière mise à jour : Septembre 2026',
    sections: [
      {
        title: '1. Acceptation des Conditions',
        content: 'En accédant au site iptvltd ou en souscrivant à un abonnement, vous acceptez d’être lié par les présentes Conditions Générales d’Utilisation. Si vous n’acceptez pas ces termes, veuillez ne pas utiliser nos services.',
      },
      {
        title: '2. Abonnement et Utilisation Multi-Appareils',
        content: 'Chaque formule d’abonnement spécifie un nombre maximal de connexions simultanées (1 appareil pour les forfaits 1 et 3 mois ; 2 appareils simultanés pour les forfaits 6 et 12 mois). L’utilisation de flux simultanés excédant la limite autorisée peut entraîner une suspension temporaire automatique.',
      },
      {
        title: '3. Activation et Identifiants de Compte',
        content: 'Les identifiants d’accès (liens M3U et accès API Xtream Codes) sont générés exclusivement pour le client. Le client est strictement responsable de la confidentialité de ses identifiants et s’engage à ne pas les partager publiquement.',
      },
      {
        title: '4. Disponibilité du Service et Maintenance',
        content: 'Nous optimisons nos réseaux pour une disponibilité maximale de 99,9 %. Des interruptions techniques occasionnelles de maintenance ou des aléas de flux satellites indépendants de notre volonté peuvent toutefois survenir. Nous ne garantissons pas la qualité de service en cas de défaillance du fournisseur d’accès Internet local du client.',
      },
      {
        title: '5. Marques Déposées et Propriété Intellectuelle',
        content: 'Toutes les marques, logos et noms de chaînes de télévision mentionnés appartiennent à leurs propriétaires respectifs. Les noms d’appareils (Samsung, LG, Firestick, IBO Player) sont cités uniquement à titre indicatif pour la compatibilité technique.',
      },
    ],
  },
  en: {
    breadcrumbs: 'Terms of Service',
    title: 'Terms of Service — iptvltd',
    lastUpdated: 'Last Updated: September 2026',
    sections: [
      {
        title: '1. Acceptance of Terms',
        content: 'By accessing iptvltd or purchasing an IPTV subscription, you agree to be bound by these Terms of Service. If you do not accept these terms, please do not use our services.',
      },
      {
        title: '2. Subscription & Device Usage',
        content: 'Each subscription plan specifies an allowed number of 1 concurrent active connection (1 simultaneous device stream). You may configure your credentials on multiple devices, provided only one device streams at any given time. Utilizing simultaneous streams exceeding your 1-connection allowance may lead to automated temporary throttling.',
      },
      {
        title: '3. Activation & Account Credentials',
        content: 'Subscription credentials (M3U playlist URLs and Xtream Codes API keys) are generated exclusively for the customer email specified during checkout. Customers are strictly responsible for maintaining credential secrecy and preventing unauthorized redistribution.',
      },
      {
        title: '4. Service Availability & Maintenance',
        content: 'While we engineer our content delivery networks for high availability and failover stability (99.9% uptime target), occasional brief maintenance windows or satellite feed interruptions beyond our control may occur. We do not warrant continuous uninterrupted service during ISP-level packet drops.',
      },
      {
        title: '5. Content & Trademark Disclaimers',
        content: 'Third-party channel names, brand trademarks, and film metadata displayed belong to their respective owners. Mention of compatible devices and player software (e.g., IBO Player, Fire TV, Samsung) is for technical compatibility reference only.',
      },
    ],
  },
  es: {
    breadcrumbs: 'Términos del Servicio',
    title: 'Términos del Servicio — iptvltd',
    lastUpdated: 'Última actualización: Septiembre 2026',
    sections: [
      {
        title: '1. Aceptación de los Términos',
        content: 'Al acceder a iptvltd o contratar cualquiera de nuestros servicios, usted acepta cumplir con estos Términos del Servicio. Si no está de acuerdo con estos términos, le rogamos que no utilice nuestros servicios.',
      },
      {
        title: '2. Suscripción y Uso Multidispositivo',
        content: 'Cada plan de suscripción autoriza un número determinado de conexiones simultáneas (1 dispositivo para planes de 1 y 3 meses; 2 dispositivos para planes de 6 y 12 meses). Superar el límite contratado puede provocar la suspensión temporal del servicio.',
      },
      {
        title: '3. Activación y Credenciales de Cuenta',
        content: 'Las credenciales de acceso (listas M3U y claves API Xtream Codes) se generan exclusivamente para el titular de la suscripción. El cliente es el único responsable de mantener la confidencialidad de sus datos de acceso.',
      },
      {
        title: '4. Disponibilidad y Mantenimiento del Servicio',
        content: 'Nuestros servidores operan con alta disponibilidad, aunque pueden producirse breves periodos de mantenimiento programado o fluctuaciones de red ajenas a nuestro control. No nos responsabilizamos de problemas causados por el proveedor de Internet del usuario.',
      },
      {
        title: '5. Marcas Registradas y Propiedad Intelectual',
        content: 'Los nombres de canales y marcas comerciales pertenecen a sus respectivos titulares. La mención de dispositivos y reproductores (IBO Player, Firestick, Smart TV) tiene únicamente fines de compatibilidad técnica.',
      },
    ],
  },
  it: {
    breadcrumbs: 'Termini di Servizio',
    title: 'Termini di Servizio — iptvltd',
    lastUpdated: 'Ultimo aggiornamento: Settembre 2026',
    sections: [
      {
        title: '1. Accettazione dei Termini',
        content: 'Accedendo a iptvltd o acquistando un abbonamento, accetti di essere vincolato dai presenti Termini di Servizio. Se non accetti queste condizioni, ti invitiamo a non utilizzare i nostri servizi.',
      },
      {
        title: '2. Abbonamento e Utilizzo Multi-Dispositivo',
        content: 'Ciascun piano specifica un numero consentito di connessioni simultanee (1 dispositivo per i piani da 1 e 3 mesi; 2 dispositivi per i piani da 6 e 12 mesi). L\'uso simultaneo su un numero superiore di dispositivi può comportare la sospensione temporanea del flusso.',
      },
      {
        title: '3. Attivazione e Credenziali di Accesso',
        content: 'Le credenziali (URL M3U e parametri Xtream Codes) sono generate esclusivamente per l\'acquirente. Il cliente è responsabile della riservatezza dei propri dati di accesso e si impegna a non cederli a terzi.',
      },
      {
        title: '4. Continuità del Servizio e Manutenzione',
        content: 'Garantiamo elevati standard di stabilità (target 99,9%). Possono verificarsi brevi interruzioni per manutenzione o problemi legati ai fornitori Internet locali dell\'utente per cui non possiamo essere ritenuti responsabili.',
      },
      {
        title: '5. Marchi e Proprietà Intellettuale',
        content: 'Tutti i marchi, i loghi dei canali e le piattaforme software menzionate appartengono ai rispettivi proprietari. I marchi IBO Player, Fire TV, Samsung e LG sono citati esclusivamente per descrivere la compatibilità tecnica.',
      },
    ],
  },
};

// ============================================================================
// 4. PRIVACY POLICY PAGE TRANSLATIONS (سياسة الخصوصية)
// ============================================================================
export const PRIVACY_I18N: Record<SupportedLanguage, {
  breadcrumbs: string;
  title: string;
  effectiveDate: string;
  sections: { title: string; content: string }[];
}> = {
  ar: {
    breadcrumbs: 'سياسة الخصوصية',
    title: 'سياسة الخصوصية وحماية البيانات — iptvltd',
    effectiveDate: 'تاريخ السريان: سبتمبر 2026',
    sections: [
      {
        title: '1. البيانات التي نجمعها',
        content: 'نحن نجمع فقط المعلومات الأساسية الضرورية لتقديم خدمة البث وتفعيل حسابك: عنوان بريدك الإلكتروني، نوع الجهاز المستخدم (لإرسال تعليمات التشغيل المناسبة)، ورقم التحويل أو معرّف المعاملة البنكية. نحن لا نقوم على الإطلاق بتخزين أرقام البطاقات البنكية أو أسرارك المالية على خوادمنا.',
      },
      {
        title: '2. كيفية استخدام بياناتك',
        content: 'تُستخدم بياناتك فقط في: إصدار وتوليد بيانات اشتراكك (M3U و Xtream Codes)، وتقديم الدعم الفني اللازم عبر واتساب أو البريد الإلكتروني، وتنبيهك قبل انتهاء اشتراكك لتجديده، وإعلامك بأي تحديثات فنية هامة على السيرفر.',
      },
      {
        title: '3. عدم بيع أو مشاركة البيانات مع أي طرف ثالث',
        content: 'نحن نلتزم بشكل قاطع بعدم بيع أو تأجير أو مشاركة أي بيانات شخصية تخص زبنائنا مع أي شركات إعلانية أو جهات تسويقية خارجية. خصوصيتك في مشاهدة القنوات محمية بالكامل.',
      },
      {
        title: '4. الاحتفاظ بالبيانات وحق الحذف الفوري',
        content: 'يحق لك في أي وقت طلب الحذف النهائي والكامل لجميع سجلاتك وبيانات تواصلك من أنظمتنا عبر مراسلة فريق الدعم الفني لدينا.',
      },
    ],
  },
  fr: {
    breadcrumbs: 'Politique de Confidentialité',
    title: 'Politique de Confidentialité — iptvltd',
    effectiveDate: 'Date d’effet : Septembre 2026',
    sections: [
      {
        title: '1. Données collectées',
        content: 'Nous collectons uniquement les informations indispensables pour activer votre abonnement : adresse e-mail, type d’appareil utilisé et identifiant de transaction de paiement. Nous ne stockons jamais les numéros de cartes bancaires sur nos serveurs.',
      },
      {
        title: '2. Utilisation de vos informations',
        content: 'Vos données sont strictement utilisées pour : générer vos accès M3U et Xtream Codes, vous fournir un support technique de qualité, vous notifier avant l’expiration de votre forfait et vous avertir des maintenances critiques.',
      },
      {
        title: '3. Aucune revente de données personnelles',
        content: 'Nous nous engageons formellement à ne jamais vendre, louer ou échanger vos données personnelles avec des régies publicitaires ou des tiers.',
      },
      {
        title: '4. Droit d’accès et suppression',
        content: 'Vous pouvez à tout moment demander la suppression intégrale de vos informations de nos bases en contactant notre service client.',
      },
    ],
  },
  en: {
    breadcrumbs: 'Privacy Policy',
    title: 'Privacy Policy — iptvltd',
    effectiveDate: 'Effective Date: September 2026',
    sections: [
      {
        title: '1. Information We Collect',
        content: 'To provision and deliver your IPTV streaming subscription, we collect only the necessary contact details provided during checkout: your email address, your preferred device type (for tailored setup instructions), and payment transaction IDs returned by our gateways. We never collect or store full credit card numbers or banking secrets on our servers.',
      },
      {
        title: '2. How We Use Information',
        content: 'Your information is used exclusively to: generate and deliver your automated M3U playlist and Xtream Codes credentials, provide ongoing customer and technical support, send subscription renewal reminders, and broadcast critical network status notifications.',
      },
      {
        title: '3. Zero Selling of Personal Data',
        content: 'We strictly do not sell, rent, or trade your personal information or viewing habits to any third-party marketing firms, advertisers, or data brokers.',
      },
      {
        title: '4. Data Retention & Erasure',
        content: 'You have the right to request the complete deletion of your account records and order history at any time by contacting our support desk.',
      },
    ],
  },
  es: {
    breadcrumbs: 'Política de Privacidad',
    title: 'Política de Privacidad — iptvltd',
    effectiveDate: 'Fecha de vigencia: Septiembre 2026',
    sections: [
      {
        title: '1. Información que recopilamos',
        content: 'Recopilamos únicamente los datos necesarios para activar su servicio: dirección de correo electrónico, tipo de dispositivo utilizado e identificador de pago. Nunca almacenamos datos confidenciales de tarjetas bancarias.',
      },
      {
        title: '2. Uso de la información',
        content: 'Utilizamos sus datos exclusivamente para: enviar sus claves de acceso M3U y Xtream Codes, proporcionarle asistencia técnica, recordarle el vencimiento de su suscripción y notificarle actualizaciones de servicio.',
      },
      {
        title: '3. Protección contra la venta de datos',
        content: 'No vendemos, alquilamos ni compartimos sus datos personales con terceros con fines publicitarios o comerciales.',
      },
      {
        title: '4. Retención y eliminación de datos',
        content: 'Usted puede solicitar en cualquier momento la eliminación completa de su cuenta y sus datos personales poniéndose en contacto con nuestro equipo.',
      },
    ],
  },
  it: {
    breadcrumbs: 'Informativa sulla Privacy',
    title: 'Informativa sulla Privacy — iptvltd',
    effectiveDate: 'Data di entrata in vigore: Settembre 2026',
    sections: [
      {
        title: '1. Informazioni Raccolte',
        content: 'Raccogliamo unicamente i dati necessari all\'attivazione del servizio: indirizzo e-mail, tipologia di dispositivo utilizzato e ID della transazione. Non archiviamo mai numeri di carta di credito sui nostri server.',
      },
      {
        title: '2. Utilizzo delle Informazioni',
        content: 'I dati vengono utilizzati esclusivamente per generare le credenziali M3U e Xtream Codes, fornire supporto tecnico, ricordare la scadenza dell\'abbonamento e comunicare aggiornamenti importanti sui server.',
      },
      {
        title: '3. Nessuna Vendita di Dati a Terzi',
        content: 'Non vendiamo, affittiamo o condividiamo in alcun caso i tuoi dati personali o le tue abitudini di visione con terze parti o agenzie pubblicitarie.',
      },
      {
        title: '4. Cancellazione dei Dati',
        content: 'Hai il diritto di richiedere in qualsiasi momento la cancellazione totale del tuo account e dei relativi dati contattando il nostro servizio clienti.',
      },
    ],
  },
};

// ============================================================================
// 5. REFUND POLICY PAGE TRANSLATIONS (سياسة الاسترجاع)
// ============================================================================
export const REFUND_I18N: Record<SupportedLanguage, {
  breadcrumbs: string;
  title: string;
  lastUpdated: string;
  sections: { title: string; content: string }[];
}> = {
  ar: {
    breadcrumbs: 'سياسة الاسترجاع',
    title: 'سياسة الاسترجاع والضمان — iptvltd',
    lastUpdated: 'آخر تحديث: سبتمبر 2026',
    sections: [
      {
        title: '1. ضمان الدعم والحل التقني الشامل',
        content: 'هدفنا الأول هو أن تستمتع بتجربة مشاهدة مريحة وممتازة. إذا واجهت أي صعوبة تقنية أو مشكلة في تشغيل القنوات على جهازك بعد الشراء، سيعمل فريق الدعم الفني لدينا معك خطوة بخطوة لتشخيص التطبيق، وتوفير منافذ بديلة، أو إعادة توليد الرابط الخاص بك لضمان عمل الخدمة بكفاءة تامة.',
      },
      {
        title: '2. مهلة استرجاع الأموال خلال 2 أيام',
        content: 'إذا لم يتمكن فريقنا التقني من حل المشكلة التقنية أو إذا كانت الخدمة غير متوافقة مع جهازك المدعوم خلال 7 أيام من تاريخ الشراء الأولي، فلك الحق الكامل في استرداد أموالك بنسبة 100% دون أي تعقيد.',
      },
      {
        title: '3. طريقة طلب استرداد المبلغ',
        content: 'لتقديم طلب استرجاع، ما عليك سوى مراسلتنا عبر واتساب أو البريد الإلكتروني مع ذكر رقم الطلب أو بريدك المسجل وشرح مبسط للمشكلة التقنية التي واجهتك. يتم فحص الطلب وإعادة المبلغ إلى نفس وسيلة الدفع الأصلية خلال 3 إلى 5 أيام عمل.',
      },
    ],
  },
  fr: {
    breadcrumbs: 'Politique de Remboursement',
    title: 'Politique de Remboursement et Garantie — iptvltd',
    lastUpdated: 'Dernière mise à jour : Septembre 2026',
    sections: [
      {
        title: '1. Garantie d’Assistance Technique',
        content: 'Notre priorité est votre satisfaction. Si vous rencontrez un souci technique après votre achat, notre équipe technique dédiée vous assistera pour configurer votre lecteur, changer de port serveur ou rééditer votre lien de connexion.',
      },
      {
        title: '2. Garantie Satisfait ou Remboursé sous 7 Jours',
        content: 'Si notre équipe technique ne parvient pas à résoudre votre problème de streaming ou si le service s’avère incompatible avec votre appareil pris en charge dans les 7 jours suivant l’achat, vous avez droit à un remboursement intégral.',
      },
      {
        title: '3. Comment demander un remboursement',
        content: 'Envoyez simplement un message à notre support WhatsApp ou par e-mail avec votre référence de commande et une brève description du problème. Les remboursements sont traités sous 3 à 5 jours ouvrés.',
      },
    ],
  },
  en: {
    breadcrumbs: 'Refund Policy',
    title: 'Refund & Guarantee Policy — iptvltd',
    lastUpdated: 'Last Updated: September 2026',
    sections: [
      {
        title: '1. Technical Resolution Guarantee',
        content: 'We want you to have an enjoyable streaming experience. If you experience technical problems or device compatibility issues after purchasing, our support desk will work with you to diagnose player configuration, provide alternate server ports, or re-issue your playlist.',
      },
      {
        title: '2. 7-Day Refund Window',
        content: 'If our technical team is unable to resolve your streaming issue or if our service cannot be made compatible with your supported device within 7 days of initial purchase, you are eligible for a full refund of your subscription fee.',
      },
      {
        title: '3. How to Request a Refund',
        content: 'To initiate a refund review, contact our support via WhatsApp or email with your order number, account email, and a brief description of the technical hurdle encountered. Refunds are processed back to your original payment method within 3 to 5 business days.',
      },
    ],
  },
  es: {
    breadcrumbs: 'Política de Reembolso',
    title: 'Política de Reembolso y Garantía — iptvltd',
    lastUpdated: 'Última actualización: Septiembre 2026',
    sections: [
      {
        title: '1. Garantía de Soporte y Solución Técnica',
        content: 'Queremos garantizarle la mejor experiencia. Si experimenta problemas de compatibilidad o reproducción, nuestro equipo técnico le guiará para configurar su reproductor o reemitir sus credenciales.',
      },
      {
        title: '2. Periodo de Garantía de 7 Días',
        content: 'Si no podemos solucionar su problema técnico o nuestro servicio no resulta compatible con su dispositivo admitido dentro de los primeros 7 días tras la compra, tiene derecho a un reembolso total.',
      },
      {
        title: '3. Cómo Solicitar un Reembolso',
        content: 'Póngase en contacto con nosotros por WhatsApp o correo electrónico indicando su número de pedido y el motivo de la solicitud. Los reembolsos se tramitan en un plazo de 3 a 5 días laborables.',
      },
    ],
  },
  it: {
    breadcrumbs: 'Politica di Rimborso',
    title: 'Politica di Rimborso e Garanzia — iptvltd',
    lastUpdated: 'Ultimo aggiornamento: Settembre 2026',
    sections: [
      {
        title: '1. Garanzia di Risoluzione Tecnica',
        content: 'Il nostro obiettivo è offrirti un servizio fluido e piacevole. Se riscontri problemi tecnici o di compatibilità, il nostro supporto ti guiderà nella corretta configurazione dell\'applicazione.',
      },
      {
        title: '2. Garanzia di Rimborso entro 7 Giorni',
        content: 'Se il nostro supporto non è in grado di risolvere i problemi di riproduzione sul tuo dispositivo supportato entro 7 giorni dall\'acquisto, avrai diritto al rimborso completo.',
      },
      {
        title: '3. Come Richiedere un Rimborso',
        content: 'Invia una richiesta al nostro supporto WhatsApp o via e-mail con il numero d\'ordine e una breve descrizione del problema. I rimborsi vengono elaborati entro 3-5 giorni lavorativi.',
      },
    ],
  },
};

// ============================================================================
// 6. DISCLAIMER PAGE TRANSLATIONS (إخلاء المسؤولية)
// ============================================================================
export const DISCLAIMER_I18N: Record<SupportedLanguage, {
  breadcrumbs: string;
  title: string;
  sections: { title: string; content: string }[];
}> = {
  ar: {
    breadcrumbs: 'إخلاء المسؤولية',
    title: 'إخلاء المسؤولية والامتثال القانوني — iptvltd',
    sections: [
      {
        title: '1. طبيعة الخدمة والهدف منها',
        content: 'iptvltd هي خدمة رقمية لتوصيل وإدارة البث التلفزيوني عبر الإنترنت للأجهزة والشاشات المتوافقة. نحن نبذل أقصى جهودنا لتوفير خلاصات وقنوات مرخصة ومصرح بتوزيعها وفق الأطر والاتفاقيات القانونية المعمول بها.',
      },
      {
        title: '2. الامتثال لمعايير قاعدة بيانات الأفلام (TMDB)',
        content: 'يستخدم هذا الموقع واجهة برمجة تطبيقات The Movie Database (TMDB) لعرض ملصقات وتفاصيل وأسماء أبطال الأفلام والمسلسلات. الموقع لا يحظى برعاية أو اعتماد مباشر من TMDB وتُعرض المعلومات طبقاً لشروط واجهة برمجة التطبيقات المفتوحة.',
      },
      {
        title: '3. العلامات التجارية وبرامج التشغيل الخارجية',
        content: 'أسماء المنتجات والشعارات والعلامات التجارية مثل Amazon Fire TV و Apple TV و Google TV و Samsung Tizen و LG webOS و IBO Player و TiviMate المذكورة في هذا الموقع هي ملك حصري لأصحابها. الإشارة إلى هذه الأجهزة والبرامج تهدف فقط إلى توضيح إرشادات التثبيت والتوافق التقني للمشتركين.',
      },
      {
        title: '4. التنسيق والإخطارات القانونية',
        content: 'نحن نرحب بأي استفسارات أو ملاحظات قانونية ونعمل على مراجعتها والرد عليها فوراً. يمكنك التواصل مباشرة مع مكتب الامتثال القانوني لدينا عبر البريد الإلكتروني أو الواتساب.',
      },
    ],
  },
  fr: {
    breadcrumbs: 'Avis de Non-Responsabilité',
    title: 'Avis de Non-Responsabilité et Conformité — iptvltd',
    sections: [
      {
        title: '1. Nature et finalité du service',
        content: 'iptvltd est un fournisseur de flux de divertissement numérique pour appareils compatibles. Nous nous efforçons de diffuser des contenus et flux autorisés selon les réglementations applicables.',
      },
      {
        title: '2. Conformité aux directives TMDB',
        content: 'Ce site utilise l’API de The Movie Database (TMDB) pour l’affichage des fiches, affiches et métadonnées de films et séries. Le service n’est ni certifié ni directement affilié à TMDB.',
      },
      {
        title: '3. Marques tierces et logiciels de lecture',
        content: 'Les marques Amazon Fire TV, Apple TV, Google TV, Samsung, LG, IBO Player et TiviMate citées sur ce site sont la propriété de leurs titulaires respectifs et ne sont mentionnées qu’à des fins d’interopérabilité technique.',
      },
      {
        title: '4. Coordination légale et contact',
        content: 'Notre bureau de conformité traite rapidement toute demande ou observation juridique. Vous pouvez nous contacter directement par e-mail ou WhatsApp.',
      },
    ],
  },
  en: {
    breadcrumbs: 'Disclaimer',
    title: 'Legal Disclaimer & Compliance — iptvltd',
    sections: [
      {
        title: '1. Service Nature & Purpose',
        content: 'iptvltd is a digital media distribution provider delivering streaming feeds for compatible client devices. We only distribute content and channel feeds for which necessary distribution, relay, or licensing permissions have been obtained or are authorized under applicable legal frameworks.',
      },
      {
        title: '2. TMDB (The Movie Database) Compliance',
        content: 'Movie and TV metadata, posters, backdrops, cast information, and ratings displayed across our catalog are retrieved and displayed in compliance with TMDB API guidelines. TMDB does not endorse, sponsor, or certify this service.',
      },
      {
        title: '3. Third-Party Trademarks & Player Software',
        content: 'Product names, logos, and brands such as Amazon Fire TV, Apple TV, Google TV, Samsung Tizen, LG webOS, IBO Player, and TiviMate mentioned throughout this website are the property of their respective trademark holders. Mention of these devices and players is solely for compatibility, installation instructional, and descriptive purposes.',
      },
      {
        title: '4. Notice & Takedown Coordination',
        content: 'We maintain an active compliance desk to promptly review legitimate inquiries or concerns. You may contact us directly via our official email or WhatsApp helpdesk.',
      },
    ],
  },
  es: {
    breadcrumbs: 'Descargo de Responsabilidad',
    title: 'Descargo de Responsabilidad y Cumplimiento — iptvltd',
    sections: [
      {
        title: '1. Naturaleza del Servicio',
        content: 'iptvltd es un servicio de distribución de transmisiones digitales para dispositivos compatibles. Hacemos todos los esfuerzos para distribuir transmisiones debidamente autorizadas bajo la normativa vigente.',
      },
      {
        title: '2. Cumplimiento con la API de TMDB',
        content: 'Este sitio utiliza la API de The Movie Database (TMDB) para mostrar información y carteles de películas y series, sin estar patrocinado ni certificado oficialmente por TMDB.',
      },
      {
        title: '3. Marcas de Terceros y Reproductores',
        content: 'Las marcas mencionadas como Samsung, LG, Amazon Fire TV, Apple TV, IBO Player o TiviMate son propiedad de sus respectivos titulares y se citan exclusivamente con fines descriptivos y de compatibilidad.',
      },
      {
        title: '4. Consultas Legales y Contacto',
        content: 'Nuestro departamento de cumplimiento revisa diligentemente cualquier consulta. Póngase en contacto a través de nuestros canales oficiales.',
      },
    ],
  },
  it: {
    breadcrumbs: 'Disclaimer',
    title: 'Clausola di Esclusione della Responsabilità — iptvltd',
    sections: [
      {
        title: '1. Natura del Servizio',
        content: 'iptvltd fornisce flussi multimediali digitali per dispositivi compatibili, impegnandosi a distribuire canali nel rispetto delle normative applicabili.',
      },
      {
        title: '2. Conformità con le Linee Guida TMDB',
        content: 'Questo sito web utilizza l\'API di The Movie Database (TMDB) per locandine e dettagli di film e serie. Non è approvato o certificato ufficialmente da TMDB.',
      },
      {
        title: '3. Marchi di Terze Parti e Lettori Multimediali',
        content: 'I marchi registrati come Amazon Fire TV, Apple TV, Samsung, LG, IBO Player e TiviMate appartengono ai rispettivi proprietari e sono menzionati solo per descrivere la compatibilità tecnica.',
      },
      {
        title: '4. Contatti Legali e Notifiche',
        content: 'Il nostro team di conformità risponde prontamente a qualsiasi comunicazione ufficiale inviata tramite i nostri canali dedicati.',
      },
    ],
  },
};
