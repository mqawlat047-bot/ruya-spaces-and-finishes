import { createFileRoute, Link } from "@tanstack/react-router";
import { articles } from "@/data/content";

const title = "دليل التشطيب والديكور | الرؤية للديكورات والدهانات والتشطيب";
const description = "دليل الرؤية لتشطيب المنازل واختيار ألوان الدهانات والديكورات لعام 2026 وترميم المباني القديمة في الدمام والمنطقة الشرقية، بخطوات عملية لتجنب الأخطاء.";
const url = "https://ruya-spaces-and-finishes.lovable.app/guide";

export const Route = createFileRoute("/guide")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: Guide,
});

function Guide() {
  return (
    <main className="min-h-screen">
      <header className="bg-forest px-4 py-16 text-forest-foreground">
        <div className="mx-auto max-w-4xl">
          <Link to="/" className="text-gold hover:underline">الرؤية للديكورات والدهانات والتشطيب</Link>
          <h1 className="mt-6 text-3xl font-bold md:text-5xl">دليل التشطيب والديكور</h1>
          <p className="mt-5 text-lg leading-loose">تشطيب مدروس، ألوان متناغمة، وترميم يبدأ بمعالجة السبب.</p>
          <nav aria-label="مقالات الدليل" className="mt-8 space-y-3">
            {articles.map((article) => <a key={article.id} href={`#${article.id}`} className="block text-gold hover:underline">{article.title}</a>)}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-4">
        {articles.map((article) => (
          <article key={article.id} id={article.id} className="scroll-mt-20 border-b border-border py-16">
            <p className="text-sm font-bold text-primary">{article.category}</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed md:text-3xl">{article.title}</h2>
            <p className="mt-6 text-lg leading-loose text-muted-foreground">{article.intro}</p>
            {article.sections.map((section) => (
              <section key={section.title} className="mt-8">
                <h3 className="text-xl font-bold text-primary">{section.title}</h3>
                <p className="mt-3 text-lg leading-loose text-muted-foreground">{section.text}</p>
              </section>
            ))}
          </article>
        ))}
        <div className="py-10"><Link to="/" className="font-bold text-primary hover:underline">العودة إلى الرؤية للديكورات</Link></div>
      </div>
    </main>
  );
}