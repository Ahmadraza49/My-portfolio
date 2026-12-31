import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";

const filters = ["All", ...new Set(projects.map((p) => p.category))];

function Links({ project, className = "" }) {
  const base = "px-4 py-2 rounded-full";
  return (
    <div className={`flex gap-4 ${className}`}>
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className={`${base} bg-green-500 text-black`}
        >
          Visit Live Site
        </a>
      ) : (
        <span className={`${base} bg-white/10 text-white/40`}>Live soon</span>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={`${base} border border-white/20`}
        >
          GitHub
        </a>
      )}
    </div>
  );
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#08243a] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 object-cover object-top"
        />
        <div className="p-8">
          <div className="flex justify-between items-start gap-4">
            <div>
              <span className="inline-block bg-green-500/10 text-green-400 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                {project.category}
              </span>
              <h3 className="text-2xl font-bold mt-3">{project.title}</h3>
              {project.client && (
                <p className="text-white/50 text-sm mt-1">{project.client}</p>
              )}
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="text-2xl leading-none text-white/60 hover:text-white"
            >
              ×
            </button>
          </div>
          <p className="text-white/70 mt-4 leading-7">{project.details}</p>

          <h4 className="font-semibold mt-6 mb-2">Key features</h4>
          <ul className="space-y-1 text-white/70">
            {project.features.map((f) => (
              <li key={f}>✅ {f}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className="bg-green-500/10 text-green-400 text-sm px-3 py-1 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>

          <Links project={project} className="mt-8" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const shown = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="projects" className="px-8 lg:px-16 py-20">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl font-bold">Featured Client Projects</h2>
        <div className="h-[1px] flex-1 bg-white/10"></div>
      </div>
      <p className="text-white/60 max-w-2xl -mt-4 mb-8">
        Websites I designed and built for clients, all live online.
      </p>

      <div className="flex flex-wrap gap-3 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 rounded-full border transition ${
              filter === f
                ? "bg-green-500 text-black border-green-500"
                : "border-white/20 hover:border-green-500"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {shown.map((project) => (
          <motion.div
            layout
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            key={project.title}
            className="bg-[#08243a] border border-white/10 rounded-3xl overflow-hidden hover:border-green-500 transition"
          >
            <img
              src={project.image}
              alt={`${project.title} homepage`}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover object-top"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <p className="text-white/60 mt-3">{project.desc}</p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-green-500/10 text-green-400 text-sm px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-6">
                <button
                  onClick={() => setSelected(project)}
                  className="text-green-400 hover:underline"
                >
                  Details →
                </button>
                <Links project={project} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <Modal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
