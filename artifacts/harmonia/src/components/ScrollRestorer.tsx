import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

const scrollMap: Record<string, number> = {};

export default function ScrollRestorer() {
  const [location] = useLocation();
  const prevLocation = useRef(location);
  const isPopping = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopping.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (location === prevLocation.current) return;

    if (isPopping.current) {
      const saved = scrollMap[location] ?? 0;
      requestAnimationFrame(() => window.scrollTo(0, saved));
      isPopping.current = false;
    } else {
      scrollMap[prevLocation.current] = window.scrollY;
      window.scrollTo(0, 0);
    }

    prevLocation.current = location;
  }, [location]);

  useEffect(() => {
    const save = () => {
      scrollMap[location] = window.scrollY;
    };
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [location]);

  return null;
}
