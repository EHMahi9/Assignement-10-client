'use client';

import { useState } from 'react';
import { apiFetch } from '@/lib/api';
import { Button } from '@/components/ui/button';

export function SupportChat() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'Hi! Ask me about routes, seat classes, or SSLCommerz payments.' },
  ]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    const userMsg = message.trim();
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setMessage('');

    try {
      const res = await apiFetch<{ success: boolean; reply: string }>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message: userMsg }),
      });
      setMessages((prev) => [...prev, { role: 'bot', text: res.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Support is currently unavailable.' }]);
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="w-80 rounded-xl border bg-white shadow-lg">
          <div className="flex items-center justify-between border-b px-4 py-2.5">
            <span className="text-sm font-semibold">Railway Support</span>
            <button type="button" onClick={() => setOpen(false)} className="text-xs text-slate-500">
              Close
            </button>
          </div>
          <div className="max-h-64 space-y-2 overflow-y-auto p-3 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-lg px-3 py-2 ${
                  m.role === 'user' ? 'ml-6 bg-emerald-600 text-white' : 'mr-6 bg-slate-100 text-slate-800'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="flex gap-2 border-t p-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask a question..."
              className="flex-1 rounded-md border px-2.5 py-1.5 text-xs"
            />
            <Button type="submit" size="sm">
              Send
            </Button>
          </form>
        </div>
      ) : (
        <Button onClick={() => setOpen(true)} className="rounded-full shadow-md">
          Support Chat
        </Button>
      )}
    </div>
  );
}
