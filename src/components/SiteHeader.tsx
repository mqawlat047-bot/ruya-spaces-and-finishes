import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, TEL } from "@/data/site";

const sections = [
  ["الرئيسية", "home"], ["خدماتنا", "services"], ["من نحن", "about"],
  ["معرض الأعمال", "gallery"], ["الدهانات", "paints"], ["الفوم الجدري", "foam"],
  ["لماذا نحن", "why"], ["تواصل معنا", "contact"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.href]);
  const links = sections.map(([label, hash]) => (
    <Link key={hash} to="/" hash={hash} onClick={() => setOpen(false)} className="py-2 transition hover:text-gold">{label}</Link>
  ));
  const guide = <Link to="/guide" onClick={() => setOpen(false)} activeProps={{ className: "text-gold" }} className="py-2 transition hover:text-gold">دليل التشطيب والديكور</Link>;
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-forest-foreground/10 bg-forest/90 text-forest-foreground backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link to="/" className="shrink-0 font-display text-lg font-bold">الرؤية <span className="text-gold">للديكورات</span></Link>
        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-4 text-sm 2xl:flex">{links}{guide}</nav>
        <div className="flex items-center gap-3">
          <a href={TEL} className="hidden items-center gap-2 text-sm font-bold text-gold md:flex"><Phone className="h-4 w-4" /><span dir="ltr">{PHONE}</span></a>
          <Button variant="ghost" size="icon" aria-label="القائمة" aria-expanded={open} aria-controls="mobile-navigation" className="hover:bg-forest-foreground/10 hover:text-gold 2xl:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="قائمة الموقع" className="flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto border-t border-forest-foreground/10 px-4 py-3 2xl:hidden">{links}{guide}</nav>}
    </header>
  );
}