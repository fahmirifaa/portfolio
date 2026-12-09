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
      <motion.ol
        className="relative ms-2 max-w-2xl"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.span
          aria-hidden="true"
          variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } }}
          className="absolute inset-y-0 start-0 w-px origin-top bg-line"
        />
        {timeline.map((item) => {
          const org = item.type === "Organisasi";
          return (
            <motion.li
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
              }}
              className="relative pb-10 ps-8 last:pb-0"
            >
              <motion.span
                variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.3, delay: 0.1 } } }}
                className={`absolute -start-[6px] top-2 h-3 w-3 rounded-full border-2 bg-paper ${org ? "border-accent" : "border-brand"}`}
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm text-muted">{item.period}</p>
                {item.type && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-[11px] text-muted">
                    <span className={`h-1.5 w-1.5 rounded-full ${org ? "bg-accent" : "bg-brand"}`} aria-hidden="true" />
                    {item.type}
                  </span>
                )}
              </div>
              <h3 className="mt-1 font-display text-xl font-medium">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.description}</p>
            </motion.li>
          );
        })}
      </motion.ol>

      <h3 className="mt-14 font-display text-2xl font-medium">Sertifikat yang saya raih</h3>
      <ol className="mt-6 grid max-w-5xl grid-cols-2 items-start gap-3 sm:gap-x-8 sm:gap-y-6">
        {certifications.map((cert, i) => (
          <li key={cert.name} className="border-t border-line py-5">
            <button
              type="button"
              onClick={() => setPhoto(cert)}
              aria-label={`Lihat foto sertifikat ${cert.name}`}
              className="group block w-full overflow-hidden rounded-lg border border-line"
            >
              <img
                src={src(cert.image)}
                alt={`Sertifikat ${cert.name} atas nama Ahmad Fahmirifa Fahrurozi`}
                loading="lazy"
                width="1200"
                height="849"
                className="aspect-[1200/849] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="mt-3 flex gap-3">
              <span className="font-mono text-xs leading-5 text-muted" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-medium leading-snug">{cert.name}</p>
                <p className="mt-0.5 text-sm text-muted">{cert.issuer}</p>
                <p className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-muted">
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
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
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
              </div>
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
