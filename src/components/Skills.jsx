import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiJavascript,
  SiSocketdotio,
  SiFirebase,
  SiVercel,
  SiPostman,
} from "react-icons/si";

const stack = [
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: FaReact },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Express", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "Socket.IO", icon: SiSocketdotio },
  { name: "Firebase", icon: SiFirebase },
  { name: "Git", icon: FaGitAlt },
  { name: "GitHub", icon: FaGithub },
  { name: "Postman", icon: SiPostman },
  { name: "Vercel", icon: SiVercel },
];

export default function Skills() {
  return (
    <section id="skills" className="px-8 lg:px-16 py-20">
      <div className="flex items-center gap-4 mb-10">
        <h2 className="text-3xl font-bold">Tech Stack</h2>
        <div className="h-[1px] flex-1 bg-white/10"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
        {stack.map(({ name, icon: Icon }, i) => (
          <motion.div
            key={name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -4 }}
            className="bg-[#08243a] border border-white/10 hover:border-green-500 rounded-2xl p-6 flex flex-col items-center gap-3 transition"
          >
            <Icon className="text-4xl text-green-400" />
            <span className="text-sm text-white/70">{name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
