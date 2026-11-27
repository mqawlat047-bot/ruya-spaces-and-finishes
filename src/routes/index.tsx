import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, MessageCircle, Menu, X, CheckCircle2, Sparkles } from "lucide-react";
import { ABOUT_PAIR, HERO_PAIR, PHONE, TEL, WHATSAPP, decorWorks, foam, gallery, paints, reasons, services } from "@/data/site";
import { Crossfade } from "@/components/Crossfade";

const TITLE = "الرؤية للديكورات والدهانات والتشطيب | خدمات ترميم وتصميم داخلي احترافية";
const DESC = "الرؤية للديكورات والدهانات والتشطيب بالدمام: ديكورات عصرية، دهانات داخلية وخارجية، تشطيب منازل وفلل، ترميم مباني وتصميم داخلي بإتقان. تواصل لطلب عرض أسعار.";
const SITE_URL = "https://ruya-spaces-and-finishes.lovable.app/";
const BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}#business`,
  name: "الرؤية للديكورات والدهانات والتشطيب",
  url: SITE_URL,
  description: DESC,
  telephone: "+966538462349",
  address: {
    "@type": "PostalAddress",
    addressLocality: "الدمام",
    addressRegion: "المنطقة الشرقية",
    addressCountry: "SA",
  },
  areaServed: [
    { "@type": "City", name: "الدمام" },
    { "@type": "AdministrativeArea", name: "المنطقة الشرقية" },
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+966538462349",
    contactType: "خدمة العملاء",
    availableLanguage: "ar",
    url: WHATSAPP,
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات الديكورات والدهانات والتشطيب والترميم",
    itemListElement: [...services, foam].map((service) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: service.title, description: service.desc },
    })),
  },
};

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    // Asset pointers resolve to relative URLs; hosting supplies the social preview image.
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "preload", as: "image", href: HERO_PAIR[0] },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(BUSINESS_SCHEMA) }],
  }),
  component: Index,
});

const nav = [
  ["الرئيسية", "#home"], ["خدماتنا", "#services"], ["من نحن", "#about"],
  ["معرض الأعمال", "#gallery"], ["الدهانات", "#paints"], ["الفوم الجدري", "#foam"], ["لماذا نحن", "#why"], ["تواصل معنا", "#contact"],
] as const;

const quoteLink = `${WHATSAPP}?text=${encodeURIComponent("السلام عليكم، أرغب في طلب عرض سعر من الرؤية للديكورات والدهانات والتشطيب")}`;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("is-visible"), io.unobserve(e.target))), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function GoldBtn({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center justify-center gap-2 rounded-md bg-gradient-gold px-7 py-3.5 font-bold text-gold-foreground shadow-elegant transition hover:-translate-y-0.5 hover:brightness-105">
      {children}
    </a>
  );
}

function Heading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="reveal mx-auto mb-12 max-w-2xl text-center">
      <span className="text-sm font-bold tracking-wide text-gold">{kicker}</span>
      <h2 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
      <div className="mx-auto mt-4 h-0.5 w-16 bg-gradient-gold" />
    </div>
  );
}

function Index() {
  useReveal();
  const [open, setOpen] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-forest-foreground/10 bg-forest/90 text-forest-foreground backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <a href="#home" className="font-display text-lg font-bold">الرؤية <span className="text-gold">للديكورات</span></a>
          <nav className="hidden gap-6 text-sm lg:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="transition hover:text-gold">{l}</a>)}
          </nav>
          <a href={TEL} className="hidden items-center gap-2 text-sm font-bold text-gold lg:flex"><Phone className="h-4 w-4" />{PHONE}</a>
          <button aria-label="القائمة" className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-forest-foreground/10 px-4 py-3 lg:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2.5 hover:text-gold">{l}</a>)}
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
          <Crossfade pair={HERO_PAIR} alt="ديكور داخلي فاخر من تنفيذ الرؤية" className="absolute inset-0 lg:hidden" eager interval={6000} />
          <div className="absolute inset-0 hidden bg-forest lg:block" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="container relative mx-auto px-4 pt-16 text-forest-foreground">
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_420px]">
            <div className="max-w-2xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-sm text-gold"><Sparkles className="h-4 w-4" />ديكورات • دهانات • تشطيب • ترميم</span>
              <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">الرؤية للديكورات <span className="text-gold">والدهانات والتشطيب</span></h1>
              <p className="mt-5 text-xl font-medium md:text-2xl">نحوّل المساحات إلى تحف فنية بلمسات عصرية وإتقان في التنفيذ.</p>
              <p className="mt-4 leading-relaxed text-forest-foreground/80">نقدم في الدمام والمنطقة الشرقية خدمات الديكورات، والدهانات الداخلية والخارجية، وتشطيب المنازل والفلل وترميم المباني بأفكار عصرية وتنفيذ احترافي، ونهتم بأدق التفاصيل لنمنح منزلك أو منشأتك مظهرًا أنيقًا وجودة تدوم.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <GoldBtn href={quoteLink} external>اطلب عرض سعر</GoldBtn>
                <a href="#gallery" className="inline-flex items-center rounded-md border border-forest-foreground/40 px-7 py-3.5 font-bold transition hover:border-gold hover:text-gold">شاهد أعمالنا</a>
              </div>
            </div>
            <Crossfade pair={HERO_PAIR} alt="من أعمال الرؤية للديكورات" className="hidden aspect-[3/4] rounded-2xl border border-gold/40 shadow-elegant lg:block" eager interval={6000} />
            </div>
          </div>
        </section>

        <section id="services" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="خدماتنا" title="خدمات الديكورات والدهانات والتشطيب" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <article key={s.title} className="reveal group overflow-hidden rounded-xl bg-card shadow-elegant">
                  <Crossfade pair={s.pair} alt={`${s.title} من أعمال الرؤية للديكورات والتشطيب`} className="aspect-[4/5]" offset={i * 700} />
                  <div className="border-t-2 border-gold p-6">
                    <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="bg-forest py-20 text-forest-foreground md:py-28">
          <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
            <div className="reveal relative">
              <Crossfade pair={ABOUT_PAIR} alt="من أعمال الرؤية في الديكور" className="aspect-[4/5] w-full rounded-xl" />
              <div className="absolute -bottom-5 -left-3 rounded-lg bg-gradient-gold px-6 py-4 font-bold text-gold-foreground shadow-elegant md:-left-6">جودة • دقة • جمال</div>
            </div>
            <div className="reveal">
              <span className="text-sm font-bold text-gold">من نحن</span>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">شريكك في صناعة المكان الأجمل</h2>
              <p className="mt-6 text-lg leading-loose text-forest-foreground/85">الرؤية للديكورات والدهانات والتشطيب، نعمل على تقديم حلول متكاملة في عالم الديكور والتشطيب، مع الاهتمام بالجودة والدقة والجمال في كل مشروع.</p>
              <div className="mt-8"><GoldBtn href="#contact">تواصل معنا</GoldBtn></div>
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="معرض الأعمال" title="من أعمالنا في تصاميم الديكورات" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {gallery.map((pair, i) => (
                <button key={pair[0]} onClick={() => setLightbox(pair[0])} aria-label="تكبير الصورة" className="reveal block overflow-hidden rounded-xl shadow-elegant">
                  <Crossfade pair={pair} alt={`أعمال الديكورات الداخلية وتكسية الجدران من الرؤية — المجموعة ${i + 1}`} className="aspect-[3/4]" offset={i * 900} />
                </button>
              ))}
            </div>
          </div>
          {lightbox !== null && (
            <div role="dialog" className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4" onClick={() => setLightbox(null)}>
              <button aria-label="إغلاق" className="absolute left-4 top-4 text-forest-foreground"><X className="h-8 w-8" /></button>
              <figure className="max-w-5xl animate-fade-up">
                <img src={lightbox} alt="من أعمالنا في تصاميم الديكورات" className="max-h-[85vh] rounded-lg object-contain" />
              </figure>
            </div>
          )}
        </section>

        <section id="paints" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="تشطيبات عصرية" title="الدهانات" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paints.map((s, i) => (
                <article key={s.title} className="reveal group overflow-hidden rounded-xl bg-card shadow-elegant">
                  <Crossfade pair={s.pair} alt={`${s.title} للجدران والأسقف من أعمال الرؤية`} className="aspect-[3/4]" offset={i * 700} />
                  <div className="border-t-2 border-gold p-6">
                    <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="decor-works" className="bg-secondary py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="أعمال حقيقية" title="خدماتنا في الدهانات والديكور" />
            <div className="grid gap-6 sm:grid-cols-2">
              {decorWorks.map((s, i) => (
                <article key={s.title} className="reveal group overflow-hidden rounded-xl bg-card shadow-elegant">
                  <Crossfade pair={s.pair} alt={`${s.title} بتشطيبات وإضاءة ديكورية من أعمال الرؤية`} className="aspect-[3/4]" offset={i * 700} />
                  <div className="border-t-2 border-gold p-6">
                    <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{s.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="foam" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="ديكورات جدارية بارزة" title="الفوم الجدري" />
            <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2">
              <div className="reveal overflow-hidden rounded-xl shadow-elegant ring-1 ring-gold/40">
                <Crossfade pair={foam.pair} alt={foam.title} className="aspect-[3/4]" />
              </div>
              <div className="reveal">
                <h3 className="text-2xl font-bold text-primary md:text-3xl">{foam.title}</h3>
                <div className="mt-4 h-0.5 w-16 bg-gradient-gold" />
                <p className="mt-6 text-lg leading-loose text-muted-foreground">{foam.desc}</p>
                <div className="mt-8"><GoldBtn href={quoteLink} external>اطلب عرض سعر</GoldBtn></div>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="bg-secondary py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="لماذا تختارنا؟" title="التميز في كل تفصيلة" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {reasons.map((r, i) => (
                <div key={r} className="reveal rounded-xl border-t-2 border-gold bg-card p-6 text-center shadow-elegant" style={{ transitionDelay: `${i * 80}ms` }}>
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold" />
                  <h3 className="mt-4 text-lg font-bold text-primary">{r}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="reveal mx-auto max-w-3xl rounded-2xl bg-forest p-8 text-center text-forest-foreground shadow-elegant md:p-14">
              <span className="text-sm font-bold text-gold">تواصل معنا</span>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">ابدأ مشروعك معنا اليوم</h2>
              <p className="mt-4 text-forest-foreground/80">اتصل بنا أو راسلنا على واتساب للحصول على استشارة وعرض سعر مناسب.</p>
              <a href={TEL} dir="ltr" className="mt-6 block font-display text-4xl font-bold text-gold">{PHONE}</a>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <GoldBtn href={WHATSAPP} external><MessageCircle className="h-5 w-5" />تواصل عبر واتساب</GoldBtn>
                <a href={TEL} className="inline-flex items-center justify-center gap-2 rounded-md border border-forest-foreground/40 px-7 py-3.5 font-bold transition hover:border-gold hover:text-gold"><Phone className="h-5 w-5" />اتصال مباشر</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-forest py-8 text-center text-sm text-forest-foreground/80">
        <p className="font-display text-base font-bold text-forest-foreground">الرؤية للديكورات والدهانات والتشطيب</p>
        <p className="mt-1">جميع الحقوق محفوظة © {new Date().getFullYear()}</p>
      </footer>

      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="واتساب"
        className="fixed bottom-5 left-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-gold text-gold-foreground shadow-elegant transition hover:scale-110">
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
