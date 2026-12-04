import { motion } from "framer-motion";
import { publications } from "../data";
import Section, { fadeUp, stagger } from "./Section";

export default function Publications() {
  const src = (file) => `${import.meta.env.BASE_URL}${file}`;

  return (
    <Section id="publications" title="Publikasi">
      <motion.ol variants={stagger} className="max-w-3xl border-t border-line">
        {publications.map((p) => (
          <motion.li key={p.slug} variants={fadeUp} className="border-b border-line py-6 first:pt-0 last:border-b-0">
            <p className="font-mono text-xs text-muted">
              {p.journal} · {p.volume} · {p.date} · {p.pages}
            </p>
            <h3 className="mt-2 font-display text-xl font-medium leading-snug">{p.title}</h3>
            <p className="mt-3 text-sm font-medium text-ink">Ringkasan</p>
            <p className="mt-1 max-w-2xl leading-relaxed text-muted">{p.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">Penulis: {p.authors}</p>
            <a
              href={src(p.pdf)}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:decoration-brand"
            >
              Baca PDF ↗
            </a>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  );
}
