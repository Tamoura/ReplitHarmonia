import React, { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight, Phone, Mail, MapPin, Moon, Sun } from "lucide-react";

import heroImg from "../assets/hero.png";
import portfolio1 from "../assets/portfolio-1.png";
import portfolio2 from "../assets/portfolio-2.png";
import portfolio3 from "../assets/portfolio-3.png";
import portfolio4 from "../assets/portfolio-4.png";
import materialsImg from "../assets/materials.png";
import brandStationery from "@assets/IMG_2942_1778265714255.jpeg";
import brandEnvelope from "@assets/IMG_2945_1778265714255.jpeg";
import brandBrochure from "@assets/IMG_2946_1778265714255.jpeg";
import brandSignature from "@assets/IMG_2947_1778265714255.png";

const CRIMSON = "#660C0D";
const ALABASTER = "#EFEBE1";
const TAUPE = "#B18E6B";
const DARK_VANILLA = "#D3BDA9";
const EERIE = "#151B1E";
const EERIE_DEEP = "#0A0D0F";
const DARK_SURFACE = "#1C2124";
const DARK_ALT = "#242A2D";

type Lang = "en" | "ar";

const t = {
  en: {
    nav: ["About", "Services", "Portfolio", "Contact"],
    subheading: "Construction & Interior Design — Doha, Qatar",
    hero: "Where Design\nMeets Quality.",
    heroSub: "Design & Build specialists delivering complete, quality solutions for discerning clients.",
    heroBtn: "Start a conversation",
    strip: ["Design & Build", "Quality", "Complete Solution"],
    aboutLabel: "Who We Are",
    aboutTitle: "A leading studio where vision becomes reality.",
    aboutP1: "Harmonia is a leading brand in the construction and interior design industry, offering high-end services to discerning clients seeking quality and innovation in every detail of their homes or workspaces.",
    aboutP2: "We believe in transforming our clients' visions into tangible reality, focusing on the highest standards of quality in interior and exterior finishes — from the first concept sketch through the final construction handover.",
    aboutBtn: "Discuss a project",
    servicesLabel: "Our Process",
    servicesTitle: "From first concept to final handover.",
    services: [
      { step: "01", title: "Concept Design", desc: "We establish the conceptual narrative — the spatial vision, emotional resonance, and design direction that will guide every decision from the first sketch to the final finish." },
      { step: "02", title: "Schematic Design", desc: "Space planning and preliminary design development. Floor plans, elevations, and 3D visualizations that translate the concept into a tangible, buildable vision." },
      { step: "03", title: "Design Drawings", desc: "Comprehensive construction documentation covering every architectural finish, lighting plan, material schedule, and detail required to communicate the design precisely." },
      { step: "04", title: "Detail Drawings", desc: "Millwork, joinery, bespoke furniture, and built-in specifications drawn to exacting standards. Every junction, edge, and transition resolved before site begins." },
      { step: "05", title: "Construction Phase", desc: "On-site administration and quality oversight throughout the build. We act as the client's representative, ensuring the executed work matches our uncompromising design standards." },
      { step: "06", title: "Client Communication", desc: "Clear, proactive, and transparent dialogue at every stage. Regular updates, site reports, and milestone reviews keep clients fully informed and confidently in control." },
    ],
    portfolioLabel: "Selected Works",
    portfolioTitle: "Projects built with precision and purpose.",
    projects: [
      { tag: "Residential", title: "Al Rayyan Villa", desc: "A sanctuary of refined calm featuring warm stone surfaces, bespoke joinery, and a harmonious neutral palette that invites natural light to shape the interior experience." },
      { tag: "Commercial", title: "West Bay Executive Suite", desc: "A sophisticated corporate environment balancing authority and approachability — dark marble surfaces, curated lighting, and precision millwork throughout." },
      { tag: "Hospitality", title: "Pearl Tower Lobby", desc: "" },
      { tag: "Residential", title: "Lusail Private Residence", desc: "" },
    ],
    materialsLabel: "Design & Build",
    materialsTitle: "Bespoke furniture and materials of uncompromising quality.",
    materialsP1: "A space is only as strong as its smallest detail. Our team sources the finest honed stone, curated textiles, and sustainably crafted timber — every material chosen for its integrity and lasting beauty.",
    materialsP2: "From concept through construction, we deliver complete solutions that reflect the highest standards in both interior design and build execution.",
    statementTitle: "Transforming visions into built reality since 2025.",
    statementBtn: "Get in touch",
    contactLabel: "Contact",
    contactTitle: "Let's bring your vision to life.",
    contactP: "We take on a select number of commissions each year. Reach out to discuss your project and discover how Harmonia can deliver a complete design and build solution.",
    formFields: [
      { id: "name", label: "Full Name", placeholder: "Your full name" },
      { id: "email", label: "Email Address", placeholder: "your@email.com" },
      { id: "phone", label: "Phone", placeholder: "+974 ..." },
    ],
    messageLabel: "Project Details",
    messagePlaceholder: "Tell us about your space, project type, and timeline...",
    submitBtn: "Submit Inquiry",
    footerSub: "Construction & Interior Design",
    address: "Ten Works Business Center, First Floor,\nDoha Souq Mall, Doha, Qatar",
    phones: "+974 4496 5428 (Land) · +974 6649 0902 (Mobile)",
    email: "info@harmonia-construction.com",
    copyright: `© ${new Date().getFullYear()} Harmonia Build Interior Design`,
  },
  ar: {
    nav: ["من نحن", "خدماتنا", "أعمالنا", "تواصل"],
    subheading: "إنشاء وتصميم داخلي — الدوحة، قطر",
    hero: "حيث يلتقي\nالتصميم بالجودة.",
    heroSub: "متخصصون في التصميم والبناء، نقدم حلولاً متكاملة وعالية الجودة لعملائنا المميزين.",
    heroBtn: "ابدأ محادثة",
    strip: ["تصميم وبناء", "الجودة", "حلول متكاملة"],
    aboutLabel: "من نحن",
    aboutTitle: "استوديو رائد تتحول فيه الرؤية إلى واقع.",
    aboutP1: "هارمونيا علامة تجارية رائدة في صناعة الإنشاء والتصميم الداخلي، تقدم خدمات راقية لعملاء يسعون إلى الجودة والابتكار في كل تفصيل من تفاصيل منازلهم أو بيئات عملهم.",
    aboutP2: "نؤمن بتحويل رؤى عملائنا إلى واقع ملموس، مع التركيز على أعلى معايير الجودة في التشطيبات الداخلية والخارجية — من أول رسم تخطيطي حتى التسليم النهائي.",
    aboutBtn: "ناقش مشروعك",
    servicesLabel: "منهجيتنا",
    servicesTitle: "من أول فكرة حتى التسليم النهائي.",
    services: [
      { step: "٠١", title: "التصميم المفاهيمي", desc: "نرسم السرد المفاهيمي — الرؤية المكانية والصدى العاطفي والتوجه التصميمي الذي يوجّه كل قرار من أول رسمة إلى اللمسة الأخيرة." },
      { step: "٠٢", title: "التصميم التخطيطي", desc: "تخطيط الفراغات وتطوير التصميم الأولي. مخططات طابقية وواجهات ومرئيات ثلاثية الأبعاد تُجسّد المفهوم في رؤية قابلة للتنفيذ." },
      { step: "٠٣", title: "رسومات التصميم", desc: "توثيق إنشائي شامل يغطي كل تشطيب معماري وخطة إضاءة وجدول مواد وتفصيل لازم لتوصيل التصميم بدقة تامة." },
      { step: "٠٤", title: "رسومات التفاصيل", desc: "مواصفات النجارة والأثاث المصمم خصيصاً والعناصر المدمجة مرسومة بمعايير صارمة. كل تقاطع وحافة وانتقال محسوم قبل بدء التنفيذ." },
      { step: "٠٥", title: "مرحلة الإنشاء", desc: "إشراف ميداني وضبط جودة طوال مدة البناء. نمثل العميل في الموقع لضمان تطابق العمل المنجز مع معاييرنا التصميمية الصارمة." },
      { step: "٠٦", title: "التواصل مع العميل", desc: "حوار واضح وفعّال وشفاف في كل مرحلة. تقارير دورية وزيارات موقعية ومراجعات منتظمة تُبقي العميل مطلعاً وواثقاً طوال الرحلة." },
    ],
    portfolioLabel: "أعمال مختارة",
    portfolioTitle: "مشاريع مبنية بدقة وهدف.",
    projects: [
      { tag: "سكني", title: "فيلا الريان", desc: "ملاذ من الهدوء الراقي يضم أسطح حجرية دافئة ونجارة مصممة خصيصاً ولوحة ألوان متناسقة تدعو الضوء الطبيعي لنحت التجربة الداخلية." },
      { tag: "تجاري", title: "جناح ويست باي التنفيذي", desc: "بيئة مؤسسية راقية توازن بين الهيبة والترحاب — أسطح رخامية داكنة وإضاءة مختارة بعناية ونجارة دقيقة في كل زاوية." },
      { tag: "ضيافة", title: "لوبي برج اللؤلؤة", desc: "" },
      { tag: "سكني", title: "مسكن لوسيل الخاص", desc: "" },
    ],
    materialsLabel: "تصميم وبناء",
    materialsTitle: "أثاث مصمم خصيصاً ومواد ذات جودة لا تُضاهى.",
    materialsP1: "الفضاء لا يكون إلا بأدق تفاصيله. يختار فريقنا أجود أنواع الحجر المصقول والمنسوجات المنتقاة والأخشاب المستدامة — كل مادة تُختار لنزاهتها وجمالها الدائم.",
    materialsP2: "من المفهوم حتى الإنشاء، نقدم حلولاً متكاملة تعكس أعلى المعايير في التصميم الداخلي وتنفيذ البناء.",
    statementTitle: "نحوّل الرؤى إلى واقع مبني منذ ٢٠٢٥.",
    statementBtn: "تواصل معنا",
    contactLabel: "تواصل",
    contactTitle: "لنحوّل رؤيتك إلى واقع.",
    contactP: "نختار عدداً محدوداً من المشاريع سنوياً. تواصل معنا لمناقشة مشروعك واكتشف كيف تقدم هارمونيا حلاً متكاملاً للتصميم والبناء.",
    formFields: [
      { id: "name", label: "الاسم الكامل", placeholder: "اسمك الكامل" },
      { id: "email", label: "البريد الإلكتروني", placeholder: "your@email.com" },
      { id: "phone", label: "الهاتف", placeholder: "+٩٧٤ ..." },
    ],
    messageLabel: "تفاصيل المشروع",
    messagePlaceholder: "أخبرنا عن فضائك ونوع المشروع والجدول الزمني...",
    submitBtn: "إرسال الاستفسار",
    footerSub: "إنشاء وتصميم داخلي",
    address: "مركز تن وركس للأعمال، الطابق الأول،\nسوق الدوحة مول، الدوحة، قطر",
    phones: "٩٧٤ ٤٤٩٦ ٥٤٢٨+ (أرضي) · ٩٧٤ ٦٦٤٩ ٠٩٠٢+ (جوال)",
    email: "info@harmonia-construction.com",
    copyright: `© ${new Date().getFullYear()} هارمونيا للإنشاء والتصميم الداخلي`,
  },
} as const;

const FadeIn = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
  >
    {children}
  </motion.div>
);

const HRule = ({ light = false }: { light?: boolean }) => (
  <div
    className="w-12 h-px mb-8"
    style={{ background: light ? "rgba(239,235,225,0.35)" : CRIMSON }}
  />
);

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);
  const c = t[lang];
  const isAr = lang === "ar";

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 900], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const bg = dark ? EERIE : ALABASTER;
  const fg = dark ? ALABASTER : EERIE;
  const bgDark = dark ? EERIE_DEEP : EERIE;
  const bgAlt = dark ? DARK_SURFACE : DARK_VANILLA;
  const bgCard = dark ? DARK_ALT : "#f5f1ea";
  const mutedFg = dark ? `${ALABASTER}70` : `${EERIE}80`;
  const inputBorder = dark ? `${ALABASTER}25` : `${EERIE}25`;

  const font = "'Amiri', Georgia, serif";

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      style={{ background: bg, color: fg, fontFamily: font, transition: "background 0.4s ease, color 0.4s ease" }}
      className="min-h-screen overflow-hidden"
    >
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-14 py-6"
        style={{ mixBlendMode: "difference", color: ALABASTER }}
      >
        <a href="#" style={{ fontFamily: font }} className="cursor-pointer">
          <span className="text-2xl tracking-[0.12em] font-bold uppercase">Harmonia</span>
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          <div className="hidden md:flex gap-8 text-xs font-normal tracking-[0.16em] uppercase">
            {c.nav.map((item, i) => (
              <a
                key={i}
                href={`#${["about", "services", "portfolio", "contact"][i]}`}
                className="hover:opacity-50 transition-opacity duration-300"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              data-testid="toggle-lang"
              onClick={() => setLang(l => l === "en" ? "ar" : "en")}
              className="text-xs tracking-[0.15em] uppercase px-2 py-1 border transition-opacity duration-300 hover:opacity-60"
              style={{ borderColor: "currentColor", fontFamily: font }}
            >
              {lang === "en" ? "عربي" : "EN"}
            </button>
            <button
              data-testid="toggle-dark"
              onClick={() => setDark(d => !d)}
              className="hover:opacity-60 transition-opacity duration-300 flex items-center"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        className="relative h-screen w-full flex items-end"
        style={{ background: bgDark }}
      >
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ y: y1, opacity: heroOpacity }}
        >
          <img
            src={heroImg}
            alt="Harmonia interior"
            className="w-full h-full object-cover"
            style={{ opacity: 0.7 }}
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${bgDark} 0%, transparent 55%)` }}
          />
        </motion.div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-14 pb-14 md:pb-28 flex flex-col md:flex-row justify-between items-end gap-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <p className="text-xs uppercase tracking-[0.22em] mb-5" style={{ color: TAUPE }}>
              {c.subheading}
            </p>
            <h1
              className="text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.08] tracking-tight whitespace-pre-line"
              style={{ color: ALABASTER }}
            >
              {c.hero}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className={`flex flex-col ${isAr ? "items-start md:items-start" : "items-start md:items-end"} gap-4 pb-2`}
          >
            <p
              className={`text-base md:text-lg font-normal max-w-xs ${isAr ? "" : "md:text-right"} leading-relaxed`}
              style={{ color: `${ALABASTER}90` }}
            >
              {c.heroSub}
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 hover:gap-5"
              style={{ color: TAUPE, borderBottom: `1px solid ${TAUPE}` }}
            >
              {isAr && <MoveRight size={14} className="rotate-180" />}
              {c.heroBtn}
              {!isAr && <MoveRight size={14} />}
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Brand Strip ── */}
      <div
        className="py-5 px-6 md:px-14 flex items-center justify-center gap-10 md:gap-20 flex-wrap"
        style={{ background: CRIMSON, transition: "background 0.4s" }}
      >
        {c.strip.map((val) => (
          <span key={val} className="text-xs uppercase tracking-[0.28em]" style={{ color: DARK_VANILLA }}>
            {val}
          </span>
        ))}
      </div>

      {/* ── About ── */}
      <section
        id="about"
        className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto"
        style={{ transition: "background 0.4s, color 0.4s" }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">
          <div className="md:col-span-5">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.2em] mb-6" style={{ color: TAUPE }}>{c.aboutLabel}</p>
              <HRule />
              <h2 className="text-3xl md:text-5xl leading-tight mb-8">{c.aboutTitle}</h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: mutedFg }}>{c.aboutP1}</p>
              <p className="text-base leading-relaxed mb-12" style={{ color: mutedFg }}>{c.aboutP2}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 hover:gap-5"
                style={{ color: CRIMSON, borderBottom: `1px solid ${CRIMSON}` }}
              >
                {isAr && <MoveRight size={14} className="rotate-180" />}
                {c.aboutBtn}
                {!isAr && <MoveRight size={14} />}
              </a>
            </FadeIn>
          </div>

          <div className="md:col-span-7">
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={brandStationery}
                    alt="Harmonia brand identity"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    style={{ filter: dark ? "brightness(0.85)" : "none" }}
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-10">
                  <img
                    src={brandBrochure}
                    alt="Harmonia collateral"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    style={{ filter: dark ? "brightness(0.85)" : "none" }}
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section
        id="services"
        className="py-28 md:py-48 px-6 md:px-14"
        style={{ background: bgDark, color: ALABASTER, transition: "background 0.4s" }}
      >
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>{c.servicesLabel}</p>
            <HRule light />
            <h2 className="text-3xl md:text-5xl leading-tight mb-20 md:mb-28 max-w-xl">{c.servicesTitle}</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-14">
            {c.services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div className="pt-6" style={{ borderTop: `1px solid ${ALABASTER}20` }}>
                  <span className="text-xs tracking-[0.2em] mb-5 block" style={{ color: TAUPE }}>{service.step}</span>
                  <h3 className="text-xl mb-4">{service.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: `${ALABASTER}68` }}>{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section
        id="portfolio"
        className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto"
        style={{ transition: "color 0.4s" }}
      >
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>{c.portfolioLabel}</p>
          <HRule />
          <h2 className="text-3xl md:text-5xl leading-tight mb-20 md:mb-28 max-w-xl">{c.portfolioTitle}</h2>
        </FadeIn>

        <div className="flex flex-col gap-28 md:gap-48">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-8 order-2 md:order-1">
              <FadeIn>
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    src={portfolio1}
                    alt="Al Rayyan Villa"
                    className="w-full h-full object-cover"
                    style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }}
                  />
                </div>
              </FadeIn>
            </div>
            <div className="md:col-span-4 order-1 md:order-2">
              <FadeIn delay={0.2}>
                <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[0].tag}</span>
                <h3 className="text-3xl mt-3 mb-4">{c.projects[0].title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: mutedFg }}>{c.projects[0].desc}</p>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className={`md:col-span-4 ${isAr ? "order-2 md:order-2" : ""}`}>
              <FadeIn>
                <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[1].tag}</span>
                <h3 className="text-3xl mt-3 mb-4">{c.projects[1].title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: mutedFg }}>{c.projects[1].desc}</p>
              </FadeIn>
            </div>
            <div className="md:col-span-8">
              <FadeIn delay={0.2}>
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    src={portfolio2}
                    alt="West Bay Suite"
                    className="w-full h-full object-cover"
                    style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }}
                  />
                </div>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {[portfolio3, portfolio4].map((img, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    src={img}
                    alt={c.projects[i + 2].title}
                    className="w-full h-full object-cover"
                    style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }}
                  />
                </div>
                <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[i + 2].tag}</span>
                <h3 className="text-2xl mt-2">{c.projects[i + 2].title}</h3>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Materials ── */}
      <section style={{ background: bgAlt, transition: "background 0.4s" }}>
        <div className="max-w-screen-2xl mx-auto px-6 md:px-14 py-28 md:py-48">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: dark ? TAUPE : CRIMSON }}>{c.materialsLabel}</p>
              <HRule light={dark} />
              <h2
                className="text-3xl md:text-5xl leading-tight mb-8"
                style={{ color: dark ? ALABASTER : EERIE }}
              >
                {c.materialsTitle}
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: dark ? `${ALABASTER}70` : `${EERIE}88` }}>{c.materialsP1}</p>
              <p className="text-base leading-relaxed" style={{ color: dark ? `${ALABASTER}70` : `${EERIE}88` }}>{c.materialsP2}</p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={brandEnvelope} alt="Harmonia brand material" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-8">
                  <img src={materialsImg} alt="Interior materials" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Statement Band ── */}
      <div
        className="py-24 px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-12"
        style={{ background: CRIMSON }}
      >
        <FadeIn className="max-w-2xl">
          <h2
            className="text-3xl md:text-5xl leading-tight"
            style={{ color: ALABASTER }}
          >
            {c.statementTitle}
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 whitespace-nowrap transition-all duration-300 hover:gap-5"
            style={{ color: DARK_VANILLA, borderBottom: `1px solid ${DARK_VANILLA}` }}
          >
            {isAr && <MoveRight size={14} className="rotate-180" />}
            {c.statementBtn}
            {!isAr && <MoveRight size={14} />}
          </a>
        </FadeIn>
      </div>

      {/* ── Contact ── */}
      <section
        id="contact"
        className="py-28 md:py-48 px-6 md:px-14"
        style={{ background: bgDark, transition: "background 0.4s" }}
      >
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-28">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>{c.contactLabel}</p>
            <HRule light />
            <h2 className="text-4xl md:text-5xl leading-tight mb-10" style={{ color: ALABASTER }}>{c.contactTitle}</h2>
            <p className="text-base leading-relaxed mb-14" style={{ color: `${ALABASTER}70` }}>{c.contactP}</p>

            <div className="space-y-6">
              {[
                { icon: <MapPin size={16} />, label: c.address },
                { icon: <Phone size={16} />, label: c.phones },
                { icon: <Mail size={16} />, label: c.email },
              ].map(({ icon, label }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span style={{ color: TAUPE, marginTop: 2 }}>{icon}</span>
                  <span className="text-sm leading-relaxed whitespace-pre-line" style={{ color: `${ALABASTER}78` }}>{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-14">
              <img src={brandSignature} alt="Ahmed Hashim — CEO" className="w-full max-w-sm opacity-75" />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              {c.formFields.map(({ id, label, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-xs uppercase tracking-[0.2em] mb-3" style={{ color: TAUPE }}>
                    {label}
                  </label>
                  <input
                    type="text"
                    id={id}
                    data-testid={`input-${id}`}
                    className="w-full bg-transparent py-3 outline-none transition-colors"
                    style={{ borderBottom: `1px solid ${inputBorder}`, color: ALABASTER }}
                    placeholder={placeholder}
                    onFocus={(e) => (e.currentTarget.style.borderBottomColor = TAUPE)}
                    onBlur={(e) => (e.currentTarget.style.borderBottomColor = inputBorder)}
                  />
                </div>
              ))}
              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] mb-3" style={{ color: TAUPE }}>
                  {c.messageLabel}
                </label>
                <textarea
                  id="message"
                  data-testid="input-message"
                  rows={4}
                  className="w-full bg-transparent py-3 outline-none resize-none transition-colors"
                  style={{ borderBottom: `1px solid ${inputBorder}`, color: ALABASTER }}
                  placeholder={c.messagePlaceholder}
                  onFocus={(e) => (e.currentTarget.style.borderBottomColor = TAUPE)}
                  onBlur={(e) => (e.currentTarget.style.borderBottomColor = inputBorder)}
                />
              </div>
              <button
                type="submit"
                data-testid="button-submit"
                className="w-full py-5 text-xs uppercase tracking-[0.25em] transition-all duration-300"
                style={{ background: CRIMSON, color: ALABASTER }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#7a0e0e")}
                onMouseLeave={(e) => (e.currentTarget.style.background = CRIMSON)}
              >
                {c.submitBtn}
              </button>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-10 px-6 md:px-14"
        style={{ background: EERIE_DEEP, color: ALABASTER, transition: "background 0.4s" }}
      >
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-xl tracking-[0.14em] font-bold uppercase mb-1">Harmonia</div>
            <div className="text-xs tracking-[0.18em] uppercase" style={{ color: TAUPE }}>{c.footerSub}</div>
          </div>
          <div className="flex flex-col md:flex-row gap-3 md:gap-10 text-xs text-center" style={{ color: `${ALABASTER}50` }}>
            <span>{isAr ? "الدوحة، قطر" : "Doha, Qatar"}</span>
            <span>info@harmonia-construction.com</span>
            <span>www.harmonia-construction.com</span>
          </div>
          <div className="text-xs" style={{ color: `${ALABASTER}35` }}>{c.copyright}</div>
        </div>
      </footer>
    </main>
  );
}
