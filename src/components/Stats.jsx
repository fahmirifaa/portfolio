import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { fadeUp, stagger } from "./Section";

const stats = [
  { value: 16, label: "Tab aktif CyberHunt", detail: "7 inti + 9 lanjutan" },
  { value: 95.58, decimals: 2, suffix: "%", label: "Akurasi replikasi tumor", detail: "MobileNetV2 · MRI 4 kelas" },
  { value: 21, label: "Studi terpilih SLR", detail: "Dari 132 record awal" },
  { value: 5, label: "Format ekspor laporan", detail: "HTML · PDF · CSV · JSON · XML" },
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
      duration: 0.6,
      delay: index * 0.05,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, count, item.value, index]);

  return (
    <motion.article
      ref={ref}
      variants={fadeUp}
      className="border-t border-line pt-6"
    >
      <motion.p
        className={`font-mono text-4xl leading-none tabular-nums sm:text-5xl ${index === 0 ? "text-brand" : "text-ink"}`}
      >
        {display}
      </motion.p>
      <p className="mt-4 text-sm font-medium">{item.label}</p>
      <p className="mt-1 font-mono text-xs leading-relaxed text-muted">{item.detail}</p>
    </motion.article>
  );
}

export default function Stats() {
  return (
    <section id="impact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <motion.div variants={fadeUp}>
            <p className="font-mono text-xs text-muted">Angka singkat</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">Dampak yang bisa dihitung</h2>
          </motion.div>
          <motion.p variants={fadeUp} className="max-w-sm text-sm leading-relaxed text-muted">
            Empat metrik dari proyek AI dan keamanan jaringan yang saya bangun.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((item, index) => (
            <StatCard key={item.label} item={item} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
