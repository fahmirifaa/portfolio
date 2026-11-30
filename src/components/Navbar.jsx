import { useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Palette } from "lucide-react";
import { profile, nav } from "../data";
import { MenuIcon, CloseIcon } from "./Icons";

const THEMES = ["light", "dark", "forest", "sunset"];
const LABELS = { light: "Terang", dark: "Malam", forest: "Hutan", sunset: "Senja" };

export default function Navbar({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const nextTheme = () => onThemeChange(THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Navigasi utama">
        <motion.a
          href="#home"
          whileHover={{ scale: 1.06 }}
          className="flex items-center gap-2.5"
          aria-label={`${profile.name}, ke beranda`}
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-to-tr from-brand via-brand/60 to-transparent p-[1.5px] shadow-lg shadow-brand/20">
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
              <a href={item.href} className="text-sm text-muted transition-colors hover:text-brand">
                {item.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={nextTheme}
            whileTap={{ scale: 0.92 }}
            aria-label={`Ganti tema, sekarang ${LABELS[theme]}`}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-3 text-xs font-medium text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <Palette size={16} />
            <span className="hidden sm:inline">{LABELS[theme]}</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.92 }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="relative z-10 grid h-11 w-11 select-none place-items-center rounded-full border border-line bg-surface/40 text-ink touch-manipulation transition-colors hover:border-brand md:hidden"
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
