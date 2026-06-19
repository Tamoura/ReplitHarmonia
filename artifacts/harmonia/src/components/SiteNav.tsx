import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const ALABASTER = "#EFEBE1";
const EERIE_DEEP = "#0A0D0F";

const navLabels = {
  en: ["About", "Services", "Portfolio", "Contact"],
  ar: ["من نحن", "خدماتنا", "أعمالنا", "تواصل"],
};

const navAnchors = ["/#about", "/#services", "/#portfolio", "/#contact"];

export default function SiteNav() {
  const { lang, dark, toggleLang, toggleDark } = useSite();
  const [location] = useLocation();
  const isHome = location === "/";
  const labels = navLabels[lang];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-14 py-5 transition-all duration-500"
      style={{
        color: ALABASTER,
        background: scrolled ? `${EERIE_DEEP}F2` : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(239,235,225,0.08)" : "none",
        textShadow: scrolled ? "none" : "0 1px 12px rgba(0,0,0,0.55)",
      }}
    >
      <Link
        href="/"
        style={{ fontFamily: "'Amiri', Georgia, serif" }}
        className="cursor-pointer leading-none"
      >
        <span className="block text-xl md:text-2xl tracking-[0.14em] font-bold uppercase">
          Harmonia Build
        </span>
        <span className="block text-[0.6rem] md:text-xs tracking-[0.3em] uppercase mt-1" style={{ color: "#B18E6B" }}>
          Interior Design
        </span>
      </Link>

      <div className="flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex gap-9 text-sm font-medium tracking-[0.14em] uppercase">
          {labels.map((item, i) => (
            isHome ? (
              <a
                key={i}
                href={navAnchors[i].replace("/#", "#")}
                className="hover:opacity-60 transition-opacity duration-300"
              >
                {item}
              </a>
            ) : (
              <Link
                key={i}
                href={navAnchors[i]}
                className="hover:opacity-60 transition-opacity duration-300"
              >
                {item}
              </Link>
            )
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            data-testid="toggle-lang"
            onClick={toggleLang}
            className="text-xs tracking-[0.15em] uppercase px-2.5 py-1 border transition-opacity duration-300 hover:opacity-70"
            style={{ borderColor: "currentColor", fontFamily: "'Amiri', Georgia, serif" }}
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <button
            data-testid="toggle-dark"
            onClick={toggleDark}
            className="hover:opacity-70 transition-opacity duration-300 flex items-center"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
