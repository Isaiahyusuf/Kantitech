import { Github, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <svg
        className="absolute -top-1 left-0 w-full text-[#0b0b0f]"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,80 480,0 720,20 C960,40 1200,80 1440,32 L1440,0 L0,0 Z"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a href="#home" className="flex items-center gap-2 font-semibold text-lg text-white">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 flex items-center justify-center text-sm font-bold">
                K
              </span>
              KantiTech
            </a>
            <p className="text-sm text-zinc-500 mt-4 max-w-xs">
              Building software. Building careers. Building the future.
            </p>
            <div className="flex gap-3 mt-5 text-zinc-500">
              <Github size={18} className="hover:text-white transition-colors cursor-pointer" />
              <Linkedin size={18} className="hover:text-white transition-colors cursor-pointer" />
              <Twitter size={18} className="hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-medium mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-medium mb-4">Developers</h4>
            <ul className="space-y-2.5 text-sm text-zinc-500">
              <li><a href="#developers" className="hover:text-white transition-colors">Join Network</a></li>
              <li><a href="#developers" className="hover:text-white transition-colors">Dashboard</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-medium mb-4">Stay updated</h4>
            <p className="text-sm text-zinc-500 mb-3">Get product news and job matches.</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="min-w-0 flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500/60"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 text-white text-sm font-medium shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} KantiTech. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
