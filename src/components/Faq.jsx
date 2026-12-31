import { useState } from "react";
import { faqs } from "../data/content";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="px-8 lg:px-16 py-20">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl font-bold">FAQ</h2>
        <div className="h-[1px] flex-1 bg-white/10"></div>
      </div>

      <div className="space-y-4">
        {faqs.map((f, i) => (
          <div
            key={f.q}
            className="bg-[#08243a] border border-white/10 rounded-2xl overflow-hidden"
          >
            <button
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full flex justify-between items-center text-left p-6 font-semibold"
            >
              {f.q}
              <span className="text-green-400 text-xl">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <p className="px-6 pb-6 text-white/70 leading-7">{f.a}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
