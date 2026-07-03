import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Link2,
  Smartphone,
  Cloud,
  Blocks,
  Bot,
  Network,
  Gamepad2,
} from "lucide-react";

const AREAS = [
  { icon: Code2, label: "Full Stack Development" },
  { icon: BrainCircuit, label: "AI Solutions" },
  { icon: Link2, label: "Blockchain Development" },
  { icon: Smartphone, label: "Mobile Applications" },
  { icon: Cloud, label: "Cloud Infrastructure" },
  { icon: Blocks, label: "Web3 Products" },
  { icon: Bot, label: "Telegram Bots" },
  { icon: Network, label: "API Development" },
  { icon: Gamepad2, label: "Game Development" },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            About KantiTech
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white leading-tight">
            A software engineering company —{" "}
            <span className="text-gradient">and a launchpad for developers.</span>
          </h2>
          <p className="mt-5 text-zinc-400 leading-relaxed">
            KantiTech designs and ships production-grade software for
            ambitious companies — from full-stack platforms to AI systems,
            blockchain products, and mobile apps. But we don't stop there.
            We also help talented developers build successful careers by
            matching them with companies around the world, giving them
            real opportunities, real projects, and real growth.
          </p>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {AREAS.map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="glass rounded-xl px-3 py-3 flex items-center gap-2.5 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <a.icon size={16} className="text-cyan-400 shrink-0" />
                {a.label}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="glass-strong rounded-3xl p-8 relative overflow-hidden">
            <div
              className="absolute -top-10 -right-10 w-56 h-56 rounded-full blur-3xl opacity-40"
              style={{ background: "linear-gradient(135deg,#7C3AED,#06B6D4)" }}
            />
            <div className="relative space-y-6">
              {[
                ["Mission", "Ship world-class software while unlocking global careers for developers."],
                ["Approach", "Senior engineering talent, transparent process, measurable outcomes."],
                ["Reach", "40+ countries, thousands of developers, hundreds of shipped products."],
              ].map(([title, desc]) => (
                <div key={title} className="border-l-2 border-violet-500/50 pl-4">
                  <h3 className="text-white font-medium">{title}</h3>
                  <p className="text-sm text-zinc-400 mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
