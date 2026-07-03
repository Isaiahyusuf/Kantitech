import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "Nova Finance",
    desc: "AI-driven investment dashboard with real-time analytics.",
    tags: ["React", "Node.js", "OpenAI", "PostgreSQL"],
    gradient: "from-violet-500/30 to-blue-500/30",
  },
  {
    title: "ChainVault",
    desc: "Multi-chain wallet with smart-contract vault protection.",
    tags: ["Solidity", "Next.js", "Ethers.js"],
    gradient: "from-blue-500/30 to-cyan-400/30",
  },
  {
    title: "Pulse CRM",
    desc: "Enterprise CRM automating sales pipelines for global teams.",
    tags: ["TypeScript", "GraphQL", "AWS"],
    gradient: "from-cyan-400/30 to-violet-500/30",
  },
  {
    title: "Orbit Mobile",
    desc: "Cross-platform fitness app with social challenges.",
    tags: ["Flutter", "Firebase", "Redis"],
    gradient: "from-violet-500/30 to-cyan-400/30",
  },
  {
    title: "Sentry Bot",
    desc: "Telegram automation suite for community moderation.",
    tags: ["Python", "Telegram API", "Docker"],
    gradient: "from-blue-500/30 to-violet-500/30",
  },
  {
    title: "Aether Cloud",
    desc: "Kubernetes-based infra platform for indie SaaS teams.",
    tags: ["Kubernetes", "Go", "Azure"],
    gradient: "from-cyan-400/30 to-blue-500/30",
  },
];

export default function PortfolioSection() {
  return (
    <section id="projects" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Portfolio
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
            Work we're <span className="text-gradient">proud of.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -8, rotateX: 2 }}
              style={{ transformStyle: "preserve-3d" }}
              className="group glass rounded-2xl overflow-hidden hover:glass-strong transition-colors"
            >
              <div
                className={`h-40 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative overflow-hidden`}
              >
                <span className="text-4xl font-semibold text-white/40 group-hover:scale-110 transition-transform">
                  {p.title.slice(0, 2)}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-white font-medium">{p.title}</h3>
                <p className="text-sm text-zinc-400 mt-1.5">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-zinc-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-5 text-sm text-zinc-400">
                  <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                    <ExternalLink size={14} /> Live Demo
                  </span>
                  <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                    <Github size={14} /> Code
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
