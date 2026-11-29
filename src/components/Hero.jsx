import { motion, useMotionValue, useSpring } from "framer-motion";
import { profile, skillGroups } from "../data";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { fadeUp, stagger } from "./Section";

const chips = skillGroups.flatMap((g) => g.items);

export default function Hero() {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(rawY, { stiffness: 160, damping: 18 });

  const socials = [
    { label: "GitHub", href: profile.github, Icon: GitHubIcon },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    { label: "Email", href: `mailto:${profile.email}`, Icon: MailIcon },
  ].filter((s) => s.href);

  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawY.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rawX.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section id="home" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-28">
      <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-7">
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 text-xs font-medium text-muted backdrop-blur"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand" />
          Tersedia untuk magang
        </motion.span>

        <motion.p variants={fadeUp} className="mt-5 text-base text-muted">
          {profile.name}, {profile.location}
        </motion.p>
        <motion.h1
          variants={fadeUp}
          className="mt-4 bg-gradient-to-r from-brand via-ink to-brand bg-clip-text font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight text-transparent sm:text-6xl lg:text-7xl"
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
            className="rounded-full border border-line bg-surface/50 px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-brand hover:text-brand"
          >
            Hubungi saya
          </motion.a>
          {profile.cv && (
            <motion.a
              href={`${import.meta.env.BASE_URL}${profile.cv}`}
              download
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="rounded-full border border-line bg-surface/50 px-6 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-brand hover:text-brand"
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
        style={{ perspective: 900 }}
      >
        <motion.div
          onMouseMove={tilt}
          onMouseLeave={reset}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface/40 shadow-2xl shadow-black/20 backdrop-blur sm:aspect-square lg:aspect-[4/5]"
        >
          <img
            src={`${import.meta.env.BASE_URL}${profile.photo}`}
            alt={`Foto ${profile.name}`}
            className="h-full w-full object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/30 bg-black/30 px-3 py-1 text-xs text-white backdrop-blur">
            Informatika · UIN Banten
          </span>
        </motion.div>
        <figcaption className="mt-3 font-display text-base italic text-muted">{profile.figureCaption}</figcaption>
      </motion.figure>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="marquee col-span-full mt-2 border-y border-line py-3"
        aria-hidden="true"
      >
        <div className="marquee__track">
          {[...chips, ...chips].map((chip, i) => (
            <span key={`${chip}-${i}`} className="whitespace-nowrap px-5 text-xs uppercase tracking-widest text-muted">
              {chip} <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
