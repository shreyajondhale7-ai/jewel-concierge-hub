import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Sparkles,
  Truck,
  Send,
  Star,
  Gem,
  Wallet,
  Heart,
  Award,
  Zap,
  Smile,
  MapPin,
  Mail,
  Instagram,
  Linkedin,
  Youtube,
  ArrowRight,
  Infinity as InfinityIcon,
} from "lucide-react";

import heroImg from "@/assets/hero-jewelry.jpg";
import aboutImg from "@/assets/about.jpg";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BEAUTIFUL — Elite Elegance. Pocket-Friendly Prices." },
      {
        name: "description",
        content:
          "Premium, anti-tarnish jewelry for corporate confidence and life's milestones. Order seamlessly via Telegram.",
      },
      { property: "og:title", content: "BEAUTIFUL — Modern Everyday Elegance" },
      { property: "og:description", content: "Hypoallergenic, anti-tarnish jewelry. Pan-India shipping." },
      { property: "og:image", content: heroImg },
      { property: "twitter:image", content: heroImg },
    ],
  }),
  component: LandingPage,
});

const TELEGRAM_URL = "https://t.me/BeautifuljwelleryBot";

/* ---------- Reusable bits ---------- */

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={shown ? "animate-float-up" : "opacity-0"}
    >
      {children}
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/60">
        <InfinityIcon className="h-5 w-5 text-gold" strokeWidth={1.4} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-serif text-xl tracking-[0.25em] text-ivory">BEAUTIFUL</span>
        <span className="mt-1 text-[10px] tracking-[0.45em] text-gold/80">EST · MMXXIV</span>
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-emerald-night text-ivory">
      <Nav />
      <Hero />
      <TrustBar />
      <About />
      <Products />
      <WhyUs />
      <PromoBanner />
      <Testimonials />
      <TelegramCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}

/* ---------- Nav ---------- */

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="container-luxe flex items-center justify-between py-5">
        <Logo />
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.25em] text-ivory/80 md:flex">
          <a href="#about" className="hover:text-gold">About</a>
          <a href="#products" className="hover:text-gold">Collection</a>
          <a href="#why" className="hover:text-gold">Why Us</a>
          <a href="#order" className="hover:text-gold">Order</a>
        </nav>
        <a href="#order" className="btn-outline-gold btn-outline-gold-hover hidden sm:inline-flex">
          Order Now
        </a>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Featured media (image placeholder for promo video loop) */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="BEAUTIFUL pearl and gold jewelry on emerald velvet"
          width={1920}
          height={1280}
          className="h-full w-full animate-ken-burns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-night/85 via-emerald-night/60 to-emerald-night" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(9,58,47,0.7)_70%)]" />
      </div>

      <div className="container-luxe relative z-10 pt-28 pb-16 text-center">
        <Reveal>
          <div className="mx-auto mb-6 flex items-center justify-center gap-3">
            <span className="hairline" />
            <span className="text-[11px] uppercase tracking-[0.45em] text-gold">
              Affordable Luxury · Pan-India
            </span>
            <span className="hairline" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mx-auto max-w-4xl font-serif text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] font-medium text-ivory">
            Elite Elegance.
            <br />
            <span className="text-gold-gradient italic">Pocket-Friendly</span> Prices.
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mx-auto mt-7 max-w-2xl text-base text-ivory/75 sm:text-lg">
            Premium, anti-tarnish jewelry engineered for corporate confidence,
            everyday presence, and life's unforgettable milestones.
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a href="#order" className="btn-gold btn-gold-hover">
              Order Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#products" className="btn-outline-gold btn-outline-gold-hover">
              Explore Collection
            </a>
          </div>
        </Reveal>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-ivory/50">
        Scroll
      </div>
    </section>
  );
}

/* ---------- Trust Bar ---------- */

function TrustBar() {
  const items = [
    { icon: ShieldCheck, label: "Hypoallergenic Metals" },
    { icon: Sparkles, label: "Anti-Tarnish Guarantee" },
    { icon: Truck, label: "Pan-India Shipping" },
  ];
  return (
    <div className="border-y border-gold/15 bg-emerald-deep/40 backdrop-blur">
      <div className="container-luxe grid grid-cols-1 gap-6 py-6 sm:grid-cols-3">
        {items.map((it) => (
          <div key={it.label} className="flex items-center justify-center gap-3 text-center">
            <it.icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} />
            <span className="text-xs uppercase tracking-[0.25em] text-ivory/85">{it.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- About ---------- */

function About() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Boardroom Armor",
      body: "Clean minimalist styles for real presence and instant workplace status.",
    },
    {
      icon: Wallet,
      title: "Financial Sanity",
      body: "Radical value with zero legacy brand markups or hidden costs.",
    },
    {
      icon: Heart,
      title: "The Memory Anchor",
      body: "Timeless pieces to honor wins, promotions, and self-made milestones.",
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container-luxe grid items-center gap-16 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] border border-gold/30" />
            <img
              src={aboutImg}
              alt="Corporate woman wearing BEAUTIFUL pearl necklace"
              width={1200}
              height={1400}
              loading="lazy"
              className="h-[520px] w-full rounded-[1.75rem] object-cover shadow-[var(--shadow-luxe)]"
            />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-gold/40 bg-emerald-night/90 px-6 py-4 text-center backdrop-blur md:block">
              <div className="font-serif text-3xl text-gold">10K+</div>
              <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ivory/70">Confident Wearers</div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="text-[11px] uppercase tracking-[0.45em] text-gold">Our Story</span>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory md:text-5xl">
              Between legacy markups <br />
              <span className="italic text-gold-gradient">and imitation regrets.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75">
              BEAUTIFUL was built to close the gap between hyper-expensive heritage
              houses and cheap accessories that turn green in a week. We craft
              hypoallergenic, anti-tarnish pieces that look — and feel — like
              heirlooms, at prices that respect your paycheck.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="group flex items-start gap-5 rounded-2xl border border-gold/15 bg-card/40 p-5 transition-all hover:border-gold/50 hover:bg-card/70">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/40 bg-emerald-deep/60">
                    <p.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl text-ivory">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivory/70">{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Products ---------- */

type Product = {
  img: string;
  title: string;
  category: string;
  price: string;
  strike: string;
  bullets: string[];
};

const PRODUCTS: Product[] = [
  {
    img: product1,
    title: "The Corporate Capsule",
    category: "Pearl & Gold Pendant",
    price: "₹1,499",
    strike: "₹3,299",
    bullets: ["Sweat-resistant brass base", "Skin-safe / hypoallergenic"],
  },
  {
    img: product2,
    title: "Milestone Hoops",
    category: "Pearl Detail Earrings",
    price: "₹1,199",
    strike: "₹2,499",
    bullets: ["Anti-tarnish gold finish", "Featherweight everyday wear"],
  },
  {
    img: product3,
    title: "Statement Curb",
    category: "Bold Gold Chain",
    price: "₹1,899",
    strike: "₹3,999",
    bullets: ["18K gold-plated brass", "Boardroom-ready presence"],
  },
  {
    img: product4,
    title: "The Founder's Chain",
    category: "Minimalist Masculine",
    price: "₹1,699",
    strike: "₹3,499",
    bullets: ["Lightweight all-day comfort", "Sweat & shower safe"],
  },
];

function Products() {
  return (
    <section id="products" className="relative bg-gradient-to-b from-emerald-night via-emerald-deep/40 to-emerald-night py-24 md:py-32">
      <div className="container-luxe">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] uppercase tracking-[0.45em] text-gold">The Collection</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Crafted to be <span className="italic text-gold-gradient">worn daily.</span>
            </h2>
            <p className="mt-5 text-ivory/70">
              Curated capsules and milestone bundles — engineered for real life, priced for real people.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 md:gap-8 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/15 bg-card/40 transition-all hover:-translate-y-1 hover:border-gold/50 hover:shadow-[var(--shadow-luxe)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={900}
                    height={1100}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-gold/40 bg-emerald-night/70 px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-gold backdrop-blur">
                    Bestseller
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold/80">{p.category}</div>
                  <h3 className="mt-2 font-serif text-lg leading-tight text-ivory md:text-xl">{p.title}</h3>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-serif text-2xl text-gold">{p.price}</span>
                    <span className="text-sm text-ivory/50 line-through">{p.strike}</span>
                  </div>

                  <ul className="mt-4 space-y-1.5">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-ivory/70">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-gold/50 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] text-gold transition-all hover:bg-gold hover:text-emerald-night"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Order via Telegram
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Us ---------- */

function WhyUs() {
  const items = [
    { icon: Gem, title: "Quality Products", body: "Anti-tarnish, sweat-resistant metals built for real, everyday wear." },
    { icon: Award, title: "Trusted Service", body: "Premium VIP lounge treatment for every single customer inquiry." },
    { icon: Zap, title: "Fast Response", body: "Instant verification and rapid processing times." },
    { icon: Smile, title: "Customer Satisfaction", body: "Seamless, zero-friction replacement for manufacturing defects." },
    { icon: MapPin, title: "Local Heritage", body: "Proudly pan-regional — bridging Indian heritage with global design." },
  ];
  return (
    <section id="why" className="relative py-24 md:py-32">
      <div className="container-luxe">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] uppercase tracking-[0.45em] text-gold">The Trust Moat</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Five reasons we earn the <span className="italic text-gold-gradient">repeat order.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 90}>
              <div className="group h-full rounded-2xl border border-gold/15 bg-card/30 p-6 transition-all hover:-translate-y-1 hover:border-gold/50 hover:bg-card/60">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-gold/40">
                  <it.icon className="h-5 w-5 text-gold" strokeWidth={1.4} />
                </div>
                <h3 className="mt-5 font-serif text-lg text-ivory">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Promo Banner ---------- */

function PromoBanner() {
  return (
    <section className="relative overflow-hidden bg-emerald-night py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_50%,_oklch(0.32_0.06_162)_0%,_transparent_60%),radial-gradient(circle_at_80%_50%,_oklch(0.35_0.08_82_/_0.25)_0%,_transparent_60%)]" />
      <div className="container-luxe">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/40 bg-gradient-to-br from-emerald-deep via-emerald-night to-emerald-deep p-10 text-center md:p-16">
            <Sparkles className="mx-auto mb-5 h-7 w-7 text-gold" strokeWidth={1.4} />
            <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-ivory md:text-5xl">
              Unlock Your <span className="italic text-gold-gradient">Milestone Reward.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-ivory/75">
              The definitive premium aesthetic — without the legacy markup. Explore our curated{" "}
              <span className="text-gold">Payday Self-Gift Guide: Premium Styles Under ₹1,999.</span>
            </p>
            <a href="#order" className="btn-gold btn-gold-hover mt-8">
              Claim Your Reward <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */

function Testimonials() {
  const reviews = [
    {
      quote:
        "Finally, jewelry that doesn't turn green after a week of office stress. Looks incredibly expensive.",
      name: "Anchal M.",
      role: "Corporate Lead, Mumbai",
    },
    {
      quote:
        "Bought the masculine minimalist chain for a presentation. Immediate confidence boost.",
      name: "Rohan K.",
      role: "Tech Founder, Bengaluru",
    },
    {
      quote:
        "Gifted myself the pearl pendant after my promotion. It feels like an heirloom — at a sane price.",
      name: "Priya S.",
      role: "Senior Analyst, Delhi",
    },
    {
      quote:
        "The hoops are so lightweight I forget I'm wearing them — and the compliments keep coming at client dinners.",
      name: "Neha R.",
      role: "Marketing Director, Hyderabad",
    },
    {
      quote:
        "Ordered for my sister's engagement. The packaging and finish felt like a luxury house — but the bill didn't.",
      name: "Arjun P.",
      role: "Consultant, Pune",
    },
    {
      quote:
        "As a Chennai bride-to-be, I wanted something elegant but not overpriced. This was the perfect trousseau addition.",
      name: "Kavita T.",
      role: "Entrepreneur, Chennai",
    },
  ];
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-luxe">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-[11px] uppercase tracking-[0.45em] text-gold">In Their Words</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Worn by the <span className="italic text-gold-gradient">quietly ambitious.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-gold/20 bg-card/40 p-7 transition-all hover:border-gold/50">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-lg italic leading-snug text-ivory/90">
                  "{r.quote}"
                </blockquote>
                <figcaption className="mt-6 border-t border-gold/15 pt-4">
                  <div className="font-medium text-ivory">{r.name}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-gold/80">{r.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Telegram CTA ---------- */

function TelegramCTA() {
  return (
    <section id="order" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="container-luxe">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border-2 border-gold/60 bg-gradient-to-br from-emerald-deep to-emerald-night p-10 text-center shadow-[var(--shadow-luxe)] md:p-16">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_oklch(0.32_0.06_162)_0%,_transparent_70%)]" />
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/50 bg-emerald-night">
              <Send className="h-7 w-7 text-gold" strokeWidth={1.4} />
            </div>
            <h2 className="mt-6 font-serif text-3xl md:text-5xl">
              Ready to Own Your <span className="italic text-gold-gradient">Moment?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-ivory/75">
              Skip the shopping cart friction. Connect directly with our concierge
              bot to place your order seamlessly in seconds.
            </p>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="btn-gold btn-gold-hover mt-9 !px-10 !py-5 !text-sm"
            >
              <Send className="h-4 w-4" /> Order Now
            </a>
            <p className="mt-5 text-[11px] uppercase tracking-[0.35em] text-ivory/50">
              Avg. response time · under 3 minutes
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-emerald-night/80 pt-20 pb-10">
      <div className="container-luxe grid gap-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            Affordable luxury jewelry built for boardrooms, milestones, and everyday wear.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold/80" />
              hello@beautiful.co
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold/80" />
              Pan-Regional · India
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] text-gold">Follow</h4>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={TELEGRAM_URL} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold">
                <Send className="h-4 w-4" /> Telegram Concierge
              </a>
            </li>
            <li>
              <a href="#" className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </li>
            <li>
              <a href="#" className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </li>
            <li>
              <a href="#" className="inline-flex items-center gap-2 text-ivory/70 hover:text-gold">
                <Youtube className="h-4 w-4" /> YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-luxe mt-16 flex flex-col items-center justify-between gap-3 border-t border-gold/10 pt-6 text-center text-xs text-ivory/50 sm:flex-row sm:text-left">
        <span>© BEAUTIFUL. Modern Everyday Elegance.</span>
        <span className="tracking-[0.3em] uppercase">Crafted in India · Worn worldwide</span>
      </div>
    </footer>
  );
}

/* ---------- Sticky Mobile CTA ---------- */

function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-emerald-night/95 p-3 backdrop-blur md:hidden">
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noreferrer noopener"
        className="btn-gold btn-gold-hover w-full"
      >
        <Send className="h-4 w-4" /> Order Now via Telegram
      </a>
    </div>
  );
}
