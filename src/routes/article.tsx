import { useEffect } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getArticle } from '@/lib/articles';
import brandLogo from '@/assets/trips-decoded-logo.png';

export function ArticleNotFound() {
  return <div className="mx-auto max-w-3xl px-5 py-24"><h1 className="text-4xl">Article not found</h1><Link to="/" className="mt-6 inline-block text-cobalt underline">Back to Trips Decoded</Link></div>;
}

export function ArticlePage() {
  const { slug } = useParams({ strict: false }) as { slug?: string };
  const a = slug ? getArticle(slug) : undefined;
  useEffect(() => {
    document.title = a ? `${a.title} | Trips Decoded` : 'Article not found | Trips Decoded';
    window.scrollTo(0, 0);
  }, [a]);
  if (!a) return <ArticleNotFound />;
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
          <Link to="/" aria-label="Trips Decoded, home"><img src={brandLogo} alt="Trips Decoded" width={940} height={150} className="h-7 w-auto sm:h-8" /></Link>
          <Link to="/" hash="articles" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Destinations, decoded</Link>
        </div>
      </header>
      <main>
        <article className="mx-auto max-w-3xl px-5 py-16 lg:py-24">
          <p className="eyebrow">{a.publication} · {a.date}</p>
          <h1 className="mt-6 text-[2.4rem] leading-[1.08] sm:text-5xl">{a.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{a.dek}</p>
          <p className="mt-6 text-sm text-muted-foreground">By {a.authors}</p>
          <img src={a.cover} alt={a.title} className="mt-10 w-full rounded-2xl border border-border object-cover" />
          <div className="mt-12 space-y-6 text-[1.075rem] leading-relaxed">
            {a.body.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i} className="pt-6 text-3xl">{b.text}</h2>;
              if (b.type === 'h3') return <h3 key={i} className="pt-4 text-2xl">{b.text}</h3>;
              if (b.type === 'strong') return <p key={i} className="font-semibold text-heading">{b.text}</p>;
              if (b.type === 'img') return <figure key={i} className="py-4"><img src={b.src} alt={b.alt} loading="lazy" className="w-full rounded-2xl border border-border object-cover" />{b.caption && <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">{b.caption}</figcaption>}</figure>;
              if (b.type === 'facts') return <dl key={i} className="divide-y divide-border border-y border-border">{b.items.map(([k, v]) => <div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]"><dt className="font-semibold text-heading">{k}</dt><dd className="text-muted-foreground">{v}</dd></div>)}</dl>;
              return <p key={i}>{b.text}</p>;
            })}
          </div>
          {a.originalUrl && <div className="mt-14 rounded-2xl border border-border bg-secondary p-6">
            <p className="text-sm text-muted-foreground">Originally published in Spanish by {a.publication}.</p>
            <a href={a.originalUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-cobalt">Read it on {a.publication} <ArrowUpRight className="h-4 w-4" /></a>
          </div>}
        </article>
      </main>
    </div>
  );
}
