import { certifications, timeline } from "../data";
import Section from "./Section";

export default function Journey() {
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
        Kredensial yang tercatat di profil LinkedIn, semester 2025&ndash;2026.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li key={cert.name} className="rounded-xl border border-line bg-paper p-4">
            <p className="text-sm text-muted">
              {cert.issuer} &middot; {cert.year}
            </p>
            <p className="mt-1 font-medium leading-snug">{cert.name}</p>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
              >
                Lihat kredensial
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
