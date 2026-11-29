import { motion } from "framer-motion";
import { profile } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { fadeUp, stagger } from "./Section";

export default function Hero() {
  const socials = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
  ].filter((s) => s.href);

  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-7">
        <motion.p variants={fadeUp} className="text-base text-muted">
          {profile.name}, {profile.location}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mt-4 font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
        >
          {profile.headline}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {profile.intro}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper"
          >
            Lihat proyek
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
          >
            Hubungi saya
          </motion.a>
          {profile.cv && (
            <motion.a
              href={`${import.meta.env.BASE_URL}${profile.cv}`}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              Unduh CV
            </motion.a>
          )}
        </motion.div>

        <motion.ul variants={fadeUp} className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-brand"
              >
                <Icon size={18} />
                {label}
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.figure
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
      >
        <motion.div
          whileHover={{ y: -6, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="aspect-[4/5] overflow-hidden rounded-lg border border-line bg-[#0a0f1a] sm:aspect-square lg:aspect-[4/5]"
        >
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={`Foto ${profile.name}`}
            className="h-full w-full object-cover object-top"
          />
        </motion.div>
        <figcaption className="mt-3 font-display text-base italic text-muted">{profile.figureCaption}</figcaption>
      </motion.figure>
    </section>
  );
}
