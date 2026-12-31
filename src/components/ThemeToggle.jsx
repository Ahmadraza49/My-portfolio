import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {
  const [light, setLight] = useState(
    () => localStorage.getItem("theme") === "light"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("theme", light ? "light" : "dark");
  }, [light]);

  return (
    <button
      onClick={() => setLight(!light)}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="p-2 rounded-full border border-white/20 hover:border-green-500 transition"
    >
      {light ? <FaMoon /> : <FaSun />}
    </button>
  );
}
