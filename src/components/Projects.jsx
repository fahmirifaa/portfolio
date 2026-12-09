import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, categories } from "../data";
import Section from "./Section";

export default function Projects() {
  const [active, setActive] = useState("all");
  const [preview, setPreview] = useState(null);
  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  const src = (file) => `${import.meta.env.BASE_URL}${file}`;

  // Kalau datang dari tombol "Bukti" di Skills, pastikan filter semua aktif
  // supaya kartu tujuannya benar-benar ada di DOM.
  useEffect(() => {
    const sync = () => {
      if (window.location.hash.startsWith("#project-")) setActive("all");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (!hash.startsWith("#project-")) return;
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
    return () => clearTimeout(timer);
  }, [active]);

  return (
    <Section id="projects" title="Proyek">
      <div role="group" aria-label="Filter proyek" className="mb-8 flex flex-wrap gap-2">
        {categories.map((c) => (
          <motion.button
            key={c.id}
            type="button"
            onClick={() => setActive(c.id)}
            aria-pressed={active === c.id}
            whileTap={{ scale: 0.98 }}
            className={`rounded-lg border px-4 py-1.5 text-sm transition-colors ${
              active === c.id
                ? "border-ink bg-ink text-paper"
                : "border-line text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {c.label}
          </motion.button>
        ))}
      </div>

      <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              layout
              key={p.slug}
              id={`project-${p.slug}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col rounded-xl border border-line bg-surface/50 p-3 transition-colors hover:border-brand/50 sm:p-5"
            >
              <div className="flex flex-1 flex-col">
                <h3 className="font-display text-base font-medium leading-snug transition-colors group-hover:text-brand sm:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-1 text-[11px] text-muted sm:text-sm">{p.type}</p>
                <button
                  type="button"
                  onClick={() => setPreview(p)}
                  className="relative mt-3 block w-full overflow-hidden rounded-lg border border-line transition-colors hover:border-brand sm:mt-4"
                  aria-label={`Lihat bukti ${p.title}`}
                >
                  <img
                    src={src(p.image)}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02] sm:aspect-[16/10] sm:p-3"
                  />
                  <span className="absolute right-1.5 top-1.5 rounded-md bg-paper/85 px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted backdrop-blur-sm sm:right-2 sm:top-2 sm:px-2 sm:py-1 sm:text-[11px]">
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">Bukti ↗</span>
                  </span>
                </button>
              </div>

              <div className="mt-3 flex flex-1 flex-col sm:mt-5">
                <p className="line-clamp-3 text-xs leading-relaxed sm:text-base sm:line-clamp-6">{p.description}</p>
                {p.result && (
                  <p className="mt-2 border-l-2 border-brand pl-2 text-[10px] leading-relaxed text-muted sm:mt-3 sm:pl-3 sm:text-sm">
                    <span className="font-medium text-ink">Hasil: </span>{p.result}
                  </p>
                )}
                {p.tags && p.tags.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-md border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted sm:px-2 sm:py-1 sm:text-xs">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
                {(p.github || p.demo) && (
                  <div className="mt-3 flex gap-3 text-xs font-medium sm:mt-4 sm:gap-5 sm:text-sm">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand">
                        Lihat kode
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-brand">
                        Buka demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[92vh] w-full max-w-4xl overflow-auto rounded-2xl border border-line bg-paper p-4 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-medium">{preview.title}</h3>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="rounded-md border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-brand hover:text-brand"
                >
                  Tutup
                </button>
              </div>
              <img src={src(preview.image)} alt={preview.imageAlt} className="mt-4 w-full rounded-lg border border-line" />
              <p className="mt-3 text-sm text-muted">
                <span className="font-semibold text-brand">Hasil: </span>{preview.result}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
