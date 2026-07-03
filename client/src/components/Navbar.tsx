import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Developer Hub", href: "#developers" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? "glass-strong py-2 px-6 mx-4 lg:mx-auto" : ""
        }`}
      >
        <a href="#home" className="flex items-center gap-2 font-semibold text-lg text-white">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 flex items-center justify-center text-sm font-bold">
            K
          </span>
          KantiTech
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm text-zinc-300">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="#developers" className="text-sm text-zinc-300 hover:text-white transition-colors">
            Log In
          </a>
          <a
            href="#developers"
            className="text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 hover:opacity-90 transition-opacity text-white"
          >
            Sign Up
          </a>
        </div>

        <button
          className="lg:hidden text-white"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mx-4 mt-2 glass-strong rounded-2xl overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-1">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-2 px-2 text-zinc-200 hover:text-white rounded-lg hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#developers"
                onClick={() => setOpen(false)}
                className="mt-2 text-center text-sm font-medium px-4 py-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 text-white"
              >
                Sign Up
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
