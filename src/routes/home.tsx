import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { Menu, X, ArrowUpRight, Plane, ScrollText, MapPin, MessageCircle } from "lucide-react";

import { Link } from "@tanstack/react-router";
import { articles } from "@/lib/articles";
import pabloTravel from "@/assets/pablo-travel.jpg";
import cardAviation from "@/assets/card-aviation.jpg";
import cardRules from "@/assets/card-rules.jpg";
import cardSystems from "@/assets/card-systems.jpg";
import brandLogo from "@/assets/trips-decoded-logo.png";
import { TravelJournal } from '@/components/TravelJournal';

const INSTAGRAM = "https://www.instagram.com/tripsdecoded/";
// WhatsApp click-to-chat: number in international format, digits only.
const WHATSAPP = `https://wa.me/97433596461?text=${encodeURIComponent("Hi Pablo, I found you through Trips Decoded and I'd like to talk about a collaboration.")}`;

// Instagram links open in a new tab. When a browser or embedded preview blocks
// popups, the same click falls back to opening the profile in this tab, so a
// click always lands on the profile.
function InstagramLink({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const open = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    try {
      // No "noopener" feature here: browsers return null for a popup opened
      // with it, which would make a successful open look like a blocked one.
      const tab = window.open(INSTAGRAM, "_blank");
      if (tab) {
        tab.opener = null;
      } else {
        window.location.href = INSTAGRAM;
      }
    } catch {
      window.location.href = INSTAGRAM;
    }
  };

  return (
    <a
      href={INSTAGRAM}
      target="_blank"
      rel="noopener noreferrer"
      onClick={open}
      className={className}
    >
      {children}
    </a>
  );
}

const PAGE_TITLE = "Trips Decoded | Travel Explained by Pablo";
const PAGE_DESCRIPTION =
  "Understand the rules, systems and surprising stories behind airlines, airports and destinations with Pablo, creator of Trips Decoded.";

const NAV_LINKS = [
  { label: "The Decoded Approach", href: "#approach" },
  { label: "Watch", href: "#watch" },
  { label: "Destinations, decoded", href: "#articles" },
  { label: "About Pablo", href: "#about" },
  { label: "Collaborate", href: "#collaborate" },
];

const THEMES = [
  {
    icon: Plane,
    title: "Aviation, decoded",
    copy: "The logic behind airline routes, airports and the decisions that shape your journey.",
  },
  {
    icon: ScrollText,
    title: "Travel rules, decoded",
    copy: "Clear explanations of the rights, requirements and procedures travelers encounter.",
  },
  {
    icon: MapPin,
    title: "Destinations, decoded",
    copy: "The systems and local details that help you understand a place before you arrive.",
  },
];

// Editable showcase entries. Replace image, title and copy as real posts land;
// links point to the Instagram profile until post URLs are supplied.
const FEATURED = [
  {
    image: cardAviation,
    label: "Aviation, decoded",
    title: "Freedoms of the Air",
    copy: "How airlines can operate surprising routes beyond their home countries.",
  },
  {
    image: cardRules,
    label: "Travel rules, decoded",
    title: "Passenger Rights Explained",
    copy: "Making sense of the rules that matter when your journey changes.",
  },
  {
    image: cardSystems,
    label: "Travel Systems",
    title: "The Logic Behind Travel",
    copy: "Exploring the systems behind familiar travel experiences.",
  },
];

const FORMATS = [
  {
    title: "Educational content partnerships",
    copy: "Accessible explanations of travel products, services and experiences.",
  },
  {
    title: "Destination storytelling",
    copy: "Content that helps travelers understand what makes a place distinctive.",
  },
  {
    title: "Hosting and conversations",
    copy: "Opportunities to explore travel topics through interviews, events and discussions.",
  },
];

function Wordmark({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`inline-flex shrink-0 items-center ${className}`} aria-label="Trips Decoded, home">
      <img
        src={brandLogo}
        alt="Trips Decoded"
        width={940}
        height={150}
        className="h-7 w-auto sm:h-8"
      />
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 lg:px-8">
        <Wordmark />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#watch"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-cobalt"
          >
            Explore the content
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 pb-6 pt-2 lg:hidden" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-border/60 py-4 text-base"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#watch"
            onClick={() => setOpen(false)}
            className="mt-5 block rounded-full bg-primary px-5 py-3.5 text-center text-sm font-medium text-primary-foreground"
          >
            Explore the content
          </a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 rule-grid opacity-40" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="reveal max-w-3xl">
          <p className="eyebrow">Travel, explained by Pablo</p>
          <h1 className="mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
            Travel makes more sense when you know what's behind it.
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm Pablo, the creator of Trips Decoded. I explain the rules, systems and surprising
            details behind travel, so you can understand more and travel smarter.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <InstagramLink className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-cobalt">
              Watch Trips Decoded <ArrowUpRight className="h-4 w-4" />
            </InstagramLink>
            <a
              href="#collaborate"
              className="inline-flex items-center rounded-full border border-primary/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Work with me
            </a>
          </div>
          <p className="mt-10 max-w-md border-l-2 border-cobalt pl-4 font-display text-xl leading-snug">
            The parts of travel everyone experiences, but almost nobody understands.
          </p>
        </div>
      </div>
    </section>
  );
}

function Articles() {
  return (
    <section id="articles" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="eyebrow">Destinations, decoded</p>
        <h2 className="mt-5 text-4xl sm:text-5xl">Written stories</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {articles.map((a) => (
            <Link key={a.slug} to="/articles/$slug" params={{ slug: a.slug }} className="group block overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-card">
              <img src={a.cover} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">{a.publication} · {a.date}</p>
                <h3 className="mt-3 text-2xl group-hover:text-cobalt">{a.title}</h3>
                <p className="mt-3 text-muted-foreground">{a.dek}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">Read the article <ArrowUpRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">The approach, decoded</p>
          <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
            There's a story behind the way we travel.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            An unexpected airline route. A confusing airport procedure. A destination that became a
            global hub. Trips Decoded connects the details to the bigger picture.
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
          {THEMES.map((theme) => (
            <article key={theme.title} className="bg-card p-7 transition-colors hover:bg-secondary">
              <theme.icon className="h-6 w-6 text-cobalt" aria-hidden="true" />
              <h3 className="mt-5 text-2xl">{theme.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{theme.copy}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 font-display text-xl text-ink-soft">
          And sometimes, a little humor about the way we travel.
        </p>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="watch" className="border-b border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8 lg:py-28">
        <p className="eyebrow">Featured content</p>
        <h2 className="mt-5 max-w-xl text-4xl leading-tight sm:text-5xl">
          Start with something you didn't know.
        </h2>
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((item) => (
            <article
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-lift"
            >
              <img
                src={item.image}
                alt={`Illustration for ${item.title}`}
                loading="lazy"
                width={960}
                height={688}
                className="aspect-[3/2] w-full border-b border-border object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow">{item.label}</p>
                <h3 className="mt-3 text-2xl leading-snug">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.copy}
                </p>
                <InstagramLink className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cobalt">
                  Explore on Instagram
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </InstagramLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8 lg:py-28">
        <figure>
          <img
            src={pabloTravel}
            alt="Pablo standing on a rocky overlook above a lake at golden hour"
            loading="lazy"
            width={1614}
            height={1080}
            className="w-full rounded-2xl border border-border object-cover shadow-card"
          />
          <figcaption className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            Pablo, somewhere between trips
          </figcaption>
        </figure>
        <div>
          <p className="eyebrow">About Pablo</p>
          <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
            Meet the person behind Trips Decoded.
          </h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm Pablo. Trips Decoded is where I bring together my curiosity about
              travel, the industry behind it, and the details that make a journey interesting.
            </p>
            <p>
              Through explainers, practical content and personal observations, I make complicated
              travel topics easier to understand and give curious travelers a reason to look a
              little closer.
            </p>
          </div>
          <InstagramLink className="mt-9 inline-flex items-center gap-2 rounded-full border border-primary/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-cobalt hover:text-cobalt">
            Follow my next decode <ArrowUpRight className="h-4 w-4" />
          </InstagramLink>
        </div>
      </div>
    </section>
  );
}

function Collaborate() {
  return (
    <section id="collaborate" className="border-b border-border bg-secondary/60">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_0.8fr] lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <p className="eyebrow">Collaborate</p>
          <h2 className="mt-5 text-4xl leading-tight sm:text-5xl">
            Let's make travel easier to understand.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm interested in working with brands, destinations and organizations that have a useful
            travel story to tell.
          </p>
          <ul className="mt-12 space-y-8">
            {FORMATS.map((format, i) => (
              <li key={format.title} className="flex gap-5 border-t border-border pt-6">
                <span className="font-mono text-sm text-cobalt">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl leading-snug">{format.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {format.copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {/* Contact is by WhatsApp or Instagram message; there is no inquiry form. */}
        <aside className="h-fit rounded-2xl border border-border bg-card p-8 shadow-card lg:sticky lg:top-28">
          <h3 className="text-3xl leading-snug">Discuss a collaboration</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            For collaboration inquiries, send me a message on WhatsApp or Instagram.
          </p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-cobalt">
            <MessageCircle className="h-4 w-4" /> Message me on WhatsApp
          </a>
          <InstagramLink className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-cobalt hover:text-cobalt">
            Message me on Instagram <ArrowUpRight className="h-4 w-4" />
          </InstagramLink>
        </aside>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="border-b border-border">
      <div className="relative mx-auto max-w-4xl px-5 py-24 text-center lg:py-32">
        <h2 className="text-4xl leading-tight sm:text-6xl">
          Your next trip has more to it than you think.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Follow Trips Decoded for the explanations, practical details and unexpected stories behind
          travel.
        </p>
        <InstagramLink className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-cobalt">
          Follow @tripsdecoded <ArrowUpRight className="h-4 w-4" />
        </InstagramLink>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between lg:px-8">
      <div>
        <Wordmark />
        <p className="mt-2 text-sm text-muted-foreground">
          Travel explained by Pablo.
        </p>
      </div>
      <div className="text-sm sm:text-right">
        <InstagramLink className="text-cobalt hover:underline">
          Trips Decoded on Instagram
        </InstagramLink>
        <p className="mt-2">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-cobalt hover:underline">
            Message me on WhatsApp
          </a>
        </p>
        <p className="mt-2 text-muted-foreground">
          © {new Date().getFullYear()} Trips Decoded
        </p>
      </div>
    </footer>
  );
}

export function Index() {
  useEffect(() => { document.title = PAGE_TITLE; }, []);
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Approach />
        <TravelJournal />
        <Featured />
        <Articles />
        <About />
        <Collaborate />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
