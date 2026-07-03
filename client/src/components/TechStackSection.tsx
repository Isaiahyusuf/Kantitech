const TECH = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Java", "C#", "Unity",
  "Rust", "Solidity", "PostgreSQL", "MongoDB", "Firebase", "Supabase", "Docker",
  "Kubernetes", "AWS", "Azure", "Google Cloud", "OpenAI", "TensorFlow", "PyTorch",
  "Flutter", "React Native", "Tailwind CSS", "Framer Motion", "Three.js", "GraphQL", "Redis",
];

export default function TechStackSection() {
  const loopItems = [...TECH, ...TECH];
  return (
    <section className="relative py-24 border-y border-white/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center mb-12">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
          Technologies
        </span>
        <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white">
          Powered by <span className="text-gradient">modern tooling.</span>
        </h2>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
        <div className="marquee-track">
          {loopItems.map((t, i) => (
            <span
              key={`${t}-${i}`}
              className="mx-3 glass rounded-full px-5 py-2.5 text-sm text-zinc-300 whitespace-nowrap hover:text-white hover:border-violet-500/50 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
