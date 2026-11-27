import { useEffect, useState } from "react";

/** صورتان تتبدلان بتلاشٍ ناعم، تُعرض كاملة دون قص مع خلفية ضبابية من نفس الصورة. */
export function Crossfade({ pair, alt, className = "", interval = 5000, offset = 0, eager = false }:
  { pair: [string, string]; alt: string; className?: string; interval?: number; offset?: number; eager?: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    let id: ReturnType<typeof setInterval>;
    const t = setTimeout(() => { id = setInterval(() => setI((v) => 1 - v), interval); }, offset);
    return () => { clearTimeout(t); clearInterval(id); };
  }, [interval, offset]);
  return (
    <div className={`relative overflow-hidden bg-forest ${className}`}>
      {pair.map((src, k) => (
        <div key={src + k} className="absolute inset-0 transition-opacity duration-[2000ms] ease-in-out" style={{ opacity: i === k ? 1 : 0 }} aria-hidden={i !== k}>
          <img src={src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-2xl" loading={eager ? "eager" : "lazy"} decoding="async" />
          <img src={src} alt={alt} className="relative h-full w-full object-contain" loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager && k === 0 ? "high" : "auto"} />
        </div>
      ))}
    </div>
  );
}
