import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const CONTACT_URL = 'https://github.com/Gulfaam/cloudinary-copier/issues';
export const LAST_UPDATED = 'December 15, 2026';

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="space-y-3 text-black/70 leading-relaxed">{children}</div>
    </section>
  );
}

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-neutral-100 text-black px-6 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white text-sm font-medium shadow-lg shadow-black/5 hover:bg-neutral-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to copier
        </Link>

        <article className="rounded-3xl bg-white p-6 md:p-10 shadow-xl shadow-black/5 space-y-8">
          <header>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{title}</h1>
            <p className="text-sm text-black/50">Last updated {LAST_UPDATED}</p>
          </header>
          {children}
        </article>
      </div>
    </main>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 flex flex-wrap items-center justify-center gap-6 text-sm text-black/50">
      <Link href="/privacy" className="hover:text-black transition-colors">Privacy Policy</Link>
      <Link href="/terms" className="hover:text-black transition-colors">Terms of Use</Link>
      <span>Not affiliated with Cloudinary Ltd.</span>
    </footer>
  );
}
