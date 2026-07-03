import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Users } from "lucide-react";

const CODE_LINES = [
  "const kanti = new Company({",
  "  mission: 'Build the future',",
  "  stack: ['React', 'AI', 'Web3'],",
  "});",
  "",
  "await kanti.deploy({",
  "  quality: 'world-class',",
  "  developers: 'exceptional',",
  "});",
  "",
  "> Build complete. Shipping to prod...",
];

function Terminal() {
  const [displayed, setDisplayed] = useState<string[]>([]);
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= CODE_LINES.length) {
      const reset = setTimeout(() => {
        setDisplayed([]);
        setLineIdx(0);
        setCharIdx(0);
      }, 2200);
      return () => clearTimeout(reset);
    }
    const current = CODE_LINES[lineIdx];
    if (charIdx <= current.length) {
      const t = setTimeout(() => {
        setDisplayed((prev) => {
          const next = [...prev];
          next[lineIdx] = current.slice(0, charIdx);
          return next;
        });
        setCharIdx((c) => c + 1);
      }, 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLineIdx((l) => l + 1);
        setCharIdx(0);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="glass-strong rounded-2xl p-5 w-full max-w-md shadow-2xl shadow-violet-950/40"
    >
      <div className="flex items-center gap-1.5 mb-4">
        <span className="w-3 h-3 rounded-full bg-red-400/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <span className="w-3 h-3 rounded-full bg-green-400/80" />
        <span className="ml-3 text-xs text-zinc-500">kanti.build — zsh</span>
      </div>
      <pre className="text-[13px] leading-relaxed font-mono text-left min-h-[220px]">
        {displayed.map((line, i) => (
          <div key={i}>
            {line.startsWith(">") ? (
              <span className="text-cyan-400">{line}</span>
            ) : (
              <span className="text-violet-300">
                {line.split(/(['"][^'"]*['"]|\d+)/).map((chunk, j) =>
                  /^['"]/.test(chunk) ? (
                    <span key={j} className="text-emerald-400">
                      {chunk}
                    </span>
                  ) : (
                    <span key={j} className="text-zinc-200">
                      {chunk}
                    </span>
                  ),
                )}
              </span>
            )}
          </div>
        ))}
        <span className="cursor-blink text-cyan-400">▌</span>
      </pre>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20">
      <div className="absolute inset-0 grid-fade z-0" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-zinc-300 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Now onboarding developers worldwide
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.05] text-white"
          >
            Building Software
            <br />
            That <span className="text-gradient">Shapes The Future.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-zinc-400 max-w-xl"
          >
            KantiTech develops modern web applications, AI solutions,
            blockchain products, mobile apps, and automation systems —
            while connecting exceptional developers with global
            opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 text-white font-medium shadow-lg shadow-violet-900/40 hover:shadow-violet-700/40 hover:scale-[1.02] transition-all"
            >
              Hire Our Team
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#developers"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass text-white font-medium hover:bg-white/10 transition-colors"
            >
              <Users size={18} />
              Join Developer Network
            </a>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
