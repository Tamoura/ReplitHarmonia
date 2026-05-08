import { Link, useLocation } from "wouter";
import { Moon, Sun } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const ALABASTER = "#EFEBE1";
const TAUPE = "#B18E6B";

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

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-14 py-6"
      style={{ mixBlendMode: "difference", color: ALABASTER }}
    >
      <Link
        href="/"
        style={{ fontFamily: "'Amiri', Georgia, serif" }}
        className="cursor-pointer"
      >
        <span className="text-2xl tracking-[0.12em] font-bold uppercase">Harmonia</span>
      </Link>

      <div className="flex items-center gap-6 md:gap-10">
        <div className="hidden md:flex gap-8 text-xs font-normal tracking-[0.16em] uppercase">
          {labels.map((item, i) => (
            isHome ? (
              <a
                key={i}
                href={navAnchors[i].replace("/#", "#")}
                className="hover:opacity-50 transition-opacity duration-300"
              >
                {item}
              </a>
            ) : (
              <Link
                key={i}
                href={navAnchors[i]}
                className="hover:opacity-50 transition-opacity duration-300"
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
            className="text-xs tracking-[0.15em] uppercase px-2 py-1 border transition-opacity duration-300 hover:opacity-60"
            style={{ borderColor: "currentColor", fontFamily: "'Amiri', Georgia, serif" }}
          >
            {lang === "en" ? "عربي" : "EN"}
          </button>
          <button
            data-testid="toggle-dark"
            onClick={toggleDark}
            className="hover:opacity-60 transition-opacity duration-300 flex items-center"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
