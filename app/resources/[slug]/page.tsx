import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import SiteHeader from '@/components/SiteHeader';
import { getResourceBySlug, RESOURCE_ARTICLES } from '@/lib/resources';

export function generateStaticParams() {
  return RESOURCE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) return { title: 'Guide not found' };
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    publisher: { '@type': 'Organization', name: BRAND.name },
  };

  return (
    <div className="min-h-screen bg-ivory text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <SiteHeader />

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14">
        <Link
          href="/resources"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-ink hover:text-obsidian"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All technical guides
        </Link>

        <div className="mt-6 flex items-center gap-3 text-xs font-semibold text-bronze-dark">
          <span>{article.category}</span>
          <span className="text-slate-ink">·</span>
          <span className="text-slate-ink">{article.readTime}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-obsidian sm:text-4xl">
          {article.title}
        </h1>

        {/* Answer-first summary box (AEO / GEO optimised) */}
        <div className="mt-7 rounded-2xl border border-sage bg-sage/25 p-5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sage-deep">
            Quick Answer
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-obsidian">
            {article.answerFirst}
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl font-bold text-obsidian">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-obsidian/85">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-hairline bg-obsidian p-7 text-ivory">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-bronze">
            Try it yourself
          </p>
          <h3 className="mt-2 font-display text-xl font-bold">
            Generate your first NTAG215 product URL on {BRAND.name}.
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-ivory/70">
            Create a free brand workspace, register your first product, and test the
            mobile verification page in minutes.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 rounded-xl bg-bronze px-4 py-2.5 text-xs font-bold text-obsidian"
            >
              Create workspace
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-ivory"
            >
              Try interactive demo
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
