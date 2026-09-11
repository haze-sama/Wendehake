"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export default function FeedbackForm({ projectId }: { projectId: string }) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/dashboard/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, message }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      setMessage("");
    } catch {
      setError("No se pudo enviar tu comentario. Intenta de nuevo.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-3">
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        placeholder="Escribe aquí tus correcciones o comentarios sobre este avance…"
        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-sm text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
      />
      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={sending || !message.trim()}
          className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {sending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          Enviar comentario
        </button>
        {sent && <span className="text-xs text-neo-cyan">Comentario enviado ✓</span>}
        {error && <span className="text-xs text-red-400">{error}</span>}
      </div>
    </form>
  );
}
