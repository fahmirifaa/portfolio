import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { fadeUp, stagger } from "./Section";

const stats = [
  {
    value: 16,
    label: "Tab aktif CyberHunt",
    detail: "7 tab inti + 9 tab lanjutan",
    bars: [3, 5, 4, 7, 6, 8, 7, 9],
  },
  {
    value: 95.58,
    decimals: 2,
    suffix: "%",
    label: "Akurasi replikasi tumor",
    detail: "MobileNetV2 · MRI 4 kelas",
    bars: [4, 5, 6, 6, 7, 8, 8, 9],
  },
  {
    value: 21,
    label: "Studi terpilih SLR",
    detail: "Dari 132 record awal",
    bars: [2, 3, 4, 4, 5, 6, 7, 8],
  },
  {
    value: 5,
    label: "Format ekspor laporan",
    detail: "HTML · PDF · CSV · JSON · XML",
    bars: [3, 4, 5, 6, 7, 8, 9, 9],
  },
];

function StatCard({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const decimals = item.decimals ?? 0;
  const display = useTransform(count, (v) =>
    `${v.toLocaleString("id-ID", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}${item.suffix ?? ""}`,
  );

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      count.set(item.value);
      return;
    }
    const controls = animate(count, item.value, {
      duration: 1.5,
      delay: index * 0.12,
      ease: [0.2, 0.7, 0.2, 1],
    });
    return () => controls.stop();
  }, [inView, count, item.value, index]);

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 260, damping: 22 } }}
      className="group relative overflow-hidden rounded-2xl border border-line bg-surface/50 p-6 backdrop-blur transition-colors hover:border-brand/60"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/10 blur-2xl transition-opacity duration-500 group-hover:bg-brand/20" />
      <div className="flex items-start justify-between gap-3">
        <motion.p className="font-display text-5xl leading-none tracking-tight text-ink sm:text-6xl">{display}</motion.p>
        <span className="mt-1 text-sm text-brand" aria-hidden="true">↗</span>
      </div>
      <p className="mt-5 text-sm font-medium">{item.label}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">{item.detail}</p>
      <div className="mt-6 flex h-8 items-end gap-1" aria-hidden="true">
        {item.bars.map((h, i) => (
          <motion.span
            key={i}
            initial={{ height: 4 }}
            animate={inView ? { height: `${h * 3}px` } : { height: 4 }}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.05 }}
            className={`w-full rounded-sm ${i >= item.bars.length - 2 ? "bg-brand" : "bg-ink/15"}`}
          />
        ))}
      </div>
    </motion.article>
  );
}

export default function Stats() {
  return (
    <section id="impact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">Angka singkat</p>
            <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">Dampak yang bisa dihitung</h2>
          </motion.div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-muted">
            Empat metrik dari proyek AI dan keamanan jaringan yang gw bangun.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((item, index) => (
            <StatCard key={item.label} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
