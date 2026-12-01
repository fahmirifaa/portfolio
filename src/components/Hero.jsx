import { motion } from "framer-motion";
import { profile } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon, DownloadIcon } from "./Icons";
import { fadeUp, stagger } from "./Section";

const socials = [
  { label: "GitHub", href: profile.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
].filter((s) => s.href);

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-6 pb-20 pt-16 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-28">
      <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-7">
        <motion.p variants={fadeUp} className="flex items-center gap-2 text-xs text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          Tersedia untuk magang
        </motion.p>

        <motion.p variants={fadeUp} className="mt-8 text-sm text-muted">
          {profile.name}, {profile.location}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mt-3 font-display text-[2.6rem] font-medium leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        >
          {profile.headline.split(" ").map((word, i) => (
            <span key={`${word}-${i}`} className="mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.55, delay: 0.12 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {profile.intro}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projects"
            className="rounded-lg bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-brand"
          >
            Lihat proyek
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-line px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand"
          >
            Hubungi saya
          </a>
        </motion.div>

        <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-brand"
              >
                <Icon size={18} />
                {label}
              </a>
            </li>
          ))}
          {profile.cv && (
            <li>
              <a
                href={`${import.meta.env.BASE_URL}${profile.cv}`}
                download
                className="inline-flex items-center gap-2 transition-colors hover:text-brand"
              >
                <DownloadIcon size={18} />
                Unduh CV
              </a>
            </li>
          )}
        </motion.ul>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line bg-surface sm:aspect-square lg:aspect-[4/5]">
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={`Foto ${profile.name}`}
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-md border border-white/20 bg-black/40 px-2 py-1 font-mono text-xs text-white">
            Informatika · UIN Banten
          </span>
        </div>
        <figcaption className="mt-3 text-sm text-muted">{profile.figureCaption}</figcaption>
      </motion.figure>
    </section>
  );
}
