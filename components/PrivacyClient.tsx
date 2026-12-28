'use client';

import React from 'react';
import Link from 'next/link';
import { Lock, CheckCircle2, XCircle, Shield } from 'lucide-react';
import LegalDocLayout, { LegalTocItem } from '@/components/LegalDocLayout';
import { SITE_CONFIG } from '@/lib/config';
import { useCookieConsent } from '@/components/CookieConsentProvider';

const PRIVACY_TOC: LegalTocItem[] = [
  { id: 'overview', label: '1. Overview & Data Controller' },
  { id: 'information-collected', label: '2. Information We Collect' },
  { id: 'ephemeral-diagnostics', label: '3. Ephemeral Connection Privacy' },
  { id: 'encryption', label: '4. AES-256 Encryption & Access' },
  { id: 'analytics-cookies', label: '5. Google Analytics & Cookies' },
  { id: 'retention-partners', label: '6. Retention & Service Partners' },
  { id: 'privacy-rights', label: '7. Your Privacy Rights' },
  { id: 'privacy-contact', label: '8. Privacy Contact & Entity' },
  { id: 'app-privacy', label: '9. App & Smart TV Privacy' },
];

export default function PrivacyClient() {
  const { analyticsConsent, isHydrated, acceptAnalytics, rejectAnalytics } = useCookieConsent();

  const preferenceLabel = !isHydrated
    ? 'Loading...'
    : analyticsConsent === 'accepted'
    ? 'Accepted'
    : analyticsConsent === 'rejected'
    ? 'Rejected'
    : 'Not Set (Analytics Disabled)';

  return (
    <LegalDocLayout
      breadcrumbLabel="Privacy Policy"
      badgeText="Privacy & Data Protection"
      title="Privacy Policy"
      lastUpdated="December 17, 2026"
      subtitle={`This Privacy Policy explains how ${SITE_CONFIG.legalName}, operating the ${SITE_CONFIG.name} brand (${SITE_CONFIG.url}), collects, protects, and uses information when you browse our website, request a free trial, activate a subscription, or use compatible streaming software.`}
      icon="privacy"
      toc={PRIVACY_TOC}
    >
      <section id="overview" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>1. Overview &amp; Data Controller</span>
        </h2>
        <p>
          <strong className="text-slate-900">{SITE_CONFIG.legalName}</strong> (operating{' '}
          <strong className="text-slate-900">{SITE_CONFIG.name}</strong>) acts as the data controller for personal information
          processed through{' '}
          <a href={SITE_CONFIG.url} className="text-[#6a3ba2] hover:underline font-medium">
            {SITE_CONFIG.url}
          </a>{' '}
          and our customer onboarding and reseller desks across Smart TV, desktop, and mobile platforms. For any privacy
          questions, data access exports, or erasure requests, contact our privacy desk at{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>

      <section id="information-collected" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>2. Information We Collect</span>
        </h2>
        <ul className="space-y-2.5 list-disc pl-5 text-slate-700">
          <li>
            <strong className="text-slate-900">Device &amp; Activation Identifiers:</strong> Selected device type (e.g., Amazon Fire TV,
            Apple TV, Android TV, Smart TV), preferred player application, optional MAC address / device key where required by a
            third-party player (such as IBO Player), and subscription status needed to provision and maintain your service.
          </li>
          <li>
            <strong className="text-slate-900">Account, Support &amp; Reseller Records:</strong> Full name, business or organization name
            (for reseller applicants), email address, WhatsApp/phone number, and support timestamps when you submit a trial
            request, reseller inquiry, or customer support ticket.
          </li>
          <li>
            <strong className="text-slate-900">Transaction Metadata:</strong> Order IDs, selected plan duration, currency (USD, EUR, GBP),
            and payment status confirmations returned by authorized payment processors. We never store raw credit card numbers or
            CVV codes on {SITE_CONFIG.name} servers.
          </li>
        </ul>
      </section>

      <section id="ephemeral-diagnostics" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>3. Ephemeral Connection &amp; Diagnostic Privacy</span>
        </h2>
        <p>
          Technical diagnostics, device compatibility lookups, and playlist checks handled during live onboarding or support
          troubleshooting are processed transiently in memory solely to verify HTTP availability, format integrity, and
          routing performance. We never sell, publish, or share your personal viewing history or private connection URLs.
        </p>
      </section>

      <section id="encryption" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>4. AES-256 Encryption &amp; Access Controls</span>
        </h2>
        <p>
          All communications between your browser and {SITE_CONFIG.name} are protected using HTTPS/TLS encryption in transit.
          Provisioning records, order metadata, and reseller credentials stored by our infrastructure are protected at rest with
          AES-256 encryption, role-based access controls, and strict session authentication.
        </p>
      </section>

      <section id="analytics-cookies" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>5. Google Analytics &amp; Cookies</span>
        </h2>
        <p>
          We use strictly necessary browser storage and essential cookies to keep language selection, currency preferences,
          favorites, and checkout flows working reliably. In addition, we use Google Analytics to measure site visits{' '}
          <strong className="text-slate-900">only if you accept</strong> via our cookie consent banner or preferences panel. If you
          choose <strong className="text-slate-900">Reject</strong> (or have not yet accepted), optional analytics scripts are never
          loaded on your browser.
        </p>

        {/* Interactive Inline Cookie Preference Box */}
        <div className="rounded-2xl bg-slate-50 border border-[#6a3ba2]/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-900">Current Analytics Preference:</span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  analyticsConsent === 'accepted'
                    ? 'bg-[#6a3ba2]/25 text-[#6a3ba2] border border-[#6a3ba2]/50'
                    : 'bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {analyticsConsent === 'accepted' ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <XCircle className="w-3 h-3" />
                )}
                <span>{preferenceLabel}</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-600">
              Cookie preferences managed by {SITE_CONFIG.legalName} ({SITE_CONFIG.name}).{' '}
              <Link href="/cookie-policy" className="text-[#6a3ba2] hover:underline font-semibold">
                Open full Cookie Settings
              </Link>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={rejectAnalytics}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                analyticsConsent === 'rejected'
                  ? 'bg-slate-200 border-white/30 text-slate-900'
                  : 'bg-slate-100 hover:bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              Reject
            </button>
            <button
              type="button"
              onClick={acceptAnalytics}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                analyticsConsent === 'accepted'
                  ? 'bg-[#6a3ba2] text-white ring-2 ring-[#9b6fd1]/50'
                  : 'bg-[#6a3ba2] hover:bg-[#7c4dbd] text-white'
              }`}
            >
              Accept Analytics
            </button>
          </div>
        </div>
      </section>

      <section id="retention-partners" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>6. Retention &amp; Authorized Service Partners</span>
        </h2>
        <p>
          We retain order, activation, and billing records only for as long as necessary to deliver active subscription
          entitlements, provide technical support, prevent fraud, and satisfy statutory tax and accounting obligations. Online
          transactions are processed exclusively through authorized payment gateways (such as Card processors or PayPal), and
          we never sell or rent personal data to third-party advertisers or data brokers.
        </p>
      </section>

      <section id="privacy-rights" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>7. Your Privacy Rights (GDPR, UK GDPR &amp; CCPA)</span>
        </h2>
        <p>
          Depending on your jurisdiction—including the UK GDPR, EU GDPR, and California Consumer Privacy Act (CCPA/CPRA)—you
          have the right to request access to the personal data we hold about you, request correction of inaccurate records,
          request portability or deletion of your data, object to specific processing, and withdraw analytics cookie consent at
          any time without affecting essential service functionality.
        </p>
      </section>

      <section id="privacy-contact" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>8. Privacy Contact &amp; Data Controller</span>
        </h2>
        <p>
          Submit privacy inquiries, GDPR/UK GDPR requests, or data deletion requests anytime to{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          or by postal mail at <strong className="text-slate-900">{SITE_CONFIG.address}</strong>.
        </p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-[#6a3ba2]/15 border-b border-slate-200 flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#6a3ba2]" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Data Controller &amp; Legal Entity
            </span>
          </div>
          <dl className="divide-y divide-slate-200 text-xs sm:text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Brand / Service</dt>
              <dd className="sm:col-span-2 text-slate-900 font-bold">{SITE_CONFIG.name}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Operating Entity</dt>
              <dd className="sm:col-span-2 text-slate-900 font-medium">{SITE_CONFIG.legalName}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Official Website</dt>
              <dd className="sm:col-span-2">
                <a href={SITE_CONFIG.url} className="text-[#6a3ba2] hover:underline font-medium">
                  {SITE_CONFIG.url}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Privacy &amp; Support Email</dt>
              <dd className="sm:col-span-2">
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-medium">
                  {SITE_CONFIG.contactEmail}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Phone &amp; WhatsApp</dt>
              <dd className="sm:col-span-2 text-slate-900 font-medium">
                {SITE_CONFIG.phone} /{' '}
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#6a3ba2] hover:underline"
                >
                  {SITE_CONFIG.whatsapp}
                </a>
              </dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Registered Address</dt>
              <dd className="sm:col-span-2 text-slate-900 font-medium">{SITE_CONFIG.address}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 px-4 py-3">
              <dt className="text-slate-600 font-semibold">Service Regions</dt>
              <dd className="sm:col-span-2 text-slate-900 font-medium">United States, United Kingdom, Europe &amp; Global</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="app-privacy" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>9. Mobile &amp; Smart TV App Privacy</span>
        </h2>
        <p>
          Compatible {SITE_CONFIG.name} player applications and setup tools transmit only minimal device/activation identifiers
          over encrypted HTTPS for connection functionality and playlist synchronization. Our apps contain no third-party
          advertising SDKs and we never sell or share user data. To request deletion of any account or device records, email{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </LegalDocLayout>
  );
}
