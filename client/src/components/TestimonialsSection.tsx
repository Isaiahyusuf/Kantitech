import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "KantiTech rebuilt our platform in eight weeks. The quality was on par with teams we've paid triple for.",
    name: "Marina Costa",
    role: "CTO, Nova Finance",
  },
  {
    quote: "The developer they matched us with was senior, fast, and genuinely great to work with. We hired two more.",
    name: "Daniel Reyes",
    role: "Founder, Pulse CRM",
  },
  {
    quote: "Their AI integration work took our product from prototype to production-ready in record time.",
    name: "Aiko Tanaka",
    role: "Head of Product, Orbit",
  },
  {
    quote: "As a developer, KantiTech matched me with a role that fit my skills perfectly within two weeks.",
    name: "Samuel Okafor",
    role: "Senior Backend Engineer",
  },
  {
    quote: "Communication, code quality, and delivery speed were all excellent. Highly recommend KantiTech.",
    name: "Elena Petrova",
    role: "VP Engineering, Aether Cloud",
  },
];

export default function TestimonialsSection() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center mb-14">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
          Testimonials
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
          Trusted by <span className="text-gradient">teams and developers.</span>
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
        <div className="marquee-track" style={{ animationDuration: "48s" }}>
          {loop.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="mx-3 glass rounded-2xl p-6 w-80 shrink-0"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} size={14} className="fill-cyan-400 text-cyan-400" />
                ))}
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">"{t.quote}"</p>
              <div className="mt-4">
                <p className="text-sm text-white font-medium">{t.name}</p>
                <p className="text-xs text-zinc-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
