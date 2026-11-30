import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, categories } from "../data";
import Section, { fadeUp, stagger } from "./Section";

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
            whileTap={{ scale: 0.94 }}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              active === c.id
                ? "border-brand bg-brand text-paper"
                : "border-line text-muted hover:border-brand hover:text-brand"
            }`}
          >
            {c.label}
          </motion.button>
        ))}
      </div>

      <motion.ul
        key={active}
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              id={`project-${p.slug}`}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl border border-line bg-surface/45 p-5 backdrop-blur transition-all"
            >
              <div className="flex flex-1 flex-col">
                <h3 className="font-display text-2xl font-medium leading-snug transition-colors group-hover:text-brand">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{p.type}</p>
                <button
                  type="button"
                  onClick={() => setPreview(p)}
                  className="mt-4 block w-full overflow-hidden rounded-lg border border-line bg-black/10"
                  aria-label={`Lihat bukti ${p.title}`}
                >
                  <img
                    src={src(p.image)}
                    alt={p.imageAlt}
                    loading="lazy"
                    className="h-48 w-full object-contain p-2 transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <span className="block border-t border-line px-3 py-2 text-left text-xs text-muted">
                    Lihat bukti gambar ↗
                  </span>
                </button>
              </div>

              <div className="mt-5 flex flex-1 flex-col">
                <p className="leading-relaxed">{p.description}</p>
                {p.result && (
                  <p className="mt-3 rounded-lg border-l-2 border-brand bg-brand/5 px-3 py-2 text-sm leading-relaxed">
                    <span className="font-semibold text-brand">Hasil: </span>{p.result}
                  </p>
                )}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {t}
                    </li>
                  ))}
                </ul>
                {(p.github || p.demo) && (
                  <div className="mt-4 flex gap-5 text-sm font-medium">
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
                  className="rounded-full border border-line px-3 py-1 text-xs text-muted hover:border-brand hover:text-brand"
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
