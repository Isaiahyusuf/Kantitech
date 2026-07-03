import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "What kinds of projects does KantiTech take on?",
    a: "Everything from full-stack web platforms and mobile apps to AI systems, blockchain products, and internal automation tools — for startups and enterprises alike.",
  },
  {
    q: "How does the developer network work?",
    a: "Create a free profile with your skills and experience, and we match you with companies hiring for your exact stack. You control your availability and preferences at all times.",
  },
  {
    q: "Is there a cost to join as a developer?",
    a: "No — joining the KantiTech developer network is completely free. Companies pay for successful placements and projects.",
  },
  {
    q: "How quickly can KantiTech start a project?",
    a: "Most engagements kick off within 1-2 weeks of scoping, depending on team size and requirements.",
  },
  {
    q: "Do you work with remote teams?",
    a: "Yes — the majority of our engineering and developer network operates fully remote across 40+ countries.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-14">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
            Frequently asked <span className="text-gradient">questions.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="glass rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left text-white font-medium"
              >
                {f.q}
                <motion.span animate={{ rotate: open === i ? 180 : 0 }}>
                  <ChevronDown size={18} className="text-zinc-400" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
