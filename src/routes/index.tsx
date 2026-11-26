import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Phone, MessageCircle, Menu, X, CheckCircle2, Sparkles } from "lucide-react";
import { HERO_IMAGE, PHONE, TEL, WHATSAPP, categories, gallery, reasons, services, type Category } from "@/data/site";

const TITLE = "الرؤية للديكورات والدهانات والتشطيب | ديكور ودهانات وتشطيب وترميم";
const DESC = "شركة الرؤية للديكورات والدهانات والتشطيب: ديكورات داخلية وخارجية، دهانات حديثة، تشطيب شقق وفلل، ترميم وصيانة. اطلب عرض سعر الآن.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "ديكورات, دهانات, تشطيب, ترميم, تشطيب فلل, ديكور داخلي, السعودية" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: HERO_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: HERO_IMAGE },
    ],
    links: [{ rel: "preload", as: "image", href: HERO_IMAGE }],
  }),
  component: Index,
});

const nav = [
  ["الرئيسية", "#home"], ["خدماتنا", "#services"], ["من نحن", "#about"],
  ["معرض الأعمال", "#gallery"], ["لماذا نحن", "#why"], ["تواصل معنا", "#contact"],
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
  const [cat, setCat] = useState<Category | "الكل">("الكل");
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = cat === "الكل" ? gallery : gallery.filter((g) => g.category === cat);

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
          <img src={HERO_IMAGE} alt="ديكور داخلي فاخر من تنفيذ الرؤية" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-hero" />
          <div className="container relative mx-auto px-4 pt-16 text-forest-foreground">
            <div className="max-w-2xl animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-sm text-gold"><Sparkles className="h-4 w-4" />ديكورات • دهانات • تشطيب • ترميم</span>
              <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">الرؤية للديكورات <span className="text-gold">والدهانات والتشطيب</span></h1>
              <p className="mt-5 text-xl font-medium md:text-2xl">نحوّل المساحات إلى تحف فنية بلمسات عصرية وإتقان في التنفيذ.</p>
              <p className="mt-4 leading-relaxed text-forest-foreground/80">نقدم خدمات الديكورات والدهانات والتشطيبات والترميم بأفكار عصرية وتنفيذ احترافي، ونهتم بأدق التفاصيل لنمنح منزلك أو منشأتك مظهرًا أنيقًا وجودة تدوم.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <GoldBtn href={quoteLink} external>اطلب عرض سعر</GoldBtn>
                <a href="#gallery" className="inline-flex items-center rounded-md border border-forest-foreground/40 px-7 py-3.5 font-bold transition hover:border-gold hover:text-gold">شاهد أعمالنا</a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <Heading kicker="خدماتنا" title="حلول متكاملة لكل مساحة" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <article key={s.title} className="reveal group overflow-hidden rounded-xl bg-card shadow-elegant">
                  <div className="aspect-[4/3] overflow-hidden"><img src={s.src} alt={s.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" /></div>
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
              <img src={services[4]!.src.replace("w=800", "w=1000")} alt="تنفيذ جدران عصرية" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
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
            <Heading kicker="معرض الأعمال" title="مشاريع نفخر بها" />
            <div className="reveal mb-10 flex flex-wrap justify-center gap-2">
              {(["الكل", ...categories] as const).map((c) => (
                <button key={c} onClick={() => setCat(c)}
                  className={`rounded-full border px-5 py-2 text-sm font-bold transition ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-gold hover:text-gold"}`}>{c}</button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-4">
              {items.map((g) => (
                <button key={g.src + g.title} onClick={() => setLightbox(gallery.indexOf(g))} className="group relative aspect-square overflow-hidden rounded-lg animate-fade-up">
                  <img src={g.src.replace("w=1200", "w=600")} alt={g.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-forest/85 to-transparent p-3 text-right text-forest-foreground opacity-90">
                    <span className="text-xs text-gold">{g.category}</span>
                    <span className="text-sm font-bold">{g.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
          {lightbox !== null && (
            <div role="dialog" className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4" onClick={() => setLightbox(null)}>
              <button aria-label="إغلاق" className="absolute left-4 top-4 text-forest-foreground"><X className="h-8 w-8" /></button>
              <figure className="max-w-5xl animate-fade-up">
                <img src={gallery[lightbox]!.src} alt={gallery[lightbox]!.title} className="max-h-[80vh] rounded-lg object-contain" />
                <figcaption className="mt-3 text-center text-forest-foreground">{gallery[lightbox]!.title}</figcaption>
              </figure>
            </div>
          )}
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
