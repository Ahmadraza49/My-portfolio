import { useEffect, useState } from "react";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";

const USER = import.meta.env.VITE_GITHUB_USER || "Ahmadraza49";

// Repos left out of the "Latest repositories" cards.
const HIDDEN = ["Trove-Ecommerce"];

// Shown when a repo has no description on GitHub.
const DESCRIPTIONS = {
  "Recommended-E-commerce":
    "AI-powered multi-vendor marketplace with smart search, product recommendations, a chatbot, and seller and admin dashboards. Built with MERN and Gemini AI.",
  "real-estate":
    "Full-stack MERN real estate website with property search, favourites, viewing requests, a chat assistant and an admin dashboard.",
  "My-portfolio":
    "My personal portfolio website, built with React, Tailwind CSS and Framer Motion.",
};

export default function GithubStats() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    Promise.all([
      fetch(`https://api.github.com/users/${USER}`, { signal: ctrl.signal }),
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`, {
        signal: ctrl.signal,
      }),
    ])
      .then(async ([u, r]) => {
        if (!u.ok || !r.ok) throw new Error("GitHub API error");
        const user = await u.json();
        const repos = await r.json();
        const own = repos.filter((x) => !x.fork);
        setData({
          repos: user.public_repos,
          followers: user.followers,
          stars: own.reduce((s, x) => s + x.stargazers_count, 0),
          latest: own.filter((x) => !HIDDEN.includes(x.name)).slice(0, 3),
        });
      })
      .catch((e) => e.name !== "AbortError" && setFailed(true));
    return () => ctrl.abort();
  }, []);

  if (failed) return null;

  const items = data
    ? [
        { label: "Public Repos", value: data.repos },
        { label: "Total Stars", value: data.stars },
        { label: "Followers", value: data.followers },
      ]
    : [];

  return (
    <section id="github" className="px-8 lg:px-16 py-20">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl font-bold">GitHub Activity</h2>
        <div className="h-[1px] flex-1 bg-white/10"></div>
      </div>

      {!data ? (
        <p className="text-white/50">Loading GitHub stats...</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-3 gap-6">
            {items.map((i) => (
              <div
                key={i.label}
                className="bg-[#08243a] border border-white/10 rounded-3xl p-8"
              >
                <h3 className="text-4xl font-bold text-green-400">{i.value}</h3>
                <p className="text-white/60 mt-2">{i.label}</p>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-bold mt-10 mb-4">Latest repositories</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {data.latest.map((r) => (
              <a
                key={r.id}
                href={r.html_url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#08243a] border border-white/10 hover:border-green-500 rounded-3xl p-6 transition block"
              >
                <div className="flex items-center gap-2 font-semibold">
                  <FaGithub /> {r.name}
                </div>
                <p className="text-white/60 text-sm mt-3 min-h-10">
                  {r.description || DESCRIPTIONS[r.name] || "No description"}
                </p>
                <div className="flex gap-4 mt-4 text-sm text-white/60">
                  {r.language && <span>{r.language}</span>}
                  <span className="flex items-center gap-1">
                    <FaStar /> {r.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCodeBranch /> {r.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
