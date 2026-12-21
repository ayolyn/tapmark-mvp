import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, BookOpen } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import { RESOURCE_ARTICLES } from '@/lib/resources';

export const metadata: Metadata = {
  title: 'Technical Resources & NFC Guides',
  description:
    'Honest, practical technical guides on NFC clothing tags, NTAG215 vs NTAG424 DNA, NFC vs RFID, and digital product identity.',
};

export default function ResourcesIndexPage() {
  return (
    <div className="min-h-screen bg-ivory text-obsidian">
      <SiteHeader />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-ink hover:text-obsidian"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to homepage
        </Link>

        <div className="mt-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-bronze-dark">
            Resources &amp; Technical Library
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-obsidian sm:text-4xl">
            Honest guides to NFC product identity.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-ink">
            Clear, accurate explanations of NFC chips, clothing label integration,
            and verification architecture—written for fashion founders and product
            teams.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {RESOURCE_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/resources/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-white p-6 transition hover:border-bronze/60 hover:shadow-md hover:shadow-obsidian/5"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-ink">
                  <span className="inline-flex items-center gap-1 text-bronze-dark">
                    <BookOpen className="h-3 w-3" />
                    {article.category}
                  </span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="mt-4 font-display text-lg font-bold leading-snug text-obsidian group-hover:text-bronze-dark">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-ink">
                  {article.summary}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-obsidian">
                Read guide
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
