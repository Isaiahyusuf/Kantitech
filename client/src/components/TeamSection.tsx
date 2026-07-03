import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";

const TEAM = [
  { name: "Kwame Asante", role: "Founder & CEO", skills: "Strategy · Full Stack" },
  { name: "Lena Fischer", role: "Head of Engineering", skills: "Distributed Systems" },
  { name: "Rahul Mehta", role: "Lead AI Engineer", skills: "ML · LLMs" },
  { name: "Sofia Almeida", role: "Head of Design", skills: "Product · UX" },
  { name: "Chen Wei", role: "Blockchain Lead", skills: "Solidity · Rust" },
  { name: "Grace Muthoni", role: "Developer Success", skills: "Talent · Community" },
];

export default function TeamSection() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Team
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
            The people <span className="text-gradient">behind KantiTech.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 text-left hover:glass-strong transition-colors"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 flex items-center justify-center text-white font-semibold text-lg mb-4">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="text-white font-medium">{m.name}</h3>
              <p className="text-sm text-cyan-400">{m.role}</p>
              <p className="text-xs text-zinc-500 mt-1">{m.skills}</p>
              <div className="flex gap-3 mt-4 text-zinc-500">
                <Github size={16} className="hover:text-white transition-colors cursor-pointer" />
                <Linkedin size={16} className="hover:text-white transition-colors cursor-pointer" />
                <Twitter size={16} className="hover:text-white transition-colors cursor-pointer" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
