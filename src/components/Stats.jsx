import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const stats = [
  { number: "4+", label: "Projects" },
  { number: "3+", label: "Clients" },
  { number: "2+", label: "Years Experience" },
  { number: "100%", label: "Satisfaction" },
];

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const target = parseInt(value);
  const suffix = value.replace(/[0-9]/g, "");
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let cur = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => {
      cur = Math.min(target, cur + step);
      setN(cur);
      if (cur >= target) clearInterval(t);
    }, 40);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="px-8 lg:px-16 pb-24">
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-[#071d2b] border border-white/10 rounded-3xl p-8"
          >
            <h2 className="text-4xl font-bold text-green-400">
              <Counter value={item.number} />
            </h2>
            <p className="mt-2 text-white/60">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
