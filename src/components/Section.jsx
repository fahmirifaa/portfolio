import { motion } from "framer-motion";

// Variants bersama untuk animasi muncul saat section masuk viewport.
export const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

export const draw = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Daftar nomor section per halaman (dari navigasi)
const SECTION_NUMBERS = {
  about: "01",
  skills: "02",
  projects: "03",
  publications: "04",
  journey: "05",
  contact: "06",
};

// Pembungkus bagian: judul di kiri, isi di kanan (desktop); bertumpuk di mobile.
export default function Section({ id, title, children }) {
  const num = SECTION_NUMBERS[id] || "";
  return (
    <section id={id} className="border-t border-line">
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:py-24 lg:grid-cols-12 lg:gap-10"
      >
        <motion.div variants={fadeUp} className="lg:col-span-3">
          <motion.span
            variants={draw}
            aria-hidden="true"
            className="mb-5 block h-px w-10 origin-left bg-accent"
          />
          {num && (
            <p className="font-mono text-xs text-muted mb-2">{num} —</p>
          )}
          <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
        </motion.div>
        <motion.div variants={fadeUp} className="lg:col-span-9">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
