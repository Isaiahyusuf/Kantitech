import { motion } from "framer-motion";

const STEPS = [
  { title: "Discovery", desc: "We learn your goals, users, and constraints." },
  { title: "Planning", desc: "Scope, architecture, and timeline defined." },
  { title: "Design", desc: "Interfaces crafted for clarity and delight." },
  { title: "Development", desc: "Senior engineers build with modern stacks." },
  { title: "Testing", desc: "Rigorous QA across devices and edge cases." },
  { title: "Deployment", desc: "Ship to production with zero downtime." },
  { title: "Maintenance", desc: "Ongoing support, monitoring, and iteration." },
];

export default function ProcessSection() {
  return (
    <section id="process" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Our Process
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
            From idea to <span className="text-gradient">production.</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400 md:-translate-x-1/2" />
          <div className="space-y-10">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5 }}
                className={`relative flex items-start md:items-center gap-5 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-ink border border-violet-500/50 flex items-center justify-center text-sm font-medium text-white shrink-0 z-10 shadow-[0_0_20px_rgba(124,58,237,0.5)]">
                  {i + 1}
                </div>
                <div
                  className={`glass rounded-2xl p-5 flex-1 md:max-w-[calc(50%-2.5rem)] ${
                    i % 2 === 0 ? "md:text-left" : "md:text-right"
                  }`}
                >
                  <h3 className="text-white font-medium">{step.title}</h3>
                  <p className="text-sm text-zinc-400 mt-1">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
