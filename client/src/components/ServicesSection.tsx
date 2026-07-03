import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  Building2,
  Smartphone,
  BrainCircuit,
  Cpu,
  Link2,
  FileCode2,
  Bot,
  Workflow,
  Gamepad2,
  Cloud,
  ShieldCheck,
  Plug,
  Palette,
  Wrench,
  MessagesSquare,
} from "lucide-react";

const SERVICES = [
  { icon: Code2, title: "Full Stack Development", desc: "End-to-end web platforms built for scale." },
  { icon: Globe, title: "Custom Websites", desc: "Bespoke sites engineered for performance." },
  { icon: Building2, title: "Enterprise Applications", desc: "Mission-critical systems for large teams." },
  { icon: Smartphone, title: "Mobile Apps", desc: "Native-feel apps for iOS and Android." },
  { icon: BrainCircuit, title: "Artificial Intelligence", desc: "AI products powered by modern LLMs." },
  { icon: Cpu, title: "Machine Learning", desc: "Custom models trained on your data." },
  { icon: Link2, title: "Blockchain Development", desc: "Decentralized apps and protocols." },
  { icon: FileCode2, title: "Smart Contracts", desc: "Audited, gas-efficient contract code." },
  { icon: Bot, title: "Telegram Bots", desc: "Automation and community bots." },
  { icon: Workflow, title: "Automation Systems", desc: "Workflows that remove manual work." },
  { icon: Gamepad2, title: "Game Development", desc: "Interactive experiences across platforms." },
  { icon: Cloud, title: "Cloud Infrastructure", desc: "Scalable, resilient cloud architecture." },
  { icon: ShieldCheck, title: "Cybersecurity Consulting", desc: "Harden your systems against threats." },
  { icon: Plug, title: "API Integration", desc: "Connect the tools your business relies on." },
  { icon: Palette, title: "UI/UX Design", desc: "Interfaces people love to use." },
  { icon: Wrench, title: "Software Maintenance", desc: "Ongoing support and continuous updates." },
  { icon: MessagesSquare, title: "Technical Consulting", desc: "Strategic guidance from senior engineers." },
  { icon: Cloud, title: "DevOps", desc: "CI/CD pipelines and infrastructure automation." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Services
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
            Everything you need to <span className="text-gradient">build and scale.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 6) * 0.06 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 hover:glass-strong transition-colors group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <s.icon size={20} className="text-cyan-400" />
              </div>
              <h3 className="text-white font-medium">{s.title}</h3>
              <p className="text-sm text-zinc-400 mt-1.5">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
