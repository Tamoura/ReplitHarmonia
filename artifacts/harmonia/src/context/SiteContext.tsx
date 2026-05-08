import React, { createContext, useContext, useState } from "react";

export type Lang = "en" | "ar";

interface SiteContextValue {
  lang: Lang;
  dark: boolean;
  setLang: (l: Lang) => void;
  setDark: (d: boolean) => void;
  toggleLang: () => void;
  toggleDark: () => void;
}

const SiteContext = createContext<SiteContextValue>({
  lang: "en",
  dark: false,
  setLang: () => {},
  setDark: () => {},
  toggleLang: () => {},
  toggleDark: () => {},
});

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);

  return (
    <SiteContext.Provider
      value={{
        lang,
        dark,
        setLang,
        setDark,
        toggleLang: () => setLang(l => l === "en" ? "ar" : "en"),
        toggleDark: () => setDark(d => !d),
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
