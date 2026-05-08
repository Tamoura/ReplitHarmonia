import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveRight, Phone, Mail, MapPin } from "lucide-react";

import heroImg from "../assets/hero.png";
import portfolio1 from "../assets/portfolio-1.png";
import portfolio2 from "../assets/portfolio-2.png";
import portfolio3 from "../assets/portfolio-3.png";
import portfolio4 from "../assets/portfolio-4.png";
import materialsImg from "../assets/materials.png";
import studioImg from "../assets/studio.png";
import brandStationery from "@assets/IMG_2942_1778265714255.jpeg";
import brandCard from "@assets/IMG_2943_1778265714255.jpeg";
import brandEnvelope from "@assets/IMG_2945_1778265714255.jpeg";
import brandBrochure from "@assets/IMG_2946_1778265714255.jpeg";
import brandSignature from "@assets/IMG_2947_1778265714255.png";

const CRIMSON = "#660C0D";
const ALABASTER = "#EFEBE1";
const TAUPE = "#B18E6B";
const DARK_VANILLA = "#D3BDA9";
const EERIE = "#151B1E";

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
  <div className={`w-12 h-px mb-8`} style={{ background: light ? "rgba(239,235,225,0.4)" : CRIMSON }} />
);

const services = [
  {
    step: "01",
    title: "Concept Design",
    desc: "We establish the conceptual narrative — the spatial vision, emotional resonance, and design direction that will guide every decision from the first sketch to the final finish."
  },
  {
    step: "02",
    title: "Schematic Design",
    desc: "Space planning and preliminary design development. Floor plans, elevations, and 3D visualizations that translate the concept into a tangible, buildable vision."
  },
  {
    step: "03",
    title: "Design Drawings",
    desc: "Comprehensive construction documentation covering every architectural finish, lighting plan, material schedule, and detail required to communicate the design precisely."
  },
  {
    step: "04",
    title: "Detail Drawings",
    desc: "Millwork, joinery, bespoke furniture, and built-in specifications drawn to exacting standards. Every junction, edge, and transition resolved before site begins."
  },
  {
    step: "05",
    title: "Construction Phase",
    desc: "On-site administration and quality oversight throughout the build. We act as the client's representative, ensuring the executed work matches our uncompromising design standards."
  },
  {
    step: "06",
    title: "Client Communication",
    desc: "Clear, proactive, and transparent dialogue at every stage. Regular updates, site reports, and milestone reviews keep clients fully informed and confidently in control."
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 900], [0, 180]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{ background: ALABASTER, color: EERIE, fontFamily: "'Amiri', Georgia, serif" }}
    >
      {/* ── Navbar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-14 py-6"
        style={{ mixBlendMode: "difference", color: ALABASTER }}
      >
        <a
          href="#"
          className="flex items-center gap-3 cursor-pointer"
          style={{ fontFamily: "'Amiri', serif" }}
        >
          <span className="text-2xl tracking-[0.12em] font-bold uppercase">Harmonia</span>
        </a>
        <div className="hidden md:flex gap-10 text-xs font-normal tracking-[0.18em] uppercase">
          {["About", "Services", "Portfolio", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:opacity-50 transition-opacity duration-300"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        className="relative h-screen w-full flex items-end"
        style={{ background: EERIE }}
      >
        <motion.div
          ref={heroRef}
          className="absolute inset-0 w-full h-full"
          style={{ y: y1, opacity: heroOpacity }}
        >
          <img
            src={heroImg}
            alt="Harmonia interior"
            className="w-full h-full object-cover"
            style={{ opacity: 0.75 }}
          />
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to top, ${EERIE} 0%, transparent 55%)` }}
          />
        </motion.div>

        <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-6 md:px-14 pb-14 md:pb-28 flex flex-col md:flex-row justify-between items-end gap-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <p
              className="text-xs uppercase tracking-[0.25em] mb-5"
              style={{ color: TAUPE }}
            >
              Construction & Interior Design — Doha, Qatar
            </p>
            <h1
              className="text-5xl md:text-7xl lg:text-[6.5rem] leading-[1.05] tracking-tight"
              style={{ color: ALABASTER }}
            >
              Where Design<br />Meets Quality.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.9 }}
            className="flex flex-col items-start md:items-end gap-4 pb-2"
          >
            <p
              className="text-base md:text-lg font-normal max-w-xs md:text-right leading-relaxed"
              style={{ color: `${ALABASTER}99` }}
            >
              Design & Build specialists delivering complete, quality solutions for discerning clients.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 hover:gap-5"
              style={{ color: TAUPE, borderBottom: `1px solid ${TAUPE}` }}
            >
              Start a conversation <MoveRight size={14} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── Brand Strip ── */}
      <div
        className="py-5 px-6 md:px-14 flex items-center justify-center gap-10 md:gap-20 flex-wrap"
        style={{ background: CRIMSON }}
      >
        {["Design & Build", "Quality", "Complete Solution"].map((val) => (
          <span
            key={val}
            className="text-xs uppercase tracking-[0.28em]"
            style={{ color: DARK_VANILLA }}
          >
            {val}
          </span>
        ))}
      </div>

      {/* ── About ── */}
      <section id="about" className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-center">
          <div className="md:col-span-5">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.2em] mb-6" style={{ color: TAUPE }}>
                Who We Are
              </p>
              <HRule />
              <h2
                className="text-3xl md:text-5xl leading-tight mb-8"
                style={{ fontFamily: "'Amiri', serif" }}
              >
                A leading studio where vision becomes reality.
              </h2>
              <p className="text-base leading-relaxed mb-5" style={{ color: `${EERIE}99` }}>
                Harmonia is a leading brand in the construction and interior design industry, offering high-end services to discerning clients seeking quality and innovation in every detail of their homes or workspaces.
              </p>
              <p className="text-base leading-relaxed mb-12" style={{ color: `${EERIE}99` }}>
                We believe in transforming our clients' visions into tangible reality, focusing on the highest standards of quality in interior and exterior finishes — from the first concept sketch through the final construction handover.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 hover:gap-5"
                style={{ color: CRIMSON, borderBottom: `1px solid ${CRIMSON}` }}
              >
                Discuss a project <MoveRight size={14} />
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
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-10">
                  <img
                    src={brandBrochure}
                    alt="Harmonia collateral"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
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
        style={{ background: EERIE, color: ALABASTER }}
      >
        <div className="max-w-screen-2xl mx-auto">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>
              Our Process
            </p>
            <HRule light />
            <h2
              className="text-3xl md:text-5xl leading-tight mb-20 md:mb-28 max-w-xl"
              style={{ fontFamily: "'Amiri', serif" }}
            >
              From first concept to final handover.
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-14">
            {services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div
                  className="pt-6"
                  style={{ borderTop: `1px solid ${ALABASTER}22` }}
                >
                  <span
                    className="text-xs tracking-[0.2em] mb-5 block"
                    style={{ color: TAUPE }}
                  >
                    {service.step}
                  </span>
                  <h3
                    className="text-xl mb-4"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: `${ALABASTER}70` }}
                  >
                    {service.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <section id="portfolio" className="py-28 md:py-48 px-6 md:px-14 max-w-screen-2xl mx-auto">
        <FadeIn>
          <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>
            Selected Works
          </p>
          <HRule />
          <h2
            className="text-3xl md:text-5xl leading-tight mb-20 md:mb-28 max-w-xl"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            Projects built with precision and purpose.
          </h2>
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
                    alt="Warm residential living space"
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
            <div className="md:col-span-4 order-1 md:order-2">
              <FadeIn delay={0.2}>
                <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>Residential</span>
                <h3 className="text-3xl mt-3 mb-4" style={{ fontFamily: "'Amiri', serif" }}>Al Rayyan Villa</h3>
                <p className="text-sm leading-relaxed" style={{ color: `${EERIE}80` }}>
                  A sanctuary of refined calm featuring warm stone surfaces, bespoke joinery, and a harmonious neutral palette that invites natural light to shape the interior experience.
                </p>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-4">
              <FadeIn>
                <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>Commercial</span>
                <h3 className="text-3xl mt-3 mb-4" style={{ fontFamily: "'Amiri', serif" }}>West Bay Executive Suite</h3>
                <p className="text-sm leading-relaxed" style={{ color: `${EERIE}80` }}>
                  A sophisticated corporate environment balancing authority and approachability — dark marble surfaces, curated lighting, and precision millwork throughout.
                </p>
              </FadeIn>
            </div>
            <div className="md:col-span-8">
              <FadeIn delay={0.2}>
                <div className="aspect-[4/3] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    src={portfolio2}
                    alt="Corporate interior"
                    className="w-full h-full object-cover"
                  />
                </div>
              </FadeIn>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <FadeIn>
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  src={portfolio3}
                  alt="Hospitality interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>Hospitality</span>
              <h3 className="text-2xl mt-2" style={{ fontFamily: "'Amiri', serif" }}>Pearl Tower Lobby</h3>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  src={portfolio4}
                  alt="Luxury residential bedroom"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs uppercase tracking-[0.18em]" style={{ color: TAUPE }}>Residential</span>
              <h3 className="text-2xl mt-2" style={{ fontFamily: "'Amiri', serif" }}>Lusail Private Residence</h3>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Identity / Materials ── */}
      <section style={{ background: DARK_VANILLA }}>
        <div className="max-w-screen-2xl mx-auto px-6 md:px-14 py-28 md:py-48">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center">
            <FadeIn>
              <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: CRIMSON }}>
                Design & Build
              </p>
              <HRule />
              <h2
                className="text-3xl md:text-5xl leading-tight mb-8"
                style={{ fontFamily: "'Amiri', serif", color: EERIE }}
              >
                Bespoke furniture and materials of uncompromising quality.
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: `${EERIE}88` }}>
                A space is only as strong as its smallest detail. Our team sources the finest honed stone, curated textiles, and sustainably crafted timber — every material chosen for its integrity and lasting beauty.
              </p>
              <p className="text-base leading-relaxed" style={{ color: `${EERIE}88` }}>
                From concept through construction, we deliver complete solutions that reflect the highest standards in both interior design and build execution.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={brandEnvelope}
                    alt="Harmonia brand material"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden mt-8">
                  <img
                    src={materialsImg}
                    alt="Interior materials"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Brand Statement ── */}
      <div
        className="py-28 px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-12"
        style={{ background: CRIMSON }}
      >
        <FadeIn className="max-w-2xl">
          <h2
            className="text-3xl md:text-5xl leading-tight"
            style={{ fontFamily: "'Amiri', serif", color: ALABASTER }}
          >
            Transforming visions into built reality since 2025.
          </h2>
        </FadeIn>
        <FadeIn delay={0.2}>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] pb-1 whitespace-nowrap transition-all duration-300 hover:gap-5"
            style={{ color: DARK_VANILLA, borderBottom: `1px solid ${DARK_VANILLA}` }}
          >
            Get in touch <MoveRight size={14} />
          </a>
        </FadeIn>
      </div>

      {/* ── Contact ── */}
      <section id="contact" className="py-28 md:py-48 px-6 md:px-14" style={{ background: EERIE }}>
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-28">
          <FadeIn>
            <p className="text-xs uppercase tracking-[0.25em] mb-4" style={{ color: TAUPE }}>
              Contact
            </p>
            <HRule light />
            <h2
              className="text-4xl md:text-5xl leading-tight mb-10"
              style={{ fontFamily: "'Amiri', serif", color: ALABASTER }}
            >
              Let's bring your vision to life.
            </h2>
            <p className="text-base leading-relaxed mb-14" style={{ color: `${ALABASTER}70` }}>
              We take on a select number of commissions each year. Reach out to discuss your project and discover how Harmonia can deliver a complete design and build solution.
            </p>

            <div className="space-y-6">
              {[
                { icon: <MapPin size={16} />, label: "Ten Works Business Center, First Floor,\nDoha Souq Mall, Doha, Qatar" },
                { icon: <Phone size={16} />, label: "+974 4496 5428 (Land) · +974 6649 0902 (Mobile)" },
                { icon: <Mail size={16} />, label: "info@harmonia-construction.com" },
              ].map(({ icon, label }, i) => (
                <div key={i} className="flex items-start gap-4">
                  <span style={{ color: TAUPE, marginTop: 2 }}>{icon}</span>
                  <span className="text-sm leading-relaxed whitespace-pre-line" style={{ color: `${ALABASTER}80` }}>{label}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <img
                src={brandSignature}
                alt="Ahmed Hashim — CEO, Harmonia"
                className="w-full max-w-sm opacity-80"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
              {[
                { id: "name", label: "Full Name", type: "text", placeholder: "Your full name" },
                { id: "email", label: "Email Address", type: "email", placeholder: "your@email.com" },
                { id: "phone", label: "Phone", type: "tel", placeholder: "+974 ..." },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label
                    htmlFor={id}
                    className="block text-xs uppercase tracking-[0.2em] mb-3"
                    style={{ color: TAUPE }}
                  >
                    {label}
                  </label>
                  <input
                    type={type}
                    id={id}
                    data-testid={`input-${id}`}
                    className="w-full bg-transparent py-3 outline-none transition-colors"
                    style={{
                      borderBottom: `1px solid ${ALABASTER}30`,
                      color: ALABASTER,
                    }}
                    placeholder={placeholder}
                    onFocus={(e) => (e.currentTarget.style.borderBottomColor = TAUPE)}
                    onBlur={(e) => (e.currentTarget.style.borderBottomColor = `${ALABASTER}30`)}
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs uppercase tracking-[0.2em] mb-3"
                  style={{ color: TAUPE }}
                >
                  Project Details
                </label>
                <textarea
                  id="message"
                  data-testid="input-message"
                  rows={4}
                  className="w-full bg-transparent py-3 outline-none transition-colors resize-none"
                  style={{
                    borderBottom: `1px solid ${ALABASTER}30`,
                    color: ALABASTER,
                  }}
                  placeholder="Tell us about your space, project type, and timeline..."
                  onFocus={(e) => (e.currentTarget.style.borderBottomColor = TAUPE)}
                  onBlur={(e) => (e.currentTarget.style.borderBottomColor = `${ALABASTER}30`)}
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
                Submit Inquiry
              </button>
            </form>
          </FadeIn>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        className="py-10 px-6 md:px-14"
        style={{ background: "#0c1012", color: ALABASTER }}
      >
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="text-xl tracking-[0.14em] font-bold uppercase mb-1" style={{ fontFamily: "'Amiri', serif" }}>
              Harmonia
            </div>
            <div className="text-xs tracking-[0.18em] uppercase" style={{ color: TAUPE }}>
              Construction & Interior Design
            </div>
          </div>
          <div
            className="flex flex-col md:flex-row gap-4 md:gap-10 text-xs text-center"
            style={{ color: `${ALABASTER}50` }}
          >
            <span>Ten Works Business Center, Doha, Qatar</span>
            <span>info@harmonia-construction.com</span>
            <span>www.harmonia-construction.com</span>
          </div>
          <div className="text-xs" style={{ color: `${ALABASTER}35` }}>
            &copy; {new Date().getFullYear()} Harmonia Build Interior Design
          </div>
        </div>
      </footer>
    </main>
  );
}
