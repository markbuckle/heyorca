import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { comingSoonSections } from '@/fixtures/navigation';

import * as styles from './page.css';

type Props = { params: Promise<{ section: string }> };

// Only the listed sections exist in the static export.
export const dynamicParams = false;

export function generateStaticParams() {
  return comingSoonSections.map(({ slug }) => ({ section: slug }));
}

const findSection = (slug: string) => comingSoonSections.find((s) => s.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = findSection((await params).section);
  return { title: section?.label };
}

/** Placeholder for dashboard sections that aren't designed yet (milestone 4). */
export default async function SectionPage({ params }: Props) {
  const section = findSection((await params).section);
  if (!section) notFound();
  return (
    <>
      <h1 className={styles.title}>{section.label}</h1>
      <p className={styles.body}>Coming soon.</p>
    </>
  );
}
