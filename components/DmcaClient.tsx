'use client';

import React from 'react';
import Link from 'next/link';
import LegalDocLayout, { LegalTocItem } from '@/components/LegalDocLayout';
import { SITE_CONFIG } from '@/lib/config';

const DMCA_TOC: LegalTocItem[] = [
  { id: 'commitment', label: '1. Intellectual Property Commitment' },
  { id: 'platform-role', label: '2. Platform Scope & Metadata' },
  { id: 'takedown-notice', label: '3. Submitting a DMCA Notice' },
  { id: 'designated-agent', label: '4. Designated DMCA Agent' },
  { id: 'counter-notice', label: '5. Counter-Notification Procedure' },
  { id: 'repeat-infringer', label: '6. Repeat Infringers & Good Faith' },
];

export default function DmcaClient() {
  return (
    <LegalDocLayout
      breadcrumbLabel="DMCA Notice"
      badgeText="Copyright & Intellectual Property"
      title="DMCA Copyright Notice"
      lastUpdated="December 17, 2026"
      subtitle={`${SITE_CONFIG.name} (${SITE_CONFIG.legalName}) respects the intellectual property rights of creators, broadcasters, and copyright holders worldwide and responds promptly to valid Digital Millennium Copyright Act (17 U.S.C. § 512) and UK/EU copyright takedown notices.`}
      icon="dmca"
      toc={DMCA_TOC}
    >
      <section id="commitment" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>1. Intellectual Property Commitment</span>
        </h2>
        <p>
          <strong className="text-slate-900">{SITE_CONFIG.name}</strong> ({SITE_CONFIG.url}) operates in strict compliance with
          applicable copyright laws, including the United States Digital Millennium Copyright Act (17 U.S.C. § 512) and
          international intellectual property frameworks. If you are a copyright owner or authorized agent and believe that
          material accessible on or linked from {SITE_CONFIG.url} infringes your copyright, we invite you to submit a formal
          notice as outlined below.
        </p>
      </section>

      <section id="platform-role" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>2. Platform Scope &amp; Third-Party Metadata</span>
        </h2>
        <p>
          The public {SITE_CONFIG.name} web platform does not host, upload, store, or distribute pirated video files on its web
          servers. Catalog previews, posters, synopses, and sports fixture listings are displayed solely for informational
          purposes using licensed or public APIs (such as The Movie Database — TMDB — and sports data feeds). All third-party
          trademarks, channel names, and logos remain the property of their respective owners.
        </p>
      </section>

      <section id="takedown-notice" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>3. How to Submit a Valid DMCA Takedown Notice</span>
        </h2>
        <p>
          To ensure rapid review under 17 U.S.C. § 512(c)(3), please include all of the following elements in your written
          notification:
        </p>
        <ol className="space-y-2 list-decimal pl-5 text-slate-700">
          <li>
            A physical or electronic signature of the copyright owner or a person authorized to act on their behalf.
          </li>
          <li>
            Clear identification of the copyrighted work claimed to have been infringed (or a representative list if multiple
            works are covered).
          </li>
          <li>
            The exact URL(s) or specific location on{' '}
            <a href={SITE_CONFIG.url} className="text-[#6a3ba2] hover:underline">
              {SITE_CONFIG.url}
            </a>{' '}
            of the material you request to be removed or disabled.
          </li>
          <li>
            Your full contact information: legal name, organization, postal address, telephone number, and email address.
          </li>
          <li>
            A statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its
            agent, or the law.
          </li>
          <li>
            A statement, made under penalty of perjury, that the information in your notice is accurate and that you are the
            copyright owner or authorized to act on the owner&apos;s behalf.
          </li>
        </ol>
      </section>

      <section id="designated-agent" className="scroll-mt-24 space-y-4 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>4. Designated DMCA Compliance Agent</span>
        </h2>
        <p>
          Please direct all DMCA takedown notices and counter-notifications to our designated compliance desk with the email
          subject line <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-900">[DMCA Takedown Notice]</code>:
        </p>
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5 space-y-2 text-xs sm:text-sm">
          <p className="text-slate-900 font-bold">DMCA Compliance Desk — {SITE_CONFIG.legalName}</p>
          <p>
            Email:{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent('[DMCA Takedown Notice]')}`}
              className="text-[#6a3ba2] hover:underline font-semibold"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </p>
          <p>Phone: {SITE_CONFIG.phone}</p>
          <p>Address: {SITE_CONFIG.address}</p>
        </div>
        <p className="text-xs text-slate-600">
          Verified complete notices are typically reviewed and acted upon within 24 to 48 business hours.
        </p>
      </section>

      <section id="counter-notice" className="scroll-mt-24 space-y-3 pb-6 border-b border-slate-200">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>5. Counter-Notification Procedure</span>
        </h2>
        <p>
          If you believe material was removed or disabled by mistake or misidentification, you may submit a written
          counter-notification under 17 U.S.C. § 512(g)(3) containing your signature, identification of the removed URL, a
          statement under penalty of perjury of good-faith mistake, and your contact details and consent to jurisdiction. Upon
          receipt of a valid counter-notice, material may be restored within 10 to 14 business days unless the complainant
          files a court action.
        </p>
      </section>

      <section id="repeat-infringer" className="scroll-mt-24 space-y-3">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6a3ba2]" />
          <span>6. Repeat Infringers &amp; Misrepresentation Warning</span>
        </h2>
        <p>
          In accordance with 17 U.S.C. § 512(i), {SITE_CONFIG.name} maintains a policy of terminating, in appropriate
          circumstances, accounts or reseller privileges of repeat infringers. Please note that under 17 U.S.C. § 512(f), any
          person who knowingly materially misrepresents that material is infringing may be liable for damages. See also our{' '}
          <Link href="/disclaimer" className="text-[#6a3ba2] hover:underline font-semibold">
            Legal Disclaimer
          </Link>
          .
        </p>
      </section>
    </LegalDocLayout>
  );
}
