import { motion } from "framer-motion";
import { skillGroups } from "../data";
import Section, { fadeUp, stagger } from "./Section";

// Skill level bar: simple, quiet, no gradients or glows.
function SkillBar({ level }) {
  return (
    <div className="mt-1 flex items-center gap-2">
      <div
        className="h-1 flex-1 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`tingkat ${level}%`}
      >
        <div className="h-full rounded-full bg-brand" style={{ width: `${level}%` }} />
      </div>
      <span className="font-mono text-[11px] tabular-nums text-muted">{level}%</span>
    </div>
  );
}

export default function Skills() {
  return (
    <Section id="skills" title="Keahlian">
      <motion.div variants={stagger} className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-2">
        {skillGroups.map((g) => (
          <motion.div
            key={g.title}
            variants={fadeUp}
            className="rounded-xl border border-line bg-surface/40 p-5 transition-colors hover:border-brand/50"
          >
            <span aria-hidden="true" className="mb-4 block h-0.5 w-8 rounded-full bg-brand" />
            <h3 className="font-display text-2xl font-medium sm:text-3xl">{g.title}</h3>
            <ul className="mt-5 space-y-4 text-muted">
              {g.items.map((item) => (
                <li key={item.name}>
                  <span className="block text-base leading-snug text-ink/90">{item.name}</span>
                  <SkillBar level={item.level} />
                </li>
              ))}
            </ul>
            {g.proof?.length > 0 && (
              <div className="mt-5 border-t border-line pt-3">
                <p className="font-mono text-xs text-muted">Bukti</p>
                <ul className="mt-2 grid grid-cols-2 gap-2">
                  {g.proof.map((p) => (
                    <li key={p.slug}>
                      <a
                        href={`#project-${p.slug}`}
                        className="group block overflow-hidden rounded-lg border border-line transition-colors hover:border-brand"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}${p.image}`}
                          alt={p.label}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover object-top"
                        />
                        <span className="block truncate px-2 py-1 text-xs text-muted group-hover:text-brand">
                          {p.label}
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
      <p className="mt-8 text-xs text-muted">
        Persentase = estimasi pribadi berdasarkan proyek & praktik, bukan sertifikasi resmi.
      </p>
    </Section>
  );
}
