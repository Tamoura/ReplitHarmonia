import React from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight, Phone, Mail, MapPin, Heart, Building2, Pen, Hammer, Calendar, Wrench } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { services } from "@/data/services";
import SiteNav from "@/components/SiteNav";

import heroImg from "@assets/3070af67-3d6b-4e84-a291-7a9500d04fc6_1781892830957.jpeg";
import aboutImg1 from "@assets/4c2fca24-90f0-4dd6-98e4-a197451b92cd_1781892830958.jpeg";
import aboutImg2 from "@assets/d7b0e88c-7ac4-46b2-a9ac-519dff99455b_1781892830958.jpeg";
import portfolio1 from "@assets/66282aae-7fb2-4cd7-9dc4-fb11e3080867_1781892830957.jpeg";
import portfolio2 from "@assets/d797dd24-e2cd-48f7-8ce9-9b2ac480ee76_1781892830957.jpeg";
import portfolio3 from "@assets/62d96262-8500-4379-9171-c2f0f8e037d2_1781892830957.jpeg";
import portfolio4 from "@assets/f43dac62-3925-4974-b1ea-d5f8fd2a8b99_1781892830958.jpeg";
import portfolio5 from "@assets/6b8e1801-6fe4-42c3-b0c6-f8d8c4161f64_1781892830958.jpeg";
import portfolio6 from "@assets/02f83e45-d48a-4b89-9be6-7899e720c2c0_1781892830958.jpeg";
import gallery1 from "@assets/95fb1d5d-1177-4df5-8d02-68ae8e7e2b54_1781892830958.jpeg";
import gallery2 from "@assets/f8f690cf-5cf6-45ba-b724-9557c6462fe8_1781892830957.jpeg";
import gallery3 from "@assets/01aa74f4-48cf-4be0-9b2c-ad6ccb708b2b_1781892830958.jpeg";
import gallery4 from "@assets/f0ae6f6d-c412-4795-8062-13b40429632b_1781892830958.jpeg";
import gallery5 from "@assets/9b7ce79a-5097-412d-96a5-276837e3ebab_1781892830957.jpeg";
import nightMansion from "@assets/9cc97408-d970-4cea-b890-f5a4e19cfa18_1781893075519.jpeg";
import bedroomGrand from "@assets/5af65ca9-39a0-49cb-af39-6aa92460fd0f_1781893075519.jpeg";
import fountainCourt from "@assets/5106f694-f0f7-4698-a633-30a9696254bc_1781893075519.jpeg";
import majlisSofa from "@assets/b90ac909-83c2-4a3b-939e-4892a527b047_1781893075519.jpeg";
import villaWhite from "@assets/15ef47d6-2d08-49f5-9390-c371bc962afb_1781893075519.jpeg";
import villaGrey from "@assets/4a715dd6-3923-4e69-836d-93d9bb71ad16_1781893075519.jpeg";
import villaCourt from "@assets/58141373-630d-42d1-b067-70a1c82113bf_1781893075519.jpeg";
import mat1 from "@assets/bdfd608f-76e9-4169-9782-66377bf872d4_1781893075519.jpeg";
import mat2 from "@assets/2b477e8c-8900-49c2-9fd5-17bae4beb573_1781893075519.jpeg";
import mat3 from "@assets/a50e1569-3f18-44a3-8142-aa262918a578_1781893075519.jpeg";
import mat4 from "@assets/fb4ee861-09e4-46bb-b892-1d19bd6b2646_1781893075519.jpeg";

const CRIMSON = "#660C0D";
const ALABASTER = "#EFEBE1";
const TAUPE = "#B18E6B";
const DARK_VANILLA = "#D3BDA9";
const EERIE = "#151B1E";
const EERIE_DEEP = "#0A0D0F";
const DARK_SURFACE = "#1C2124";
const DARK_ALT = "#242A2D";

const serviceIcons: Record<string, React.ReactNode> = {
  Heart: <Heart size={22} />,
  Building2: <Building2 size={22} />,
  Pen: <Pen size={22} />,
  Hammer: <Hammer size={22} />,
  Calendar: <Calendar size={22} />,
  Wrench: <Wrench size={22} />,
};

const t = {
  en: {
    subheading: "Construction & Interior Design — Doha, Qatar",
    hero: "Where Design\nMeets Quality.",
    heroSub: "Design & Build specialists delivering complete, quality solutions for discerning clients.",
    heroBtn: "Start a conversation",
    strip: ["Design & Build", "Quality", "Complete Solution"],
    aboutLabel: "Who We Are",
    aboutTitle: "A leading studio where vision becomes reality.",
    aboutP1:
      "Harmonia is a leading brand in the construction and interior design industry, offering high-end services to discerning clients seeking quality and innovation in every detail of their homes or workspaces.",
    aboutP2:
      "We believe in transforming our clients' visions into tangible reality, focusing on the highest standards of quality in interior and exterior finishes — from the first concept sketch through the final construction handover.",
    aboutBtn: "Discuss a project",
    servicesLabel: "What We Do",
    servicesTitle: "Six disciplines. One complete solution.",
    servicesBtn: "Explore service",
    portfolioLabel: "Selected Works",
    portfolioTitle: "Projects built with precision and purpose.",
    projects: [
      { tag: "Residential", title: "Al Rayyan Villa", desc: "A sanctuary of refined calm featuring warm stone surfaces, bespoke joinery, and a harmonious neutral palette that invites natural light to shape the interior experience." },
      { tag: "Commercial", title: "West Bay Executive Suite", desc: "A sophisticated corporate environment balancing authority and approachability — dark marble surfaces, curated lighting, and precision millwork throughout." },
      { tag: "Hospitality", title: "Pearl Tower Lobby", desc: "" },
      { tag: "Residential", title: "Lusail Private Residence", desc: "" },
      { tag: "Commercial", title: "Msheireb Boutique Office", desc: "" },
      { tag: "Residential", title: "The Pearl Penthouse", desc: "" },
    ],
    galleryLabel: "More From Our Portfolio",
    materialsLabel: "Design & Build",
    materialsTitle: "Bespoke furniture and materials of uncompromising quality.",
    materialsP1:
      "A space is only as strong as its smallest detail. Our team sources the finest honed stone, curated textiles, and sustainably crafted timber — every material chosen for its integrity and lasting beauty.",
    materialsP2:
      "From concept through construction, we deliver complete solutions that reflect the highest standards in both interior design and build execution.",
    statementTitle: "Transforming visions into built reality since 2025.",
    statementBtn: "Get in touch",
    contactLabel: "Contact",
    contactTitle: "Let's bring your vision to life.",
    contactP:
      "We take on a select number of commissions each year. Reach out to discuss your project and discover how Harmonia can deliver a complete design and build solution.",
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
    phones: "+974 3370 6690",
    email: "info@harmonia-construction.com",
    copyright: `© ${new Date().getFullYear()} Harmonia Build Interior Design`,
  },
  ar: {
    subheading: "إنشاء وتصميم داخلي — الدوحة، قطر",
    hero: "حيث يلتقي\nالتصميم بالجودة.",
    heroSub: "متخصصون في التصميم والبناء، نقدم حلولاً متكاملة وعالية الجودة لعملائنا المميزين.",
    heroBtn: "ابدأ محادثة",
    strip: ["تصميم وبناء", "الجودة", "حلول متكاملة"],
    aboutLabel: "من نحن",
    aboutTitle: "استوديو رائد تتحول فيه الرؤية إلى واقع.",
    aboutP1:
      "هارمونيا علامة تجارية رائدة في صناعة الإنشاء والتصميم الداخلي، تقدم خدمات راقية لعملاء يسعون إلى الجودة والابتكار في كل تفصيل من تفاصيل منازلهم أو بيئات عملهم.",
    aboutP2:
      "نؤمن بتحويل رؤى عملائنا إلى واقع ملموس، مع التركيز على أعلى معايير الجودة في التشطيبات الداخلية والخارجية — من أول رسم تخطيطي حتى التسليم النهائي.",
    aboutBtn: "ناقش مشروعك",
    servicesLabel: "ما نفعله",
    servicesTitle: "ست تخصصات. حل واحد متكامل.",
    servicesBtn: "استكشف الخدمة",
    portfolioLabel: "أعمال مختارة",
    portfolioTitle: "مشاريع مبنية بدقة وهدف.",
    projects: [
      { tag: "سكني", title: "فيلا الريان", desc: "ملاذ من الهدوء الراقي يضم أسطح حجرية دافئة ونجارة مصممة خصيصاً ولوحة ألوان متناسقة تدعو الضوء الطبيعي لنحت التجربة الداخلية." },
      { tag: "تجاري", title: "جناح ويست باي التنفيذي", desc: "بيئة مؤسسية راقية توازن بين الهيبة والترحاب — أسطح رخامية داكنة وإضاءة مختارة بعناية ونجارة دقيقة في كل زاوية." },
      { tag: "ضيافة", title: "لوبي برج اللؤلؤة", desc: "" },
      { tag: "سكني", title: "مسكن لوسيل الخاص", desc: "" },
      { tag: "تجاري", title: "مكتب مشيرب", desc: "" },
      { tag: "سكني", title: "بنتهاوس اللؤلؤة", desc: "" },
    ],
    galleryLabel: "المزيد من أعمالنا",
    materialsLabel: "تصميم وبناء",
    materialsTitle: "أثاث مصمم خصيصاً ومواد ذات جودة لا تُضاهى.",
    materialsP1:
      "المساحة لا تكتمل إلا بأدق تفاصيلها. يختار فريقنا أجود أنواع الحجر المصقول والمنسوجات المنتقاة والأخشاب المستدامة — كل مادة تُختار لأصالتها وجمالها الدائم.",
    materialsP2:
      "من المفهوم حتى الإنشاء، نقدم حلولاً متكاملة تعكس أعلى المعايير في التصميم الداخلي وتنفيذ البناء.",
    statementTitle: "نحوّل الرؤى إلى واقع ملموس منذ عام ٢٠٢٥.",
    statementBtn: "تواصل معنا",
    contactLabel: "تواصل",
    contactTitle: "لنحوّل رؤيتك إلى واقع.",
    contactP:
      "نختار عدداً محدوداً من المشاريع سنوياً. تواصل معنا لمناقشة مشروعك واكتشف كيف تقدم هارمونيا حلاً متكاملاً للتصميم والبناء.",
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
    phones: "+974 3370 6690",
    email: "info@harmonia-construction.com",
    copyright: `© ${new Date().getFullYear()} هارمونيا للإنشاء والتصميم الداخلي`,
  },
} as const;

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) => (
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
  <div className="w-12 h-px mb-8" style={{ background: light ? "rgba(239,235,225,0.35)" : CRIMSON }} />
);

export default function Home() {
  const { lang, dark } = useSite();
  const c = t[lang];
  const isAr = lang === "ar";

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 900], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  const bg = dark ? EERIE : ALABASTER;
  const fg = dark ? ALABASTER : EERIE;
  const bgDark = dark ? EERIE_DEEP : EERIE;
  const bgAlt = dark ? DARK_SURFACE : DARK_VANILLA;
  const mutedFg = dark ? `${ALABASTER}70` : `${EERIE}80`;
  const inputBorder = dark ? `${ALABASTER}25` : `${EERIE}25`;
  const font = "'Amiri', Georgia, serif";

  return (
    <main
      dir={isAr ? "rtl" : "ltr"}
      style={{ background: bg, color: fg, fontFamily: font, transition: "background 0.4s ease, color 0.4s ease" }}
      className="min-h-screen overflow-hidden"
    >
      <SiteNav />

      {/* ── Hero ── */}
      <section className="relative h-screen w-full flex items-end" style={{ background: bgDark }}>
        <motion.div className="absolute inset-0 w-full h-full" style={{ y: y1, opacity: heroOpacity }}>
          <img src={heroImg} alt="Harmonia interior" className="w-full h-full object-cover" style={{ opacity: 0.92 }} />
          <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${bgDark} 2%, rgba(10,13,15,0.45) 45%, rgba(10,13,15,0.35) 100%)` }} />
        </motion.div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-14 pb-14 md:pb-28 flex flex-col md:flex-row justify-between items-end gap-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <p className="text-xs uppercase tracking-[0.22em] mb-5" style={{ color: TAUPE }}>{c.subheading}</p>
            <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.08] tracking-tight whitespace-pre-line" style={{ color: ALABASTER }}>
              {c.hero}
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className={`flex flex-col ${isAr ? "items-start" : "items-start md:items-end"} gap-4 pb-2`}
          >
            <p className={`text-base md:text-lg font-normal max-w-xs ${isAr ? "" : "md:text-right"} leading-relaxed`} style={{ color: `${ALABASTER}90` }}>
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
      <div className="py-5 px-6 md:px-14 flex items-center justify-center gap-10 md:gap-20 flex-wrap" style={{ background: CRIMSON }}>
        {c.strip.map((val) => (
          <span key={val} className="text-sm md:text-base uppercase tracking-[0.28em]" style={{ color: DARK_VANILLA }}>{val}</span>
        ))}
      </div>

      {/* ── About ── */}
      <section id="about" className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">
          <div className="md:col-span-5">
            <FadeIn>
              <p className="text-sm md:text-base uppercase tracking-[0.22em] mb-6" style={{ color: TAUPE }}>{c.aboutLabel}</p>
              <HRule />
              <h2 className="text-4xl md:text-6xl leading-[1.12] mb-8">{c.aboutTitle}</h2>
              <p className="text-lg md:text-xl leading-relaxed mb-5" style={{ color: mutedFg }}>{c.aboutP1}</p>
              <p className="text-lg md:text-xl leading-relaxed mb-12" style={{ color: mutedFg }}>{c.aboutP2}</p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-sm md:text-base uppercase tracking-[0.18em] px-7 py-4 font-medium transition-all duration-300 hover:gap-5"
                style={{ color: ALABASTER, background: CRIMSON }}
              >
                {isAr && <MoveRight size={16} className="rotate-180" />}
                {c.aboutBtn}
                {!isAr && <MoveRight size={16} />}
              </a>
            </FadeIn>
          </div>
          <div className="md:col-span-7">
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={aboutImg1} alt="Harmonia exterior architecture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ filter: dark ? "brightness(0.85)" : "none" }} />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-10">
                  <img src={aboutImg2} alt="Harmonia interior" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ filter: dark ? "brightness(0.85)" : "none" }} />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-28 md:py-48 px-6 md:px-14" style={{ background: bgDark, color: ALABASTER, transition: "background 0.4s" }}>
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn>
            <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>{c.servicesLabel}</p>
            <HRule light />
            <h2 className="text-4xl md:text-6xl leading-[1.12] mb-20 md:mb-28 max-w-2xl">{c.servicesTitle}</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-0">
            {services.map((service, i) => (
              <FadeIn key={service.slug} delay={i * 0.07}>
                <Link href={`/services/${service.slug}`}>
                  <div
                    className="group py-8 cursor-pointer transition-all duration-300"
                    style={{ borderTop: `1px solid ${ALABASTER}18` }}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <span style={{ color: TAUPE }}>{serviceIcons[service.icon]}</span>
                      <span className="text-xs tracking-[0.18em] opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ color: TAUPE }}>
                        {isAr ? "←" : "→"}
                      </span>
                    </div>
                    <h3 className="text-2xl md:text-3xl mb-3 group-hover:opacity-70 transition-opacity duration-300">
                      {service[lang].title}
                    </h3>
                    <p className="text-base md:text-lg leading-relaxed mb-6" style={{ color: `${ALABASTER}75` }}>
                      {service[lang].tagline}
                    </p>
                    <span
                      className="text-sm uppercase tracking-[0.18em] inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      style={{ color: TAUPE }}
                    >
                      {isAr && <MoveRight size={12} className="rotate-180" />}
                      {c.servicesBtn}
                      {!isAr && <MoveRight size={12} />}
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section id="portfolio" className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto">
        <FadeIn>
          <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>{c.portfolioLabel}</p>
          <HRule />
          <h2 className="text-4xl md:text-6xl leading-[1.12] mb-20 md:mb-28 max-w-2xl">{c.portfolioTitle}</h2>
        </FadeIn>

        <div className="flex flex-col gap-28 md:gap-48">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-8 order-2 md:order-1">
              <FadeIn>
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.9, ease: "easeOut" }} src={portfolio1} alt="Al Rayyan Villa" className="w-full h-full object-cover" style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }} />
                </div>
              </FadeIn>
            </div>
            <div className="md:col-span-4 order-1 md:order-2">
              <FadeIn delay={0.2}>
                <span className="text-sm md:text-base uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[0].tag}</span>
                <h3 className="text-4xl md:text-5xl mt-3 mb-4">{c.projects[0].title}</h3>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: mutedFg }}>{c.projects[0].desc}</p>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-4">
              <FadeIn>
                <span className="text-sm md:text-base uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[1].tag}</span>
                <h3 className="text-4xl md:text-5xl mt-3 mb-4">{c.projects[1].title}</h3>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: mutedFg }}>{c.projects[1].desc}</p>
              </FadeIn>
            </div>
            <div className="md:col-span-8">
              <FadeIn delay={0.2}>
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.9, ease: "easeOut" }} src={portfolio2} alt="West Bay Suite" className="w-full h-full object-cover" style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }} />
                </div>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {[portfolio3, portfolio4, portfolio5, portfolio6].map((img, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="aspect-[4/3] overflow-hidden mb-6">
                  <motion.img whileHover={{ scale: 1.04 }} transition={{ duration: 0.9, ease: "easeOut" }} src={img} alt={c.projects[i + 2].title} className="w-full h-full object-cover" style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }} />
                </div>
                <span className="text-sm md:text-base uppercase tracking-[0.18em]" style={{ color: TAUPE }}>{c.projects[i + 2].tag}</span>
                <h3 className="text-3xl md:text-4xl mt-2">{c.projects[i + 2].title}</h3>
              </FadeIn>
            ))}
          </div>

          <div>
            <FadeIn>
              <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-10" style={{ color: TAUPE }}>{c.galleryLabel}</p>
            </FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {[nightMansion, bedroomGrand, fountainCourt, majlisSofa, gallery1, gallery2, villaWhite, gallery3, villaGrey, gallery4, villaCourt, gallery5].map((img, i) => (
                <FadeIn key={i} delay={(i % 3) * 0.1}>
                  <div className={`overflow-hidden ${i === 0 ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/5]"}`}>
                    <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.9, ease: "easeOut" }} src={img} alt={`Harmonia project ${i + 1}`} className="w-full h-full object-cover" style={{ filter: dark ? "brightness(0.9) saturate(0.9)" : "none" }} />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Materials ── */}
      <section style={{ background: bgAlt, transition: "background 0.4s" }}>
        <div className="max-w-screen-2xl mx-auto px-6 md:px-14 py-28 md:py-48">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
            <FadeIn>
              <p className="text-sm md:text-base uppercase tracking-[0.25em] mb-4" style={{ color: dark ? TAUPE : CRIMSON }}>{c.materialsLabel}</p>
              <HRule light={dark} />
              <h2 className="text-4xl md:text-6xl leading-[1.12] mb-8" style={{ color: dark ? ALABASTER : EERIE }}>{c.materialsTitle}</h2>
              <p className="text-lg md:text-xl leading-relaxed mb-6" style={{ color: dark ? `${ALABASTER}80` : `${EERIE}99` }}>{c.materialsP1}</p>
              <p className="text-lg md:text-xl leading-relaxed" style={{ color: dark ? `${ALABASTER}80` : `${EERIE}99` }}>{c.materialsP2}</p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={mat1} alt="Stone, wood and brass material palette" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="aspect-[4/5] overflow-hidden mt-8">
                  <img src={mat2} alt="Marble, leather and travertine samples" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="aspect-[4/5] overflow-hidden -mt-8">
                  <img src={mat3} alt="Curated finishes and textiles" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={mat4} alt="Neutral stone and timber composition" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Statement ── */}
      <div className="py-24 px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-12" style={{ background: CRIMSON }}>
        <FadeIn className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl leading-tight" style={{ color: ALABASTER }}>{c.statementTitle}</h2>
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
      <section id="contact" className="py-28 md:py-48 px-6 md:px-14" style={{ background: bgDark, transition: "background 0.4s" }}>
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
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              {c.formFields.map(({ id, label, placeholder }) => (
                <div key={id}>
                  <label htmlFor={id} className="block text-xs uppercase tracking-[0.2em] mb-3" style={{ color: TAUPE }}>{label}</label>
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
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] mb-3" style={{ color: TAUPE }}>{c.messageLabel}</label>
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
      <footer className="py-10 px-6 md:px-14" style={{ background: EERIE_DEEP, color: ALABASTER }}>
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-2xl tracking-[0.14em] font-bold uppercase mb-1">Harmonia Build</div>
            <div className="text-sm tracking-[0.18em] uppercase" style={{ color: TAUPE }}>{c.footerSub}</div>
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
