import { motion } from "framer-motion";
import { skillGroups } from "../data";
import Section, { fadeUp, stagger } from "./Section";

export default function Skills() {
  return (
    <Section id="skills" title="Keahlian">
      <motion.div variants={stagger} className="grid gap-x-8 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((g) => (
          <motion.div
            key={g.title}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="border-t border-ink pt-4"
          >
            <h3 className="font-display text-xl font-medium">{g.title}</h3>
            <ul className="mt-4 space-y-2 text-muted">
              {g.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {g.proof?.length > 0 && (
              <div className="mt-5 border-t border-line pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-brand">Bukti</p>
                <ul className="mt-2 flex flex-wrap gap-3">
                  {g.proof.map((p) => (
                    <li key={p.slug}>
                      <a
                        href={`#project-${p.slug}`}
                        className="group block w-28 overflow-hidden rounded-lg border border-line bg-black/10 transition-colors hover:border-brand"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}${p.image}`}
                          alt={p.label}
                          loading="lazy"
                          className="h-16 w-full object-contain p-1"
                        />
                        <span className="block truncate px-2 py-1 text-[10px] text-muted group-hover:text-brand">
                          {p.label} ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
