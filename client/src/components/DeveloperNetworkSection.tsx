import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, PartyPopper } from "lucide-react";

const LANGS = ["JavaScript", "TypeScript", "Python", "Java", "C#", "Go", "Rust", "Solidity"];

export default function DeveloperNetworkSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    country: "",
    githubUrl: "",
    yearsExperience: "",
    languages: [] as string[],
    bio: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const toggleLang = (lang: string) => {
    setForm((f) => ({
      ...f,
      languages: f.languages.includes(lang)
        ? f.languages.filter((l) => l !== lang)
        : [...f.languages, lang],
    }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/developers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          yearsExperience: form.yearsExperience ? Number(form.yearsExperience) : null,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="developers" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Developer Network
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white leading-tight">
            Join <span className="text-gradient">5,000+ developers</span> already
            building their careers with KantiTech.
          </h2>
          <p className="mt-5 text-zinc-400 leading-relaxed">
            Create a profile once and get matched with companies hiring for
            your exact stack — remote or on-site, contract or full-time.
            No spam, no recruiters cold-emailing you — just real
            opportunities that fit.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Personalized job matching based on your skills",
              "Direct messages from vetted companies",
              "Skill badges that verify your expertise",
              "A dashboard to track applications and interviews",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-zinc-300">
                <CheckCircle2 size={18} className="text-cyan-400 shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-strong rounded-3xl p-8 relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                  className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center mb-5"
                >
                  <PartyPopper size={28} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-semibold text-white">You're in!</h3>
                <p className="text-zinc-400 mt-2 text-sm">
                  Welcome to the KantiTech developer network. We'll be in
                  touch with matches soon.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onSubmit={submit}
                className="space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    required
                    placeholder="Full name"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    placeholder="Country"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Years of experience"
                    value={form.yearsExperience}
                    onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
                  />
                </div>
                <input
                  placeholder="GitHub URL"
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
                />

                <div>
                  <p className="text-xs text-zinc-500 mb-2">Languages you work with</p>
                  <div className="flex flex-wrap gap-2">
                    {LANGS.map((lang) => (
                      <button
                        type="button"
                        key={lang}
                        onClick={() => toggleLang(lang)}
                        className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                          form.languages.includes(lang)
                            ? "bg-gradient-to-r from-violet-500 to-cyan-400 border-transparent text-white"
                            : "border-white/10 text-zinc-400 hover:text-white hover:border-white/30"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  placeholder="A short bio about you"
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60 resize-none"
                />

                {status === "error" && (
                  <p className="text-sm text-red-400">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {status === "loading" && <Loader2 size={18} className="animate-spin" />}
                  {status === "loading" ? "Submitting..." : "Create My Profile"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
