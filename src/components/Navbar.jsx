import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Palette } from "lucide-react";
import { profile, nav } from "../data";
import { MenuIcon, CloseIcon } from "./Icons";

const THEMES = ["light", "dark", "forest", "sunset", "navy"];
const LABELS = { light: "Terang", dark: "Malam", forest: "Hutan", sunset: "Senja", navy: "Navy" };
const SECTION_IDS = ["about", "skills", "projects", "publications", "journey", "contact"];

export default function Navbar({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const nextTheme = () => onThemeChange(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);

  // Garis bawah nav mengikuti section yang sedang dibaca.
  useEffect(() => {
    const onScroll = () => {
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = `#${id}`;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label="Navigasi utama">
        <motion.a
          href="#home"
          className="flex items-center gap-2.5"
          aria-label={`${profile.name}, ke beranda`}
        >
          <span className="flex h-8 w-8 shrink-0 overflow-hidden rounded-full border border-brand/60 p-[2px]">
            <img
              src={`${import.meta.env.BASE_URL}${profile.photo}`}
              alt=""
              className="h-full w-full rounded-full object-cover object-[center_20%] ring-1 ring-paper"
            />
          </span>
          <span className="font-display text-xl font-semibold leading-none tracking-tight">
            {profile.shortName}<span className="text-brand">.</span>
          </span>
        </motion.a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((item, i) => (
            <motion.li
              key={item.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <a
                href={item.href}
                aria-current={active === item.href ? "location" : undefined}
                className="relative inline-block text-sm text-muted transition-colors hover:text-brand"
              >
                {item.label}
                {active === item.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-2 h-px bg-brand"
                  />
                )}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={nextTheme}
            whileTap={{ scale: 0.98 }}
            aria-label={`Ganti tema, sekarang ${LABELS[theme]}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-3 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <Palette size={18} />
            <span className="hidden sm:inline">{LABELS[theme]}</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.98 }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="relative z-10 grid h-11 w-11 select-none place-items-center rounded-lg border border-line text-ink touch-manipulation transition-colors hover:border-brand md:hidden"
          >
            <span className="pointer-events-none">{open ? <CloseIcon /> : <MenuIcon />}</span>
          </motion.button>
        </div>
      </nav>

      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="h-0.5 w-full origin-left bg-brand"
        aria-hidden="true"
      />

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-10 overflow-hidden border-t border-line bg-paper px-5 py-2 md:hidden"
          >
            {nav.map((item) => (
              <li key={item.href} className="border-b border-line last:border-0">
                <a href={item.href} onClick={() => setOpen(false)} className="block py-3 text-base">
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
