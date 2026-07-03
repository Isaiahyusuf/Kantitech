import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-widest text-violet-400 font-medium">
            Contact
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-white leading-tight">
            Let's build something <span className="text-gradient">great together.</span>
          </h2>
          <p className="mt-5 text-zinc-400">
            Tell us about your project or your career goals — we respond
            within one business day.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <Mail size={18} className="text-cyan-400" /> hello@kantitech.dev
            </div>
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <Phone size={18} className="text-cyan-400" /> +1 (555) 010-2024
            </div>
            <div className="flex items-center gap-3 text-zinc-300 text-sm">
              <MapPin size={18} className="text-cyan-400" /> Remote-first · Global team
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={submit}
          className="glass-strong rounded-3xl p-8 space-y-4"
        >
          {status === "success" ? (
            <div className="text-center py-12">
              <CheckCircle2 size={40} className="mx-auto text-cyan-400 mb-3" />
              <h3 className="text-white font-medium text-lg">Message sent!</h3>
              <p className="text-zinc-400 text-sm mt-1">We'll get back to you shortly.</p>
            </div>
          ) : (
            <>
              <input
                required
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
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
              <textarea
                required
                rows={5}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60 resize-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400 text-white font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                {status === "loading" && <Loader2 size={18} className="animate-spin" />}
                {status === "loading" ? "Sending..." : "Send Message"}
              </button>
              {status === "error" && (
                <p className="text-sm text-red-400 text-center">
                  Something went wrong. Please try again.
                </p>
              )}
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}
