import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { MoveRight, Check, ArrowLeft } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { serviceBySlug, services } from "@/data/services";
import SiteNav from "@/components/SiteNav";

import room1 from "@assets/f43dac62-3925-4974-b1ea-d5f8fd2a8b99_1781892830958.jpeg";
import room2 from "@assets/d797dd24-e2cd-48f7-8ce9-9b2ac480ee76_1781892830957.jpeg";
import bar from "@assets/3070af67-3d6b-4e84-a291-7a9500d04fc6_1781892830957.jpeg";
import dining1 from "@assets/62d96262-8500-4379-9171-c2f0f8e037d2_1781892830957.jpeg";
import dining2 from "@assets/6b8e1801-6fe4-42c3-b0c6-f8d8c4161f64_1781892830958.jpeg";
import brandBrochure from "@assets/66282aae-7fb2-4cd7-9dc4-fb11e3080867_1781892830957.jpeg";
import brochureWhite from "@assets/f8f690cf-5cf6-45ba-b724-9557c6462fe8_1781892830957.jpeg";
import brochureDark from "@assets/01aa74f4-48cf-4be0-9b2c-ad6ccb708b2b_1781892830958.jpeg";
import brochureFold from "@assets/02f83e45-d48a-4b89-9be6-7899e720c2c0_1781892830958.jpeg";

const CRIMSON = "#660C0D";
const ALABASTER = "#EFEBE1";
const TAUPE = "#B18E6B";
const DARK_VANILLA = "#D3BDA9";
const EERIE = "#151B1E";
const EERIE_DEEP = "#0A0D0F";
const DARK_SURFACE = "#1C2124";

const heroImages: Record<string, string> = {
  room1,
  room2,
  bar,
  dining1,
  dining2,
  brandBrochure,
};

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

const accentImages = [brochureWhite, brochureDark, brochureFold];

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:slug");
  const { lang, dark } = useSite();
  const slug = params?.slug ?? "";
  const service = serviceBySlug(slug);

  const bg = dark ? EERIE : ALABASTER;
  const fg = dark ? ALABASTER : EERIE;
  const bgDark = dark ? EERIE_DEEP : EERIE;
  const bgAlt = dark ? DARK_SURFACE : DARK_VANILLA;
  const mutedFg = dark ? `${ALABASTER}72` : `${EERIE}80`;
  const font = "'Amiri', Georgia, serif";
  const isAr = lang === "ar";

  if (!service) {
    return (
      <div style={{ background: bg, color: fg, fontFamily: font, minHeight: "100vh" }} className="flex items-center justify-center">
        <SiteNav />
        <div className="text-center">
          <p className="text-2xl mb-6">Service not found.</p>
          <Link href="/" className="underline" style={{ color: TAUPE }}>Return home</Link>
        </div>
      </div>
    );
  }

  const c = service[lang];
  const heroImg = heroImages[service.heroImage] ?? room1;
  const currentIndex = services.findIndex(s => s.slug === slug);
  const prevService = currentIndex > 0 ? services[currentIndex - 1] : null;
  const nextService = currentIndex < services.length - 1 ? services[currentIndex + 1] : null;
  const accentImg = accentImages[currentIndex % accentImages.length];

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      style={{ background: bg, color: fg, fontFamily: font, transition: "background 0.4s, color 0.4s" }}
      className="min-h-screen overflow-hidden"
    >
      <SiteNav />

      {/* ── Hero ── */}
      <section className="relative h-[75vh] w-full flex items-end" style={{ background: bgDark }}>
        <div className="absolute inset-0">
          <img src={heroImg} alt={c.title} className="w-full h-full object-cover" style={{ opacity: 0.6 }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${bgDark} 0%, rgba(0,0,0,0.3) 60%, transparent 100%)` }} />
        </div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-14 pb-14 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] mb-8 hover:opacity-60 transition-opacity"
              style={{ color: TAUPE }}
            >
              {isAr ? (
                <><MoveRight size={13} className="rotate-180" />{lang === "ar" ? "العودة إلى الخدمات" : "Back to Services"}</>
              ) : (
                <><ArrowLeft size={13} />Back to Services</>
              )}
            </Link>
            <p className="text-xs uppercase tracking-[0.22em] mb-4" style={{ color: TAUPE }}>
              {isAr ? "خدماتنا" : "Our Services"}
            </p>
            <h1
              className="text-4xl md:text-6xl lg:text-7xl leading-tight"
              style={{ color: ALABASTER }}
            >
              {c.title}
            </h1>
            <p className="text-lg md:text-xl mt-4" style={{ color: `${ALABASTER}80` }}>
              {c.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Overview ── */}
      <section className="py-24 md:py-36 px-6 md:px-14 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-start">
          <FadeIn className="md:col-span-7">
            <div className="w-12 h-px mb-8" style={{ background: CRIMSON }} />
            <p className="text-xl md:text-2xl leading-relaxed" style={{ color: mutedFg }}>
              {c.overview}
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="md:col-span-5">
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={accentImg}
                alt="Harmonia service visual"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                style={{ filter: dark ? "brightness(0.85)" : "none" }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Detailed Sections ── */}
      <section style={{ background: bgDark, transition: "background 0.4s" }} className="py-24 md:py-36 px-6 md:px-14">
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn>
            <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>
              {isAr ? "نطاق العمل" : "Scope of Work"}
            </p>
            <div className="w-12 h-px mb-12" style={{ background: `${ALABASTER}35` }} />
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-14">
            {c.sections.map((section, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="pt-6" style={{ borderTop: `1px solid ${ALABASTER}18` }}>
                  <span className="text-xs tracking-[0.2em] mb-4 block" style={{ color: TAUPE }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-2xl md:text-3xl mb-4" style={{ color: ALABASTER }}>
                    {section.heading}
                  </h3>
                  <p className="text-base md:text-lg leading-relaxed" style={{ color: `${ALABASTER}80` }}>
                    {section.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Deliverables ── */}
      <section
        className="py-24 md:py-36 px-6 md:px-14"
        style={{ background: bgAlt, transition: "background 0.4s" }}
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
          <FadeIn>
            <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-4" style={{ color: dark ? TAUPE : CRIMSON }}>
              {isAr ? "المخرجات" : "Deliverables"}
            </p>
            <div className="w-12 h-px mb-8" style={{ background: dark ? `${ALABASTER}35` : CRIMSON }} />
            <h2
              className="text-4xl md:text-5xl leading-[1.12] mb-10"
              style={{ color: dark ? ALABASTER : EERIE }}
            >
              {isAr ? "ما الذي تحصل عليه" : "What you receive"}
            </h2>
            <ul className="space-y-4">
              {c.deliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <Check
                    size={17}
                    className="mt-1 shrink-0"
                    style={{ color: CRIMSON }}
                  />
                  <span className="text-base md:text-lg leading-relaxed" style={{ color: dark ? `${ALABASTER}88` : `${EERIE}99` }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={heroImg}
                alt={c.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                style={{ filter: dark ? "brightness(0.85) saturate(0.9)" : "none" }}
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <div
        className="py-24 px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-12"
        style={{ background: CRIMSON }}
      >
        <div className="max-w-2xl">
          <h2
            className="text-3xl md:text-4xl leading-tight"
            style={{ color: ALABASTER }}
          >
            {isAr ? "هل أنت مستعد لبدء مشروعك؟" : "Ready to start your project?"}
          </h2>
          <p className="mt-3 text-sm" style={{ color: `${ALABASTER}80` }}>
            {isAr
              ? "تواصل مع فريقنا لمناقشة احتياجاتك."
              : "Get in touch with our team to discuss your requirements."}
          </p>
        </div>
        <Link
          href="/#contact"
          className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 whitespace-nowrap transition-all duration-300 hover:gap-5"
          style={{ color: DARK_VANILLA, borderBottom: `1px solid ${DARK_VANILLA}` }}
        >
          {isAr && <MoveRight size={14} className="rotate-180" />}
          {isAr ? "اتصل بنا" : "Contact Us"}
          {!isAr && <MoveRight size={14} />}
        </Link>
      </div>

      {/* ── Prev / Next Services ── */}
      <section style={{ background: bgDark, transition: "background 0.4s" }} className="py-16 px-6 md:px-14">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center gap-8">
          {prevService ? (
            <Link
              href={`/services/${prevService.slug}`}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] hover:opacity-60 transition-opacity"
              style={{ color: TAUPE }}
            >
              <ArrowLeft size={14} className={isAr ? "rotate-180" : ""} />
              {prevService[lang].title}
            </Link>
          ) : <div />}

          <Link
            href="/#services"
            className="text-xs uppercase tracking-[0.18em] hover:opacity-60 transition-opacity"
            style={{ color: `${ALABASTER}50` }}
          >
            {isAr ? "جميع الخدمات" : "All Services"}
          </Link>

          {nextService ? (
            <Link
              href={`/services/${nextService.slug}`}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] hover:opacity-60 transition-opacity"
              style={{ color: TAUPE }}
            >
              {nextService[lang].title}
              <MoveRight size={14} className={isAr ? "rotate-180" : ""} />
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-10 px-6 md:px-14" style={{ background: EERIE_DEEP, color: ALABASTER }}>
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-2xl tracking-[0.14em] font-bold uppercase mb-1">Harmonia Build</div>
            <div className="text-sm tracking-[0.18em] uppercase" style={{ color: TAUPE }}>
              {isAr ? "إنشاء وتصميم داخلي" : "Construction & Interior Design"}
            </div>
          </div>
          <div className="text-xs" style={{ color: `${ALABASTER}35` }}>
            &copy; {new Date().getFullYear()} Harmonia Build Interior Design
          </div>
        </div>
      </footer>
    </main>
  );
}
