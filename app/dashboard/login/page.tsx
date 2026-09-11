"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Mail } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import FogBackground from "@/components/FogBackground";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });

    setStatus(error ? "error" : "sent");
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-6">
      <FogBackground />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel w-full max-w-md p-8 text-white"
      >
        <h1 className="font-display text-2xl">Panel del cliente</h1>
        <p className="mt-3 text-sm text-mist">
          Ingresa el email con el que recibiste tu briefing. Te enviaremos un
          enlace de acceso, sin contraseña.
        </p>

        {status === "sent" ? (
          <div className="mt-8 rounded-xl border border-neo-cyan/30 bg-neo-cyan/10 p-5 text-sm text-white">
            Revisa tu correo — te enviamos un enlace de acceso a {email}.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-mist">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@empresa.com"
                className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
              />
            </div>
            <button type="submit" disabled={status === "sending"} className="glow-btn w-full">
              {status === "sending" ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Enviando enlace…
                </>
              ) : (
                <>
                  <Mail size={16} /> Enviar enlace de acceso
                </>
              )}
            </button>
            {status === "error" && (
              <p className="text-center text-sm text-red-400">
                No pudimos enviar el enlace. Verifica el email e intenta de nuevo.
              </p>
            )}
          </form>
        )}
      </motion.div>
    </div>
  );
}
