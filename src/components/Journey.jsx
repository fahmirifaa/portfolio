import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { certifications, timeline } from "../data";
import Section from "./Section";

export default function Journey() {
  const [photo, setPhoto] = useState(null);
  const src = (file) => `${import.meta.env.BASE_URL}${file}`;

  useEffect(() => {
    if (!photo) return;
    const onKey = (e) => e.key === "Escape" && setPhoto(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [photo]);

  return (
    <Section id="journey" title="Riwayat">
      <ol className="ms-2 max-w-2xl border-s border-line">
        {timeline.map((item) => (
          <li key={item.title} className="relative pb-10 ps-8 last:pb-0">
            <span className="absolute -start-[6px] top-2 h-3 w-3 rounded-full border-2 border-brand bg-paper" aria-hidden="true" />
            <p className="text-sm text-muted">{item.period}</p>
            <h3 className="mt-1 font-display text-xl font-medium">{item.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-14 font-display text-2xl font-medium">Sertifikat</h3>
      <p className="mt-2 max-w-xl text-muted">
        Kredensial yang tercatat di profil LinkedIn, semester 2025&ndash;2026. Setiap foto sertifikat bisa dibuka.
      </p>
      <ol className="mt-6 max-w-3xl border-t border-line">
        {certifications.map((cert, i) => (
          <li
            key={cert.name}
            className="grid gap-x-6 gap-y-2 border-b border-line py-5 sm:grid-cols-[2rem_minmax(0,1fr)_8.5rem] sm:items-start"
          >
            <span className="hidden font-mono text-xs leading-snug text-muted sm:block" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="font-medium leading-snug">
                <span className="mr-2 font-mono text-xs font-normal text-muted sm:hidden" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {cert.name}
              </p>
              <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-xs text-muted">
                <span>
                  Terbit <span className="text-ink">{cert.issued}</span>
                </span>
                {cert.expires && (
                  <span>
                    Kedaluwarsa <span className="text-ink">{cert.expires}</span>
                  </span>
                )}
                {cert.credentialId && (
                  <span className="break-all">
                    ID <span className="font-mono text-ink">{cert.credentialId}</span>
                  </span>
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:flex-col sm:items-end sm:gap-1.5">
              <button
                type="button"
                onClick={() => setPhoto(cert)}
                className="underline decoration-brand/40 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
              >
                Lihat foto sertifikat
              </button>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted underline underline-offset-4 transition-colors hover:text-brand"
                >
                  Verifikasi
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {photo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhoto(null)}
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
                <div>
                  <h3 className="font-display text-xl font-medium">{photo.name}</h3>
                  <p className="text-sm text-muted">{photo.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPhoto(null)}
                  className="rounded-md border border-line px-3 py-1 text-xs text-muted transition-colors hover:border-brand hover:text-brand"
                >
                  Tutup
                </button>
              </div>
              <img
                src={src(photo.image)}
                alt={`Sertifikat ${photo.name} atas nama Ahmad Fahmirifa Fahrurozi`}
                className="mt-4 w-full rounded-lg border border-line"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
