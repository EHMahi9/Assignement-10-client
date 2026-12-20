"use client";

import { useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { authClient, clearStoredToken, getStoredToken, syncJwtFromSession } from "@/lib/auth-client";

interface Message {
  role: "user" | "bot";
  text: string;
}

export function HarvestAssistant() {
  const { data: session } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Assalamu Alaikum! Ask me about seasonal harvests, open mango/rice batches, or storage tips.",
    },
  ]);

  async function handleAsk(e: React.FormEvent) {
    e.preventDefault();
    const clean = prompt.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setPrompt("");
    setLoading(true);

    try {
      if (!session?.user) {
        clearStoredToken();
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: "Please log in first to chat with the KrishiHaat AI Harvest Assistant." },
        ]);
        return;
      }

      let token = getStoredToken();
      if (!token) {
        const synced = await syncJwtFromSession();
        token = synced.token;
      }

      if (!token) {
        setMessages((prev) => [
          ...prev,
          { role: "bot", text: "Please log in first to chat with the KrishiHaat AI Harvest Assistant." },
        ]);
        return;
      }

      const res = await apiFetch<{ success: boolean; reply: string }>("/api/ai/assist", {
        method: "POST",
        auth: true,
        body: JSON.stringify({ message: clean }),
      });
      setMessages((prev) => [...prev, { role: "bot", text: res.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            err instanceof Error
              ? err.message
              : "AI assistant is busy right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="flex w-80 flex-col overflow-hidden rounded-2xl border border-emerald-950/15 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900 sm:w-96">
          <div className="flex items-center justify-between bg-emerald-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span className="text-sm font-semibold">KrishiHaat AI Assistant</span>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close AI Assistant">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-2.5 overflow-y-auto bg-slate-50 p-3.5 text-sm dark:bg-slate-950">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-8 bg-emerald-700 text-white"
                    : "mr-8 border border-slate-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div className="mr-8 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                Thinking about current harvests...
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="flex gap-2 border-t bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Best mango batch for Dhaka?"
              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center rounded-lg bg-emerald-700 px-3 text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-800"
        >
          <Bot className="h-5 w-5" />
          <span>Harvest AI</span>
        </button>
      )}
    </div>
  );
}
