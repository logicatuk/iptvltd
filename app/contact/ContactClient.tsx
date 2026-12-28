'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Clock, ShieldCheck, CheckCircle2, Send, HelpCircle, Phone, MessageSquare, MapPin, ExternalLink } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/config';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    orderNumber: '',
    subject: 'Setup / Activation Inquiry',
    message: '',
    honeypot: '', // spam protection
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) {
      return;
    }

    setIsSubmitting(true);

    const messageText = 
      `*New Support Inquiry - ${SITE_CONFIG.name}*\n\n` +
      `*Full Name:* ${formData.name}\n` +
      `*Phone / WhatsApp:* ${formData.phone}\n` +
      `*Email Address:* ${formData.email}\n` +
      `*Order #:* ${formData.orderNumber || 'N/A'}\n` +
      `*Subject:* ${formData.subject}\n\n` +
      `*Message:* ${formData.message}`;

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
    setWhatsappLink(waUrl);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Automatically redirect/open WhatsApp with all form details
      try {
        window.open(waUrl, '_blank');
      } catch (err) {
        console.error('Popup blocked', err);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Contact Support' }]} />

        {/* Headline */}
        <div className="text-center max-w-2xl mx-auto mt-6 mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#551e90]/15 text-[#551e90] text-xs font-bold">
            <Mail className="w-3.5 h-3.5" />
            <span>24/7 Technical Desk & WhatsApp Support</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Contact Customer Support
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Have questions regarding device setup, playlist credentials, or subscription renewal? Reach out via phone, email, or instant WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Left Column: Direct Info & SLAs */}
          <div className="space-y-6">
            {/* Quick WhatsApp Connect Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-white border border-emerald-500/30 space-y-3 shadow-xl">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <MessageSquare className="w-5 h-5 fill-emerald-400/20" />
                <h3 className="text-base font-bold text-slate-900">Instant WhatsApp Chat</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect directly with our senior technicians for real-time activation, speed troubleshooting, or payment queries.
              </p>
              <div className="pt-1">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-900/40"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp: {SITE_CONFIG.whatsapp}</span>
                </a>
              </div>
            </div>

            {/* Direct Info */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Direct Assistance</h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Office Address
                  </span>
                  <div className="flex items-start gap-2 text-slate-800 pt-0.5">
                    <MapPin className="w-4 h-4 text-[#551e90] flex-shrink-0 mt-0.5" />
                    <span>{SITE_CONFIG.address}</span>
                  </div>
                </div>

                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Phone Support
                  </span>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="flex items-center gap-2 text-slate-900 hover:text-amber-600 font-medium transition-colors pt-0.5"
                  >
                    <Phone className="w-4 h-4 text-amber-600 flex-shrink-0" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                </div>

                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Support Email
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="flex items-center gap-2 text-slate-900 hover:text-[#551e90] font-medium transition-colors pt-0.5"
                  >
                    <Mail className="w-4 h-4 text-[#551e90] flex-shrink-0" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                </div>

                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Wholesale & Resellers
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.salesEmail}`}
                    className="text-slate-900 hover:text-[#551e90] font-medium transition-colors"
                  >
                    {SITE_CONFIG.salesEmail}
                  </a>
                </div>

                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Operating Hours
                  </span>
                  <span className="text-slate-800">{SITE_CONFIG.businessHours}</span>
                </div>

                <div>
                  <span className="text-slate-600 block text-[11px] uppercase tracking-wider font-semibold">
                    Response Expectations
                  </span>
                  <span className="text-emerald-400 font-semibold">
                    Usually within 5 to 15 minutes on WhatsApp
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Link to FAQ */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                <span>Need Instant Answers?</span>
              </div>
              <p className="text-xs text-slate-600">
                Check our knowledge base for instant answers on IBO Player setup, buffer optimization, and multi-device rules.
              </p>
              <Link
                href="/faq"
                className="inline-block text-xs font-semibold text-[#551e90] hover:underline pt-1"
              >
                Browse FAQ &rarr;
              </Link>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-2xl">
            {isSuccess ? (
              <div className="p-8 text-center space-y-4 animate-in fade-in zoom-in-95">
                <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto" />
                <h3 className="text-2xl font-bold text-slate-900">Ticket & WhatsApp Message Prepared!</h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your ticket details have been compiled and sent to our WhatsApp desk.
                </p>

                {whatsappLink && (
                  <div className="pt-3 max-w-sm mx-auto">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/40 transition-all"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Continue to WhatsApp Desk</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        orderNumber: '',
                        subject: 'Setup / Activation Inquiry',
                        message: '',
                        honeypot: '',
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot hidden input for spam bots */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-[#551e90]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                      Phone Number / WhatsApp <span className="text-[#551e90]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (689) 256-4737"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-[#551e90]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                      Order / Invoice # (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.orderNumber}
                      onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                      placeholder="e.g. TYP-749102"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                  >
                    <option value="Setup / Activation Inquiry">Setup & Activation Assistance</option>
                    <option value="Playlist or EPG Issue">Playlist or EPG Issue</option>
                    <option value="Subscription Renewal / Upgrade">Subscription Renewal / Upgrade</option>
                    <option value="Reseller Inquiries">Reseller Inquiries</option>
                    <option value="Other Question">Other Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-800 uppercase tracking-wider mb-1.5">
                    How can we help? <span className="text-[#551e90]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your device model, player app (e.g. IBO Player), or specific question..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-[#551e90]"
                  />
                </div>

                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-2.5 text-xs text-emerald-400">
                  <MessageSquare className="w-4 h-4 flex-shrink-0" />
                  <span>Submitting will instantly forward your request to our WhatsApp technical team ({SITE_CONFIG.whatsapp}).</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-[#551e90] hover:bg-[#6a3ba2] text-white font-bold text-sm transition-all shadow-xl shadow-[#551e90]/30 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Forwarding to WhatsApp Desk...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message & Connect on WhatsApp</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
