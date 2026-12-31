import { education, certificates, posts } from "../data/content";

function Heading({ children }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <h2 className="text-3xl font-bold">{children}</h2>
      <div className="h-[1px] flex-1 bg-white/10"></div>
    </div>
  );
}

const card = "bg-[#08243a] border border-white/10 rounded-3xl p-8";

export function Education() {
  if (!education.length) return null;
  return (
    <section id="education" className="px-8 lg:px-16 py-20">
      <Heading>Education</Heading>
      <div className="grid md:grid-cols-2 gap-6">
        {education.map((e) => (
          <div key={e.title} className={card}>
            <span className="text-green-400 text-sm">{e.year}</span>
            <h3 className="text-xl font-bold mt-2">{e.title}</h3>
            <p className="text-white/50">{e.place}</p>
            {e.desc && <p className="text-white/70 mt-3">{e.desc}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Certificates() {
  if (!certificates.length) return null;
  return (
    <section id="certificates" className="px-8 lg:px-16 py-20">
      <Heading>Certificates</Heading>
      <div className="grid md:grid-cols-3 gap-6">
        {certificates.map((c) => (
          <div key={c.title} className={card}>
            <h3 className="text-lg font-bold">{c.title}</h3>
            <p className="text-white/50 mt-1">
              {c.issuer} · {c.year}
            </p>
            {c.link && (
              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="text-green-400 text-sm mt-4 inline-block"
              >
                View certificate →
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Blog() {
  if (!posts.length) return null;
  return (
    <section id="blog" className="px-8 lg:px-16 py-20">
      <Heading>Blog</Heading>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((p) => (
          <a
            key={p.title}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className={`${card} hover:border-green-500 transition block`}
          >
            <span className="text-green-400 text-sm">{p.date}</span>
            <h3 className="text-lg font-bold mt-2">{p.title}</h3>
            <p className="text-white/60 mt-3">{p.summary}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
