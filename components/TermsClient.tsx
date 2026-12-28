'use client';

import React from 'react';
import Link from 'next/link';
import LegalDocLayout, { LegalTocItem } from '@/components/LegalDocLayout';
import { CONNECTION_OPTIONS, CONNECTION_PRICING_MATRIX, PRICING_PLANS, SITE_CONFIG } from '@/lib/config';

const TERMS_TOC: LegalTocItem[] = [
  { id: 'preamble', label: '1. Preamble' },
  { id: 'purpose', label: '2. Purpose' },
  { id: 'sales-process', label: '3. Sales & Activation Process' },
  { id: 'payment-methods', label: '4. Payment Methods' },
  { id: 'renewal-management', label: '5. Renewal & Management' },
  { id: 'trial-period', label: '6. Free Trial Period' },
  { id: 'pricing', label: '7. Pricing & Plans' },
  { id: 'refund-policy', label: '8. Refund Policy' },
  { id: 'data-privacy', label: '9. Data Privacy' },
  { id: 'proof-of-payment', label: '10. Proof of Payment' },
  { id: 'contact', label: '11. Contact & Governing Entity' },
];

export default function TermsClient() {
  return (
    <LegalDocLayout
      breadcrumbLabel="CGV / Terms of Sale"
      badgeText="CGV • Terms of Online Sale"
      title="Terms of Online Sale (CGV)"
      lastUpdated="December 17, 2026"
      subtitle={`We invite you to read these Terms and Conditions of Online Sale (CGV) issued by ${SITE_CONFIG.legalName} for the ${SITE_CONFIG.name} website (${SITE_CONFIG.url}), subscription plans, and reseller packages. Completing an order constitutes irrevocable acceptance of these terms.`}
      icon="terms"
      toc={TERMS_TOC}
    >
      <section id="preamble" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>1. Preamble</span>
        </h2>
        <p>
          These Terms of Online Sale (CGV) govern all digital subscription purchases, device activations, 24-hour free trial
          provisions, and wholesale reseller credit packs offered by{' '}
          <strong className="text-slate-900">{SITE_CONFIG.legalName}</strong> through the{' '}
          <strong className="text-slate-900">{SITE_CONFIG.name}</strong> platform (
          <a href={SITE_CONFIG.url} className="text-[#6a3ba2] hover:underline font-medium">
            {SITE_CONFIG.url}
          </a>
          ). Any order placed through our website or official support channels implies full and unconditional acceptance of
          these terms by the customer.
        </p>
      </section>

      <section id="purpose" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>2. Purpose</span>
        </h2>
        <p>
          These conditions define the contractual rights and obligations between {SITE_CONFIG.legalName} ({SITE_CONFIG.name})
          and the customer regarding the sale of multi-month IPTV streaming access plans, M3U / Xtream Codes API provisioning,
          player setup assistance, and authorized reseller credit packs across the USA, United Kingdom, Europe, and global
          territories.
        </p>
      </section>

      <section id="sales-process" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>3. Sales &amp; Activation Process</span>
        </h2>
        <p>Customers and authorized resellers may place an order directly on our platform:</p>
        <ul className="space-y-2 list-disc pl-5 text-slate-700">
          <li>
            On{' '}
            <a href={SITE_CONFIG.url} className="text-[#6a3ba2] hover:underline font-medium">
              {SITE_CONFIG.url}
            </a>{' '}
            by selecting a subscription tier on our{' '}
            <Link href="/pricing" className="text-[#6a3ba2] hover:underline font-medium">
              Pricing page
            </Link>{' '}
            or requesting a wholesale credit package via our{' '}
            <Link href="/resellers" className="text-[#6a3ba2] hover:underline font-medium">
              Resellers portal
            </Link>
            .
          </li>
          <li>
            Selecting your target playback device (Amazon Fire TV / Stick, Smart TV, Apple TV, Android TV, Windows/Mac, or MAG)
            and compatible player (IBO Player, TiviMate, IPTV Smarters Pro, XCIPTV).
          </li>
          <li>
            Receiving your activation credentials (Xtream Codes API / M3U link) via email or our official WhatsApp desk (
            {SITE_CONFIG.whatsapp}) typically within {SITE_CONFIG.averageActivationTime}.
          </li>
        </ul>
      </section>

      <section id="payment-methods" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>4. Payment Methods</span>
        </h2>
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">a. Website &amp; Direct Desk Purchases</h3>
          <p>
            Payments are processed securely through our authorized payment partners (Credit/Debit Card processors including Visa,
            Mastercard, American Express, PayPal, or approved digital payment methods). Customers pay the exact advertised plan
            total with zero hidden processing surcharges.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="text-sm sm:text-base font-bold text-slate-900">b. Third-Party App Store Purchases</h3>
          <p>
            When installing or purchasing third-party media player applications (such as IBO Player or TiviMate) through the Apple
            App Store, Google Play, or Samsung/LG stores, those app fees are billed solely by the respective store operator
            under their own terms. {SITE_CONFIG.name} never stores your raw payment card details.
          </p>
        </div>
      </section>

      <section id="renewal-management" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>5. Subscription Renewal &amp; Management</span>
        </h2>
        <p>
          Subscriptions ordered directly through {SITE_CONFIG.name} do <strong className="text-slate-900">not</strong> trigger
          surprise automated rebilling without your explicit confirmation. Renewals are initiated manually by you via our
          website, email ({SITE_CONFIG.contactEmail}), or official WhatsApp support ({SITE_CONFIG.whatsapp}) prior to or upon
          expiration so you remain in full control of your billing.
        </p>
      </section>

      <section id="trial-period" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>6. Free Trial Period</span>
        </h2>
        <p>
          {SITE_CONFIG.name} provides a risk-free{' '}
          <Link href="/free-trial" className="text-[#6a3ba2] hover:underline font-semibold">
            24-Hour Free Trial
          </Link>{' '}
          with no credit card required, enabling prospective subscribers to test channel lineup, 4K stream stability, EPG
          accuracy, and device compatibility before purchasing a paid subscription.
        </p>
      </section>

      <section id="pricing" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>7. Pricing &amp; Subscription Tiers</span>
        </h2>
        <p>
          All advertised prices are displayed in US Dollars ($) prior to checkout confirmation. Current standard
          subscription rates across 1 to 5 simultaneous connections are:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-3 px-4 font-bold">Tier</th>
                <th className="py-3 px-4 font-bold">1 Month</th>
                <th className="py-3 px-4 font-bold">3 Months</th>
                <th className="py-3 px-4 font-bold">6 Months</th>
                <th className="py-3 px-4 font-bold">12 Months</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {CONNECTION_OPTIONS.map((opt) => (
                <tr key={opt.count} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-bold text-slate-900">{opt.label}</td>
                  {PRICING_PLANS.map((plan) => {
                    const tier = CONNECTION_PRICING_MATRIX[plan.id]?.[opt.count];
                    return (
                      <td key={plan.id} className="py-3 px-4 font-mono text-[#6a3ba2]">
                        ${(tier?.priceUsd ?? plan.priceUsd).toFixed(2)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="refund-policy" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>8. Cancellation &amp; 7-Day Refund Policy</span>
        </h2>
        <p>
          All direct website purchases are backed by our 7-day satisfaction guarantee. If you experience unresolved technical
          issues or wish to cancel within 7 days of purchase, contact{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          with your Order ID and device details. Upon approval, your subscription line is deactivated and a full refund is
          issued to the original payment method. See our full{' '}
          <Link href="/refund-policy" className="text-[#6a3ba2] hover:underline font-semibold">
            Refund Policy
          </Link>{' '}
          for complete eligibility criteria.
        </p>
      </section>

      <section id="data-privacy" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>9. Data Privacy</span>
        </h2>
        <p>
          Personal information collected during checkout and provisioning is processed strictly to fulfill your order,
          deliver technical support, and maintain service security in accordance with our{' '}
          <Link href="/privacy-policy" className="text-[#6a3ba2] hover:underline font-semibold">
            Privacy Policy
          </Link>
          .
        </p>
      </section>

      <section id="proof-of-payment" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>10. Proof of Payment</span>
        </h2>
        <p>
          Transaction confirmations recorded by our authorized payment gateways, combined with the order reference ID and
          activation logs maintained by {SITE_CONFIG.name}, constitute valid proof of order and commercial agreement between the
          customer and {SITE_CONFIG.legalName}.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>11. Contact &amp; Governing Entity</span>
        </h2>
        <p>
          For billing questions, invoice copies, or contractual notices regarding these CGV / Terms of Online Sale, contact{' '}
          <strong className="text-slate-900">{SITE_CONFIG.legalName}</strong> ({SITE_CONFIG.name}) at{' '}
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#6a3ba2] hover:underline font-semibold">
            {SITE_CONFIG.contactEmail}
          </a>
          , by phone at <strong className="text-slate-900">{SITE_CONFIG.phone}</strong>, or by mail at{' '}
          <strong className="text-slate-900">{SITE_CONFIG.address}</strong>.
        </p>
      </section>
    </LegalDocLayout>
  );
}
