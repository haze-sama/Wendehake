"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import Modal from "@/components/Modal";

type FormData = {
  projectTypes: string[];
  goal: string;
  currentSituation: string;
  mainObstacle: string;
  budget: string;
  timeline: string;
  modality: "fases" | "paquete" | "";
  name: string;
  company: string;
  email: string;
  phone: string;
};

const emptyForm: FormData = {
  projectTypes: [],
  goal: "",
  currentSituation: "",
  mainObstacle: "",
  budget: "",
  timeline: "",
  modality: "",
  name: "",
  company: "",
  email: "",
  phone: "",
};

const projectTypeOptions = [
  "Desarrollo Web",
  "Diseño UI/UX",
  "Marca & Video",
  "No estoy seguro todavía",
];

const budgetOptions = [
  "Menos de USD 1,000",
  "USD 1,000 – 3,000",
  "USD 3,000 – 6,000",
  "Más de USD 6,000",
];

const timelineOptions = [
  "Lo antes posible",
  "En las próximas 4 semanas",
  "En 1 – 3 meses",
  "Todavía explorando opciones",
];

const totalSteps = 4;

export default function Contact() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const toggleProjectType = (type: string) => {
    setData((prev) => ({
      ...prev,
      projectTypes: prev.projectTypes.includes(type)
        ? prev.projectTypes.filter((t) => t !== type)
        : [...prev.projectTypes, type],
    }));
  };

  const canAdvance = () => {
    if (step === 1) return data.projectTypes.length > 0 && data.goal.trim().length > 4;
    if (step === 2) return data.currentSituation.trim().length > 4;
    if (step === 3) return data.budget && data.timeline && data.modality;
    if (step === 4) return data.name && data.email && data.company;
    return true;
  };

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "No se pudo generar el briefing.");
      }

      setDone(true);
      setData(emptyForm);
      setStep(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error inesperado.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="relative py-28">
      <div className="mx-auto max-w-2xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="section-heading">Recibe tu briefing a la medida</h2>
          <p className="mt-4 text-mist">
            Responde estas preguntas y te preparo un documento con el alcance,
            las fases y el presupuesto exacto para tu proyecto — sin
            compromiso.
          </p>
        </motion.div>

        <div className="glass-panel p-8">
          <div className="mb-8 flex items-center gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i < step ? "bg-gradient-to-r from-neo-cyan to-electric-blue" : "bg-white/10"
                }`}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-5"
              >
                {step === 1 && (
                  <>
                    <p className="text-sm font-semibold text-mist">
                      Paso 1 de 4 · Tu proyecto
                    </p>
                    <div>
                      <label className="mb-3 block text-sm font-medium text-white">
                        ¿Qué necesitas? (elige todas las que apliquen)
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {projectTypeOptions.map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => toggleProjectType(opt)}
                            className={`rounded-xl border p-3 text-left text-sm transition ${
                              data.projectTypes.includes(opt)
                                ? "border-neo-cyan bg-neo-cyan/10 text-white"
                                : "border-white/10 bg-white/5 text-mist hover:border-white/20"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label htmlFor="goal" className="mb-2 block text-sm font-medium text-white">
                        ¿Cuál es el objetivo principal del proyecto?
                      </label>
                      <textarea
                        id="goal"
                        rows={3}
                        value={data.goal}
                        onChange={(e) => update("goal", e.target.value)}
                        placeholder="Ej: aumentar las ventas en línea, lanzar un nuevo producto, profesionalizar la marca..."
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <p className="text-sm font-semibold text-mist">
                      Paso 2 de 4 · Tu situación actual
                    </p>
                    <div>
                      <label htmlFor="situation" className="mb-2 block text-sm font-medium text-white">
                        ¿Qué tienes hoy? (sitio actual, marca, herramientas...)
                      </label>
                      <textarea
                        id="situation"
                        rows={3}
                        value={data.currentSituation}
                        onChange={(e) => update("currentSituation", e.target.value)}
                        placeholder="Ej: tenemos un sitio en WordPress de hace 5 años, sin identidad de marca definida..."
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="obstacle" className="mb-2 block text-sm font-medium text-white">
                        ¿Cuál es el principal obstáculo que enfrentas?
                      </label>
                      <textarea
                        id="obstacle"
                        rows={2}
                        value={data.mainObstacle}
                        onChange={(e) => update("mainObstacle", e.target.value)}
                        placeholder="Ej: no generamos suficientes leads, la marca no transmite confianza..."
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <p className="text-sm font-semibold text-mist">
                      Paso 3 de 4 · Alcance y presupuesto
                    </p>
                    <div>
                      <label className="mb-3 block text-sm font-medium text-white">
                        Rango de presupuesto estimado
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {budgetOptions.map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => update("budget", opt)}
                            className={`rounded-xl border p-3 text-left text-sm transition ${
                              data.budget === opt
                                ? "border-neo-cyan bg-neo-cyan/10 text-white"
                                : "border-white/10 bg-white/5 text-mist hover:border-white/20"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-3 block text-sm font-medium text-white">
                        ¿Para cuándo lo necesitas?
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {timelineOptions.map((opt) => (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => update("timeline", opt)}
                            className={`rounded-xl border p-3 text-left text-sm transition ${
                              data.timeline === opt
                                ? "border-neo-cyan bg-neo-cyan/10 text-white"
                                : "border-white/10 bg-white/5 text-mist hover:border-white/20"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-3 block text-sm font-medium text-white">
                        ¿Cómo prefieres avanzar?
                      </label>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          onClick={() => update("modality", "fases")}
                          className={`rounded-xl border p-4 text-left text-sm transition ${
                            data.modality === "fases"
                              ? "border-neo-cyan bg-neo-cyan/10 text-white"
                              : "border-white/10 bg-white/5 text-mist hover:border-white/20"
                          }`}
                        >
                          <span className="block font-semibold">Por fases</span>
                          <span className="text-xs text-mist">
                            Cada bloque se paga y entrega por separado
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => update("modality", "paquete")}
                          className={`rounded-xl border p-4 text-left text-sm transition ${
                            data.modality === "paquete"
                              ? "border-neo-cyan bg-neo-cyan/10 text-white"
                              : "border-white/10 bg-white/5 text-mist hover:border-white/20"
                          }`}
                        >
                          <span className="block font-semibold">Paquete completo</span>
                          <span className="text-xs text-mist">
                            Mejor tarifa integral, un solo proyecto
                          </span>
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {step === 4 && (
                  <>
                    <p className="text-sm font-semibold text-mist">
                      Paso 4 de 4 · ¿A dónde enviamos tu briefing?
                    </p>
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                        Nombre
                      </label>
                      <input
                        id="name"
                        value={data.name}
                        onChange={(e) => update("name", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                        placeholder="Tu nombre completo"
                      />
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-2 block text-sm font-medium text-white">
                        Empresa
                      </label>
                      <input
                        id="company"
                        value={data.company}
                        onChange={(e) => update("company", e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                        placeholder="Nombre de tu empresa"
                      />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                          Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={data.email}
                          onChange={(e) => update("email", e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                          placeholder="tu@empresa.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-white">
                          Teléfono (opcional)
                        </label>
                        <input
                          id="phone"
                          value={data.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          className="w-full rounded-xl border border-white/10 bg-white/5 p-3.5 text-white placeholder:text-mist/50 focus:border-neo-cyan focus:outline-none"
                          placeholder="+57"
                        />
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex items-center gap-1 text-sm font-medium text-mist transition hover:text-white"
                >
                  <ChevronLeft size={16} /> Atrás
                </button>
              ) : (
                <span />
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canAdvance()}
                  className="glow-btn disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Siguiente <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!canAdvance() || submitting}
                  className="glow-btn disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Generando briefing…
                    </>
                  ) : (
                    <>
                      <Check size={16} /> Generar mi briefing
                    </>
                  )}
                </button>
              )}
            </div>

            {error && (
              <p className="mt-4 text-center text-sm text-red-400">{error}</p>
            )}
          </form>
        </div>
      </div>

      <Modal open={done} onClose={() => setDone(false)}>
        <div className="text-center">
          <h3 className="font-display text-2xl text-white">Briefing en camino</h3>
          <p className="mt-3 text-sm text-mist">
            Preparé tu documento con el alcance, las fases y el presupuesto
            detallado. Lo recibirás por email en las próximas horas.
          </p>
          <a
            href="/dashboard/login"
            className="mt-6 inline-block rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold text-white transition hover:border-neo-cyan hover:text-neo-cyan"
          >
            Acceder a mi panel de seguimiento
          </a>
        </div>
      </Modal>
    </section>
  );
}
