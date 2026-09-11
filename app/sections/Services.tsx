"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import GlassCard from "@/components/GlassCard";
import { serviceCategories, type ServiceCategory } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState<ServiceCategory["id"]>("web");
  const category = serviceCategories.find((c) => c.id === active)!;

  return (
    <section id="servicios" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="section-heading">Modelos de colaboración</h2>
          <p className="mt-4 text-mist">
            Paquetes claros para cada disciplina, según la madurez de tu
            proyecto y el alcance que necesitas.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                active === cat.id
                  ? "bg-gradient-to-r from-neo-cyan to-electric-blue text-obsidian"
                  : "text-mist hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="grid gap-8 md:grid-cols-3"
          >
            {category.tiers.map((tier) => (
              <GlassCard key={tier.id} glow={tier.glow} className="flex flex-col p-8">
                <h3 className="font-display text-2xl text-white">{tier.name}</h3>
                <p className="mt-2 text-2xl font-semibold text-neo-cyan">
                  {tier.price}
                </p>
                <p className="mt-4 text-sm text-mist">{tier.tagline}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-mist">
                      <Check size={16} className="mt-0.5 shrink-0 text-neo-cyan" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="mt-8 rounded-full border border-white/20 py-3 text-center text-sm font-semibold text-white transition hover:border-neo-cyan hover:text-neo-cyan"
                >
                  Solicitar propuesta
                </a>
              </GlassCard>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
