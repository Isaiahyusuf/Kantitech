import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const REPLIES: [RegExp, string][] = [
  [/hire|project|quote|price/i, "We'd love to help. Head to the Contact section and tell us about your project — our team replies within a day."],
  [/developer|join|network|job/i, "You can join the Developer Network below — create a profile and we'll match you with companies hiring for your stack."],
  [/hello|hi|hey/i, "Hey there! I'm Kanti AI 👋 Ask me about our services, the developer network, or how to get in touch."],
  [/service|offer/i, "We build full stack apps, AI products, blockchain solutions, mobile apps, and more — check the Services section for the full list."],
];

function reply(text: string) {
  for (const [pattern, answer] of REPLIES) {
    if (pattern.test(text)) return answer;
  }
  return "Thanks for reaching out! For anything specific, use the Contact form and our team will follow up personally.";
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Hi, I'm Kanti AI. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Msg = { from: "user", text: input };
    const botMsg: Msg = { from: "bot", text: reply(input) };
    setMessages((m) => [...m, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9997]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="glass-strong rounded-2xl w-80 h-[26rem] mb-4 flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
              <Sparkles size={16} className="text-cyan-400" />
              <span className="text-sm font-medium text-white">Kanti AI</span>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`text-sm max-w-[85%] px-3 py-2 rounded-xl ${
                    m.from === "bot"
                      ? "bg-white/5 text-zinc-200"
                      : "bg-gradient-to-r from-violet-500 to-cyan-400 text-white ml-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-white/10 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask Kanti AI..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-500/60"
              />
              <button
                onClick={send}
                className="w-9 h-9 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 flex items-center justify-center shrink-0"
              >
                <Send size={15} className="text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 via-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-violet-900/50 text-white"
        aria-label="Toggle Kanti AI chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>
    </div>
  );
}
