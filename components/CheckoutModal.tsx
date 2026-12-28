'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Zap, Copy, ExternalLink, Sparkles, Tv, MessageSquare, Phone, CreditCard, Check, ChevronDown } from 'lucide-react';
import { PricingPlan } from '@/lib/types';
import { SITE_CONFIG } from '@/lib/config';
import { useLanguage } from '@/lib/i18n/context';

interface CheckoutModalProps {
  plan: PricingPlan | null;
  currency?: 'USD' | 'EUR' | 'GBP';
  onClose: () => void;
}

export default function CheckoutModal({ plan, onClose }: CheckoutModalProps) {
  const { t, formatPrice, isRTL, lang } = useLanguage();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [device, setDevice] = useState('Amazon Firestick / Fire TV');
  const [player, setPlayer] = useState('IBO Player (Recommended)');
  const [paymentMethod, setPaymentMethod] = useState(
    'Credit or Debit Card (Visa, MasterCard, Amex, Discover)'
  );
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsappOrderUrl, setWhatsappOrderUrl] = useState('');
  const [orderDetails, setOrderDetails] = useState<{
    orderId: string;
    m3uUrl: string;
    username: string;
    serverUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  if (!plan) return null;

  const price = formatPrice(plan);

  const paymentOptions = [
    { id: 'card', name: 'Credit or Debit Card (Visa, MasterCard, Amex, Discover)', note: 'Instant & 256-Bit SSL Encrypted' },
    { id: 'paypal', name: 'PayPal / Venmo', note: 'Buyer Protection' },
    { id: 'applepay', name: 'Apple Pay & Google Pay', note: 'One-Touch Checkout' },
    { id: 'cashapp', name: 'Cash App & Zelle', note: 'Instant Transfer' },
    { id: 'crypto', name: 'Crypto USDT (TRC-20 / ERC-20)', note: 'Instant Activation' },
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    setIsProcessing(true);

    const randomOrder = `IPTV-${Math.floor(100000 + Math.random() * 900000)}`;
    const randomUser = `user_${Math.random().toString(36).substring(2, 8)}`;

    const orderMsg =
      lang === 'ar'
        ? `*طلب اشتراك جديد - iptvltd*\n\n` +
        `*رقم الطلب:* ${randomOrder}\n` +
        `*الباقة المختارة:* ${plan.name} (${price.formatted})\n` +
        `*عدد الأجهزة:* ${plan.devicesCount} ${plan.devicesCount === 1 ? 'جهاز' : 'أجهزة'}\n` +
        `*الاسم:* ${fullName || 'زبون'}\n` +
        `*الهاتف / واتساب:* ${phone}\n` +
        `*البريد الإلكتروني:* ${email || 'غير محدد'}\n` +
        `*نوع الجهاز:* ${device}\n` +
        `*تطبيق المشاهدة:* ${player}\n` +
        `*طريقة الدفع المختارة:* ${paymentMethod}\n\n` +
        `يرجى تأكيد الطلب وتزويدي بكود التفعيل الآن. شكراً!`
        : lang === 'fr'
          ? `*Nouvelle Commande d'Abonnement - iptvltd*\n\n` +
          `*N° Commande:* ${randomOrder}\n` +
          `*Formule:* ${plan.name} (${price.formatted})\n` +
          `*Écrans:* ${plan.devicesCount} ${plan.devicesCount === 1 ? 'appareil' : 'appareils'}\n` +
          `*Nom:* ${fullName || 'Client'}\n` +
          `*Téléphone / WhatsApp:* ${phone}\n` +
          `*Email:* ${email || 'Non spécifié'}\n` +
          `*Appareil:* ${device}\n` +
          `*Application:* ${player}\n` +
          `*Moyen de Paiement:* ${paymentMethod}\n\n` +
          `Merci de bien vouloir valider ma commande et me transmettre mes codes d'accès.`
          : lang === 'es'
            ? `*Nuevo Pedido de Suscripción - iptvltd*\n\n` +
            `*N° Pedido:* ${randomOrder}\n` +
            `*Plan:* ${plan.name} (${price.formatted})\n` +
            `*Dispositivos:* ${plan.devicesCount}\n` +
            `*Nombre:* ${fullName || 'Cliente'}\n` +
            `*Teléfono / WhatsApp:* ${phone}\n` +
            `*Email:* ${email || 'No indicado'}\n` +
            `*Dispositivo:* ${device}\n` +
            `*Aplicación:* ${player}\n` +
            `*Método de Pago:* ${paymentMethod}\n\n` +
            `Por favor, confirma mi pedido y envíame las credenciales de activación.`
            : lang === 'it'
              ? `*Nuovo Ordine Abbonamento - iptvltd*\n\n` +
              `*N° Ordine:* ${randomOrder}\n` +
              `*Piano:* ${plan.name} (${price.formatted})\n` +
              `*Dispositivi:* ${plan.devicesCount}\n` +
              `*Nome:* ${fullName || 'Cliente'}\n` +
              `*Telefono / WhatsApp:* ${phone}\n` +
              `*Email:* ${email || 'Non specificato'}\n` +
              `*Dispositivo:* ${device}\n` +
              `*Applicazione:* ${player}\n` +
              `*Metodo di Pagamento:* ${paymentMethod}\n\n` +
              `Per favore confermate il mio ordine e inviatemi i codici di attivazione.`
              : `*New Subscription Order - iptvltd*\n\n` +
              `*Order ID:* ${randomOrder}\n` +
              `*Plan:* ${plan.name} (${price.formatted})\n` +
              `*Connections:* ${plan.devicesCount} ${plan.devicesCount === 1 ? 'device' : 'devices'}\n` +
              `*Full Name:* ${fullName || 'Customer'}\n` +
              `*Phone / WhatsApp:* ${phone}\n` +
              `*Email:* ${email || 'Not specified'}\n` +
              `*Device:* ${device}\n` +
              `*App / Player:* ${player}\n` +
              `*Payment Method:* ${paymentMethod}\n\n` +
              `Please confirm my subscription and send my activation credentials. Thank you!`;

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(orderMsg)}`;
    setWhatsappOrderUrl(waUrl);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setOrderDetails({
        orderId: randomOrder,
        serverUrl: 'http://stream.iptvltd.com:8080',
        username: randomUser,
        m3uUrl: `http://stream.iptvltd.com:8080/get.php?username=${randomUser}&password=pass_${Math.floor(
          1000 + Math.random() * 9000
        )}&type=m3u_plus`,
      });

      // Open WhatsApp in new window
      try {
        window.open(waUrl, '_blank');
      } catch (err) {
        console.error('Window open failed', err);
      }
    }, 800);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {t.checkout.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Plan Summary Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-[#f6f1fc] via-white to-[#f6f1fc] border border-[#6a3ba2]/25 flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                {t.checkout.planSummary}
              </span>
              <h4 className="text-lg font-black text-slate-900">{plan.name}</h4>
              <p className="text-xs text-slate-600">
                {plan.devicesCount}{' '}
                {isRTL
                  ? plan.devicesCount === 1
                    ? 'جهاز'
                    : 'أجهزة متزامنة'
                  : plan.devicesCount === 1
                    ? 'device'
                    : 'devices'}{' '}
                • 4K UHD
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl sm:text-3xl font-black text-slate-900">{price.amount}</span>
              <span className="text-sm font-bold text-emerald-400 ml-1">{price.symbol}</span>
              <p className="text-[11px] text-slate-600">{plan.billingPeriodLabel}</p>
            </div>
          </div>

          {!isSuccess ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  {t.checkout.fullName}
                </label>
                <input
                  type="text"
                  placeholder={t.checkout.fullNamePlaceholder}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  {t.checkout.phone} <span className="text-[#551e90]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder={t.checkout.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500"
                />
                <p className="text-[11px] text-slate-600 mt-1">
                  {lang === 'ar'
                    ? 'سيتم إرسال كود التفعيل وسيرفر المشاهدة مباشرة عبر واتساب.'
                    : lang === 'fr'
                      ? 'Vos identifiants et code d’activation vous seront envoyés directement par WhatsApp.'
                      : lang === 'es'
                        ? 'Tu código de activación se enviará inmediatamente por WhatsApp.'
                        : lang === 'it'
                          ? 'Il tuo codice di attivazione verrà inviato immediatamente su WhatsApp.'
                          : 'Your activation code and streaming credentials will be sent instantly via WhatsApp.'}
                </p>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  {t.checkout.email}
                </label>
                <input
                  type="email"
                  placeholder={t.checkout.emailPlaceholder}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Device & App Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    {t.checkout.deviceType}
                  </label>
                  <select
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Amazon Firestick / Fire TV">Amazon Firestick / Fire TV</option>
                    <option value="Smart TV Samsung / LG">Smart TV (Samsung / LG / webOS)</option>
                    <option value="Android TV / Box (Xiaomi, Mecool)">Android TV / Box (Xiaomi...)</option>
                    <option value="Apple TV & iOS (iPhone / iPad)">Apple TV & iOS (iPhone / iPad)</option>
                    <option value="Windows PC / MacBook">Windows PC / MacBook</option>
                    <option value="MAG / Formuler Box">MAG / Formuler Box</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    {t.checkout.appPlayer}
                  </label>
                  <select
                    value={player}
                    onChange={(e) => setPlayer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                  >
                    <option value="IBO Player (Recommended)">
                      IBO Player ({lang === 'ar' ? 'موصى به للمغرب' : lang === 'fr' ? 'Recommandé' : lang === 'es' ? 'Recomendado' : lang === 'it' ? 'Consigliato' : 'Recommended'})
                    </option>
                    <option value="IPTV Smarters Pro">IPTV Smarters Pro</option>
                    <option value="TiviMate IPTV">TiviMate IPTV</option>
                    <option value="XCIPTV Player">XCIPTV Player</option>
                    <option value="Bob Player / Smart IPTV">Bob Player / Smart IPTV</option>
                    <option value="VLC / PC Player">VLC / GSE Player</option>
                  </select>
                </div>
              </div>

              {/* Payment Method Selector Dropdown */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  {t.checkout.paymentMethod}
                </label>
                <div className="relative">
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 cursor-pointer appearance-none pr-9 rtl:pl-9 rtl:pr-3.5 font-medium"
                  >
                    {paymentOptions.map((opt) => (
                      <option key={opt.id} value={opt.name} className="bg-white text-slate-900">
                        {opt.name} — {opt.note}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 rtl:right-auto rtl:left-0 flex items-center px-3 pointer-events-none text-slate-600">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex items-center justify-between text-[11px] text-slate-600 pt-2 border-t border-slate-200">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  {t.checkout.trustText}
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <Zap className="w-3.5 h-3.5" />
                  {t.footer.trustSupport}
                </span>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-white font-black text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 active:scale-[0.99] disabled:opacity-50"
              >
                {isProcessing ? (
                  <span>{t.checkout.submitting}</span>
                ) : (
                  <>
                    <MessageSquare className="w-4 h-4" />
                    <span>{t.checkout.submitCta}</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Success & Instant Activation Screen */
            <div className="space-y-5 animate-in fade-in duration-300">
              <div className="text-center space-y-2">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-slate-900">{t.checkout.successTitle}</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  {t.checkout.successSubtitle}
                </p>
              </div>

              {/* Provisional Credentials Box */}
              {orderDetails && (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-600">{t.checkout.orderId}</span>
                    <span className="font-mono font-bold text-slate-900">{orderDetails.orderId}</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-600">{t.checkout.serverUrl}</span>
                    <span className="font-mono text-emerald-400">{orderDetails.serverUrl}</span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-600">{t.checkout.username}</span>
                    <span className="font-mono text-slate-900">{orderDetails.username}</span>
                  </div>

                  <div>
                    <span className="text-slate-600 block mb-1">{t.checkout.m3uUrl}</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={orderDetails.m3uUrl}
                        className="flex-1 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 text-[11px] font-mono text-slate-600 truncate"
                      />
                      <button
                        onClick={() => copyToClipboard(orderDetails.m3uUrl)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 hover:bg-emerald-400 transition-colors"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copied ? t.common.copied : t.common.copy}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* WhatsApp Redirection Button */}
              {whatsappOrderUrl && (
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-sm text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/30 transition-all hover:scale-[1.01]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.checkout.openWhatsapp}</span>
                </a>
              )}

              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-100 text-slate-900 text-xs font-semibold text-center block transition-colors"
              >
                {t.common.close}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
