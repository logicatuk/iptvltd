import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { INSTALLATION_GUIDES } from '@/lib/guides';
import { constructMetadata } from '@/lib/seo';
import { getHowToSchema, getBreadcrumbSchema } from '@/lib/schema';
import InstallationGuideDetailClient from '@/components/InstallationGuideDetailClient';

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return INSTALLATION_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = INSTALLATION_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return constructMetadata({
      title: 'Guide Not Found | iptvltd',
      description: 'The requested installation guide was not found.',
      noIndex: true,
    });
  }

  return constructMetadata({
    title: `${guide.shortTitle} | iptvltd Setup Guide`,
    description: guide.description.slice(0, 155),
    canonical: `/installation-guides/${guide.slug}`,
  });
}

export default async function InstallationGuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = INSTALLATION_GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const howToSchema = getHowToSchema(guide);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Installation Guides', url: '/installation-guides' },
    { name: guide.shortTitle, url: `/installation-guides/${guide.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <InstallationGuideDetailClient slug={slug} initialGuide={guide} />
    </>
  );
}
